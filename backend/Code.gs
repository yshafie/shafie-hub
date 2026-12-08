/**
 * Shafie Family Hub — Google Apps Script backend.
 *
 * Stores everything in a Google Sheet owned by whoever deploys this script.
 * Deploy as a web app: Execute as "Me", Who has access "Anyone".
 * The app itself lives at HUB_URL (GitHub Pages) and talks to this script through doPost.
 * Source: https://github.com/yshafie/shafie-hub (backend/Code.gs). Keep the two in step.
 */

var APP_NAME = 'Shafie Family Money';

var TABS = {
  expenses: {
    name: 'Expenses',
    headers: ['id', 'date', 'memberId', 'type', 'amount', 'category', 'place', 'note', 'method', 'addedBy', 'createdAt', 'updatedAt', 'currency', 'rate', 'forId', 'toId', 'photo']
  },
  members: {
    name: 'Members',
    headers: ['id', 'name', 'order', 'active', 'currency', 'color', 'photo', 'method', 'birthday']
  },
  budgets: {
    name: 'Budgets',
    headers: ['key', 'amount', 'updatedAt']
  }
};

// Kept in step with GROUPS in Index.html (both are generated from one list).
var OUT_CATEGORIES = ['groceries', 'produce', 'meat', 'bakery', 'baqala', 'water', 'dining', 'delivery', 'coffee', 'sweets', 'snacks', 'home', 'maid', 'cleaning', 'furniture', 'repairs', 'gas_cyl', 'kitchen', 'internet', 'electricity', 'water_bill', 'mobile', 'bills', 'ai', 'streaming', 'music', 'cloud', 'gaming', 'subs', 'fuel', 'car_care', 'tires', 'car_wash', 'car_ins', 'car_reg', 'fines', 'parking', 'transport', 'metro', 'gov', 'dependents', 'visas', 'passports', 'gov_other', 'health', 'doctor', 'dental', 'optical', 'lab', 'health_ins', 'fitness', 'education', 'courses', 'uni', 'supplies', 'transport_school', 'shopping', 'care', 'cosmetics', 'electronics', 'accessories', 'kids', 'fun', 'events', 'hobbies', 'travel', 'hotels', 'family', 'occasions', 'relatives', 'charity', 'debt', 'loan', 'bank_fees', 'other'];
var CATEGORY_GROUPS = ['food', 'home', 'utilities', 'subs', 'car', 'gov', 'health', 'education', 'personal', 'fun', 'giving', 'money'];
var IN_CATEGORIES = ['salary', 'project', 'freelance', 'allowance', 'gift_in', 'refund', 'other_in'];
// Who an expense was for: '' = the person who paid, 'family' = the whole house, or another member's id.
var FAMILY = 'family';
// A transfer ('move') only moves money between two members. It is never counted as spending or income.
var MOVE_CATEGORY = 'transfer';
var METHODS = ['cash', 'card', 'applepay', 'stcpay', 'transfer', 'other'];
var MAX_MEMBERS = 16;
var MAX_AMOUNT = 10000000;
var PIN_MAX_FAILS = 10;
var PIN_LOCK_SECONDS = 600;
var CURRENCIES = ['SAR', 'EGP'];
var DEFAULT_EGP_PER_SAR = 13.5;

/** How many Egyptian pounds one Saudi riyal buys, as set in the app's Settings. */
function egpPerSar_() {
  var v = Number(PropertiesService.getScriptProperties().getProperty('EGP_PER_SAR'));
  return v > 0 ? v : DEFAULT_EGP_PER_SAR;
}
function cleanCurrency_(c) { return CURRENCIES.indexOf(String(c)) >= 0 ? String(c) : 'SAR'; }
/** Riyals per one unit of the currency, rounded so totals stay stable. */
function rateFor_(cur) { return cur === 'EGP' ? Math.round(1e8 / egpPerSar_()) / 1e8 : 1; }

/* ---------- Web app entry ---------- */

function doGet(e) {
  if (e && e.parameter && e.parameter.legacy) {
    return HtmlService.createHtmlOutputFromFile('Index').setTitle(APP_NAME)
      .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover');
  }
  // The old link now points everyone to the installable app.
  var html = '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<style>body{margin:0;min-height:100vh;display:grid;place-items:center;font-family:-apple-system,Segoe UI,Roboto,sans-serif;background:linear-gradient(160deg,#0b2a4a,#3a2f6b);color:#fff;text-align:center}' +
    'a{display:inline-block;margin-top:18px;padding:16px 28px;border-radius:16px;background:#fff;color:#0a3d8f;font-weight:700;font-size:18px;text-decoration:none}' +
    'p{opacity:.85;margin:6px 0}small a{background:none;color:#cfe0ff;padding:0;font-size:14px;font-weight:500}</style></head><body><div>' +
    '<h1>Shafie Family Hub 🏠</h1><p>The family app moved to a new home.</p><p dir="rtl">تطبيق العائلة انتقل لرابط جديد.</p>' +
    '<a href="' + hubLink_() + '" target="_top">Open the new app · افتح التطبيق</a><br><br><small><a href="?legacy=1" target="_top">Old version</a></small></div></body></html>';
  return HtmlService.createHtmlOutput(html).setTitle('Shafie Family Hub').addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// The family link carries this deployment's id (?k=…), so the public app page never holds the address of the data.
function hubLink_() {
  var id = PropertiesService.getScriptProperties().getProperty('DEPLOY_ID') || '';
  if (!id) {
    try { var m = String(ScriptApp.getService().getUrl() || '').match(/\/s\/([\w-]{20,})\/exec/); if (m) id = m[1]; } catch (err) { id = ''; }
  }
  return HUB_URL + (id ? '?k=' + id : '');
}

// The installable app calls this with a plain-text JSON body: {action, payload, pin}.
function doPost(e) {
  var body = {};
  try { body = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (err) { body = {}; }
  var res = api(String(body.action || ''), body.payload || {}, body.pin || '');
  return ContentService.createTextOutput(JSON.stringify(res)).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Single entry point the page calls through google.script.run.
 * Always returns {ok:true, data} or {ok:false, error:'CODE'} — never throws to the client.
 */
function api(action, payload, pin) {
  try {
    payload = payload || {};
    var props = PropertiesService.getScriptProperties();

    if (action === 'status') {
      return ok_({
        setupDone: props.getProperty('SETUP_DONE') === '1',
        pinRequired: !!props.getProperty('PIN_HASH')
      });
    }
    if (action === 'setup') return ok_(withLock_(function () { return setup_(payload, props); }));

    if (props.getProperty('SETUP_DONE') !== '1') throw new Error('NOT_SETUP');
    checkPin_(pin, props);

    var out;
    switch (action) {
      case 'load': return ok_(load_());
      case 'addExpense': out = withLock_(function () { return addExpense_(payload); }); try { budgetAlert_(payload.addedBy); } catch (e) { /* alerts never block saving */ } break;
      case 'updateExpense': out = withLock_(function () { return updateExpense_(payload); }); break;
      case 'deleteExpense': out = withLock_(function () { return deleteExpense_(payload); }); break;
      case 'saveMember': out = withLock_(function () { return saveMember_(payload); }); break;
      case 'saveBudget': out = withLock_(function () { return saveBudget_(payload); }); break;
      case 'setPin': return ok_(withLock_(function () { return setPin_(payload, props); }));
      case 'setRate': out = withLock_(function () { return setRate_(payload, props); }); break;
      default:
        if (HUB_ACTIONS.hasOwnProperty(action)) return ok_(HUB_ACTIONS[action](payload));
        throw new Error('UNKNOWN_ACTION');
    }
    bump_();
    return ok_(out);
  } catch (err) {
    return { ok: false, error: String((err && err.message) || err) };
  }
}

function ok_(data) { return { ok: true, data: data }; }

function withLock_(fn) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try { return fn(); } finally { lock.releaseLock(); }
}

/* ---------- Setup & PIN ---------- */

function setup_(p, props) {
  if (props.getProperty('SETUP_DONE') === '1') throw new Error('ALREADY_SETUP');
  // Members arrive as plain names or as {name, currency}.
  var list = (p.members || []).map(function (m) {
    var obj = (m && typeof m === 'object') ? m : { name: m };
    return { name: cleanText_(obj.name, 30), currency: cleanCurrency_(obj.currency) };
  }).filter(function (m) { return m.name; });
  if (list.length < 1) throw new Error('INVALID_MEMBERS');
  if (list.length > MAX_MEMBERS) throw new Error('TOO_MANY_MEMBERS');
  var pin = String(p.pin || '');
  if (pin && !/^\d{4,8}$/.test(pin)) throw new Error('INVALID_PIN');

  var ss = book_();
  var sh = tab_(ss, TABS.members);
  list.forEach(function (m, i) { sh.appendRow([Utilities.getUuid(), m.name, i + 1, true, m.currency]); });

  if (pin) storePin_(pin, props);
  props.setProperty('SETUP_DONE', '1');
  return { setupDone: true, pinRequired: !!pin };
}

function storePin_(pin, props) {
  var salt = Utilities.getUuid();
  props.setProperty('PIN_SALT', salt);
  props.setProperty('PIN_HASH', hash_(salt + pin));
}

function checkPin_(pin, props) {
  var hash = props.getProperty('PIN_HASH');
  if (!hash) return;
  var cache = CacheService.getScriptCache();
  var fails = Number(cache.get('PIN_FAILS') || 0);
  if (fails >= PIN_MAX_FAILS) throw new Error('PIN_LOCKED');
  if (hash_(props.getProperty('PIN_SALT') + String(pin || '')) !== hash) {
    cache.put('PIN_FAILS', String(fails + 1), PIN_LOCK_SECONDS);
    throw new Error('PIN_WRONG');
  }
}

function setPin_(p, props) {
  var pin = String(p.newPin || '');
  if (!pin) {
    props.deleteProperty('PIN_HASH');
    props.deleteProperty('PIN_SALT');
    return { pinRequired: false };
  }
  if (!/^\d{4,8}$/.test(pin)) throw new Error('INVALID_PIN');
  storePin_(pin, props);
  return { pinRequired: true };
}

function setRate_(p, props) {
  var v = Math.round(Number(p.egpPerSar) * 10000) / 10000;
  if (!(v > 0) || v > 100000) throw new Error('INVALID_RATE');
  props.setProperty('EGP_PER_SAR', String(v));
  return { egpPerSar: v };
}

function hash_(s) {
  var bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8);
  return bytes.map(function (b) { return ('0' + (b & 0xff).toString(16)).slice(-2); }).join('');
}

/* ---------- Spreadsheet plumbing ---------- */

var BOOK_CACHE_ = null;

function book_() {
  if (BOOK_CACHE_) return BOOK_CACHE_;
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('SHEET_ID');
  if (id) return (BOOK_CACHE_ = SpreadsheetApp.openById(id));
  var ss = null;
  try { ss = SpreadsheetApp.getActiveSpreadsheet(); } catch (e) { ss = null; }
  if (!ss) ss = SpreadsheetApp.create(APP_NAME + ' (data)');
  props.setProperty('SHEET_ID', ss.getId());
  Object.keys(TABS).forEach(function (k) { tab_(ss, TABS[k]); });
  var stray = ss.getSheetByName('Sheet1');
  if (stray && ss.getSheets().length > 1 && stray.getLastRow() === 0) ss.deleteSheet(stray);
  return (BOOK_CACHE_ = ss);
}

function tab_(ss, def) {
  var sh = ss.getSheetByName(def.name);
  if (!sh) {
    sh = ss.insertSheet(def.name);
    sh.getRange(1, 1, 1, def.headers.length).setValues([def.headers]).setFontWeight('bold');
    sh.setFrozenRows(1);
    // Keep ids, dates and free text as plain text so Sheets never reinterprets them.
    sh.getRange(1, 1, sh.getMaxRows(), def.headers.length).setNumberFormat('@');
    var amountCol = def.headers.indexOf('amount');
    if (amountCol >= 0) sh.getRange(1, amountCol + 1, sh.getMaxRows(), 1).setNumberFormat('#,##0.00');
    var rateCol = def.headers.indexOf('rate');
    if (rateCol >= 0) sh.getRange(1, rateCol + 1, sh.getMaxRows(), 1).setNumberFormat('0.00000000');
  } else if (!HEADERS_OK_[def.name]) {
    // Sheets made by an older version lack the newer columns: add their headers once.
    var have = sh.getLastColumn();
    if (have < def.headers.length) {
      var extra = def.headers.slice(have);
      sh.getRange(1, have + 1, sh.getMaxRows(), extra.length).setNumberFormat('@');
      sh.getRange(1, have + 1, 1, extra.length).setValues([extra]).setFontWeight('bold');
    }
  }
  HEADERS_OK_[def.name] = true;
  return sh;
}
var HEADERS_OK_ = {};

function rows_(def) {
  var sh = tab_(book_(), def);
  var last = sh.getLastRow();
  if (last < 2) return [];
  return sh.getRange(2, 1, last - 1, def.headers.length).getValues();
}

function findRow_(sh, id) {
  var last = sh.getLastRow();
  if (last < 2) return -1;
  var ids = sh.getRange(2, 1, last - 1, 1).getValues();
  for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === String(id)) return i + 2;
  return -1;
}

/* ---------- Reads ---------- */

function load_() {
  var members = rows_(TABS.members).filter(function (r) { return r[0] !== ''; }).map(function (r) {
    return { id: String(r[0]), name: readText_(r[1]), order: Number(r[2]) || 0, active: !(r[3] === false || String(r[3]).toUpperCase() === 'FALSE'), currency: cleanCurrency_(r[4]),
      color: cleanColor_(r[5]), photo: cleanPhoto_(r[6]), method: cleanMethod_(r[7]), birthday: cleanBirthday_(readDate_(r[8])) };
  }).sort(function (a, b) { return a.order - b.order; });

  var expenses = rows_(TABS.expenses).filter(function (r) { return r[0] !== ''; }).map(function (r) {
    var amount = Math.round(Number(r[4]) * 100) / 100 || 0;
    var currency = cleanCurrency_(r[12]);
    var rate = currency === 'SAR' ? 1 : (Number(r[13]) > 0 ? Number(r[13]) : rateFor_(currency));
    return {
      id: String(r[0]), date: readDate_(r[1]), memberId: String(r[2]), type: readType_(r[3]),
      forId: String(r[14] == null ? '' : r[14]), toId: String(r[15] == null ? '' : r[15]),
      amount: amount, category: String(r[5]), place: readText_(r[6]),
      note: readText_(r[7]), method: String(r[8]), addedBy: String(r[9]), createdAt: String(r[10]), updatedAt: String(r[11]),
      currency: currency, rate: rate, sar: Math.round(amount * rate * 100) / 100, photo: String(r[16] || '')
    };
  });

  var budgets = {};
  rows_(TABS.budgets).forEach(function (r) {
    var amt = Number(r[1]);
    if (r[0] !== '' && amt > 0) budgets[String(r[0])] = amt;
  });

  var ss = book_();
  var out = { members: members, expenses: expenses, budgets: budgets, egpPerSar: egpPerSar_(), sheetUrl: ss.getUrl(), serverTime: new Date().toISOString() };
  var hub = hubData_();
  Object.keys(hub).forEach(function (k) { out[k] = hub[k]; });
  return out;
}

function readDate_(v) {
  if (Object.prototype.toString.call(v) === '[object Date]') return Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  return String(v).trim().slice(0, 10);
}

function readType_(v) { v = String(v); return v === 'in' || v === 'move' ? v : 'out'; }

function readText_(v) { return String(v == null ? '' : v).trim(); }

/* ---------- Writes ---------- */

function cleanText_(v, max) {
  var s = String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);
  // A leading = + - @ would make Sheets treat the text as a formula. A leading space disarms it.
  if (/^[=+\-@]/.test(s)) s = ' ' + s;
  return s;
}

function memberIds_() {
  return rows_(TABS.members).map(function (r) { return String(r[0]); });
}

function validateExpense_(p) {
  var date = String(p.date || '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || isNaN(new Date(date + 'T00:00:00Z').getTime())) throw new Error('INVALID_DATE');
  var type = readType_(p.type);
  var amount = Math.round(Number(p.amount) * 100) / 100;
  if (!(amount > 0) || amount > MAX_AMOUNT) throw new Error('INVALID_AMOUNT');
  var category = type === 'move' ? MOVE_CATEGORY : p.category;
  if (type !== 'move' && (type === 'in' ? IN_CATEGORIES : OUT_CATEGORIES).indexOf(category) < 0) throw new Error('INVALID_CATEGORY');
  var method = METHODS.indexOf(p.method) >= 0 ? p.method : 'other';
  var ids = memberIds_();
  var memberId = String(p.memberId);
  if (ids.indexOf(memberId) < 0) throw new Error('INVALID_MEMBER');
  var addedBy = ids.indexOf(String(p.addedBy)) >= 0 ? String(p.addedBy) : '';
  var currency = cleanCurrency_(p.currency);
  var forId = '', toId = '';
  if (type === 'out') {
    forId = String(p.forId || '');
    if (forId === memberId) forId = '';
    if (forId && forId !== FAMILY && ids.indexOf(forId) < 0) throw new Error('INVALID_FOR');
  } else if (type === 'move') {
    toId = String(p.toId || '');
    if (ids.indexOf(toId) < 0) throw new Error('INVALID_TO');
    if (toId === memberId) throw new Error('SAME_PERSON');
  }
  return {
    date: date, memberId: memberId, type: type, amount: amount, category: category,
    place: cleanText_(p.place, 80), note: cleanText_(p.note, 200), method: method, addedBy: addedBy,
    currency: currency, rate: rateFor_(currency), forId: forId, toId: toId,
    photo: /^[\w-]{10,60}$/.test(String(p.photo || '')) ? String(p.photo) : ''
  };
}

function expenseRow_(id, e, createdAt, updatedAt) {
  return [id, e.date, e.memberId, e.type, e.amount, e.category, e.place, e.note, e.method, e.addedBy, createdAt, updatedAt, e.currency, e.rate, e.forId, e.toId, e.photo];
}

function withSar_(e) { e.sar = Math.round(e.amount * e.rate * 100) / 100; return e; }

function addExpense_(p) {
  var e = validateExpense_(p);
  var sh = tab_(book_(), TABS.expenses);
  var now = new Date().toISOString();
  var id = Utilities.getUuid();
  var row = expenseRow_(id, e, now, now);
  sh.appendRow(row);
  e.id = id; e.createdAt = now; e.updatedAt = now;
  e.place = e.place.trim(); e.note = e.note.trim();
  return withSar_(e);
}

function updateExpense_(p) {
  var sh = tab_(book_(), TABS.expenses);
  var r = findRow_(sh, p.id);
  if (r < 0) throw new Error('NOT_FOUND');
  var e = validateExpense_(p);
  var old = sh.getRange(r, 1, 1, TABS.expenses.headers.length).getValues()[0];
  var createdAt = String(old[10]);
  // Editing an entry keeps the rate it was saved with, unless its currency changes.
  if (e.currency !== 'SAR' && cleanCurrency_(old[12]) === e.currency && Number(old[13]) > 0) e.rate = Number(old[13]);
  var now = new Date().toISOString();
  var row = expenseRow_(String(p.id), e, createdAt, now);
  sh.getRange(r, 1, 1, row.length).setValues([row]);
  e.id = String(p.id); e.createdAt = createdAt; e.updatedAt = now;
  e.place = e.place.trim(); e.note = e.note.trim();
  return withSar_(e);
}

function deleteExpense_(p) {
  var sh = tab_(book_(), TABS.expenses);
  var r = findRow_(sh, p.id);
  if (r < 0) throw new Error('NOT_FOUND');
  sh.deleteRow(r);
  return { id: String(p.id) };
}

/* Profile fields: '' means "not set". A photo is a small JPEG data URL made on the phone. */
var MAX_PHOTO_CHARS = 45000;
function cleanColor_(v) { v = String(v == null ? '' : v).trim(); return /^#[0-9a-fA-F]{6}$/.test(v) ? v.toLowerCase() : ''; }
function cleanPhoto_(v) { v = String(v == null ? '' : v); return v.length <= MAX_PHOTO_CHARS && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(v) ? v : ''; }
function cleanMethod_(v) { v = String(v == null ? '' : v); return METHODS.indexOf(v) >= 0 ? v : ''; }
function cleanBirthday_(v) { v = String(v == null ? '' : v).slice(0, 10); return /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(new Date(v + 'T00:00:00Z').getTime()) ? v : ''; }

function saveMember_(p) {
  var name = cleanText_(p.name, 30);
  if (!name) throw new Error('INVALID_NAME');
  if (p.photo && !cleanPhoto_(p.photo)) throw new Error('INVALID_PHOTO');
  var sh = tab_(book_(), TABS.members);
  var n = TABS.members.headers.length;
  var active = p.active !== false;
  var currency = cleanCurrency_(p.currency);
  var row, id, order;
  if (p.id) {
    var r = findRow_(sh, p.id);
    if (r < 0) throw new Error('NOT_FOUND');
    var old = sh.getRange(r, 1, 1, n).getValues()[0];
    id = String(p.id); order = Number(old[2]) || 0;
    // A photo left out of the request keeps the saved one; an empty string removes it.
    var photo = p.photo === undefined || p.photo === null ? cleanPhoto_(old[6]) : cleanPhoto_(p.photo);
    row = [id, name, order, active, currency, cleanColor_(p.color), photo, cleanMethod_(p.method), cleanBirthday_(p.birthday)];
    sh.getRange(r, 1, 1, n).setValues([row]);
  } else {
    var existing = rows_(TABS.members);
    if (existing.length >= MAX_MEMBERS) throw new Error('TOO_MANY_MEMBERS');
    order = existing.reduce(function (m, rr) { return Math.max(m, Number(rr[2]) || 0); }, 0) + 1;
    id = Utilities.getUuid();
    row = [id, name, order, true, currency, cleanColor_(p.color), cleanPhoto_(p.photo), cleanMethod_(p.method), cleanBirthday_(p.birthday)];
    sh.appendRow(row);
    active = true;
  }
  return { id: id, name: name.trim(), order: order, active: active, currency: currency, color: row[5], photo: row[6], method: row[7], birthday: row[8] };
}

function saveBudget_(p) {
  var key = String(p.key || '');
  var ok = key === 'total' ||
    (/^cat:/.test(key) && OUT_CATEGORIES.indexOf(key.slice(4)) >= 0) ||
    (/^grp:/.test(key) && CATEGORY_GROUPS.indexOf(key.slice(4)) >= 0) ||
    (/^member:/.test(key) && memberIds_().indexOf(key.slice(7)) >= 0) ||
    (/^expect:/.test(key) && memberIds_().indexOf(key.slice(7)) >= 0);
  if (!ok) throw new Error('INVALID_BUDGET_KEY');
  var amount = Math.round(Number(p.amount) * 100) / 100;
  if (!(amount >= 0) || amount > MAX_AMOUNT) throw new Error('INVALID_AMOUNT');
  var sh = tab_(book_(), TABS.budgets);
  var r = findRow_(sh, key);
  var now = new Date().toISOString();
  if (amount === 0) {
    if (r > 0) sh.deleteRow(r);
  } else if (r > 0) {
    sh.getRange(r, 1, 1, 3).setValues([[key, amount, now]]);
  } else {
    sh.appendRow([key, amount, now]);
  }
  return { key: key, amount: amount };
}

/* =====================================================================
 * Web Push from Apps Script (RFC 8030, RFC 8291 payload encryption, RFC 8292 VAPID).
 * Apps Script has no elliptic-curve or AES-GCM built in, so both are written here in
 * plain JavaScript (BigInt for P-256). Hashing and HMAC use Utilities.
 * ===================================================================== */

var B0 = BigInt(0), B1 = BigInt(1), B2 = BigInt(2), B3 = BigInt(3), B8 = BigInt(8);

/* ---------- bytes ---------- */
function u8_(signed) { return signed.map(function (b) { return b & 255; }); }
function s8_(bytes) { return bytes.map(function (b) { return b > 127 ? b - 256 : b; }); }
function utf8_(str) { return u8_(Utilities.newBlob(String(str)).getBytes()); }
function concat_() { var out = []; for (var i = 0; i < arguments.length; i++) out = out.concat(arguments[i]); return out; }
function b64u_(bytes) { return Utilities.base64EncodeWebSafe(s8_(bytes)).replace(/=+$/, ''); }
function unb64u_(str) { str = String(str).replace(/-/g, '+').replace(/_/g, '/'); while (str.length % 4) str += '='; return u8_(Utilities.base64Decode(str)); }
function hmac_(key, data) { return u8_(Utilities.computeHmacSignature(Utilities.MacAlgorithm.HMAC_SHA_256, s8_(data), s8_(key))); }
function sha256_(data) { return u8_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s8_(data))); }
// Random bytes: Apps Script has no getRandomValues; server-side UUIDs come from a secure generator.
function randomBytes_(n) {
  var out = [];
  while (out.length < n) out = out.concat(sha256_(utf8_(Utilities.getUuid() + Utilities.getUuid() + Date.now() + Math.random())));
  return out.slice(0, n);
}
function bytesToBig_(bytes) { var x = B0; for (var i = 0; i < bytes.length; i++) x = (x << B8) | BigInt(bytes[i]); return x; }
function bigToBytes_(x, len) { var out = new Array(len); for (var i = len - 1; i >= 0; i--) { out[i] = Number(x & BigInt(255)); x >>= B8; } return out; }

/* ---------- P-256 ---------- */
var EC_ = {
  p: BigInt('0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff'),
  n: BigInt('0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551'),
  b: BigInt('0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b'),
  G: { x: BigInt('0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296'), y: BigInt('0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5') }
};
function mod_(x, m) { var r = x % m; return r < B0 ? r + m : r; }
function inv_(x, m) {
  var a = mod_(x, m), b = m, x0 = B1, x1 = B0;
  while (b !== B0) { var q = a / b, t = a - q * b; a = b; b = t; t = x0 - q * x1; x0 = x1; x1 = t; }
  return mod_(x0, m);
}
function ecDouble_(P) {
  if (!P || P.y === B0) return null;
  var p = EC_.p, l = mod_((B3 * P.x * P.x - B3) * inv_(B2 * P.y, p), p);
  var x = mod_(l * l - B2 * P.x, p);
  return { x: x, y: mod_(l * (P.x - x) - P.y, p) };
}
function ecAdd_(P, Q) {
  if (!P) return Q; if (!Q) return P;
  var p = EC_.p;
  if (P.x === Q.x) return mod_(P.y + Q.y, p) === B0 ? null : ecDouble_(P);
  var l = mod_((Q.y - P.y) * inv_(Q.x - P.x, p), p);
  var x = mod_(l * l - P.x - Q.x, p);
  return { x: x, y: mod_(l * (P.x - x) - P.y, p) };
}
function ecMul_(k, P) { var R = null, A = P; while (k > B0) { if (k & B1) R = ecAdd_(R, A); A = ecDouble_(A); k >>= B1; } return R; }
function ecOnCurve_(P) { var p = EC_.p; return mod_(P.y * P.y - (P.x * P.x * P.x - B3 * P.x + EC_.b), p) === B0; }
function pointToBytes_(P) { return concat_([4], bigToBytes_(P.x, 32), bigToBytes_(P.y, 32)); }
function bytesToPoint_(bytes) {
  if (bytes.length !== 65 || bytes[0] !== 4) throw new Error('BAD_KEY');
  var P = { x: bytesToBig_(bytes.slice(1, 33)), y: bytesToBig_(bytes.slice(33)) };
  if (!ecOnCurve_(P)) throw new Error('BAD_KEY');
  return P;
}
function ecKeyPair_() {
  var d = mod_(bytesToBig_(randomBytes_(40)), EC_.n - B1) + B1;
  return { d: d, pub: pointToBytes_(ecMul_(d, EC_.G)) };
}
// ECDSA P-256 / SHA-256 with deterministic nonces (RFC 6979). Returns r||s (64 bytes).
function ecdsaSign_(d, message) {
  var n = EC_.n, h = sha256_(message), z = mod_(bytesToBig_(h), n);
  var x = bigToBytes_(d, 32), hz = bigToBytes_(z, 32);
  var V = []; var K = []; for (var i = 0; i < 32; i++) { V.push(1); K.push(0); }
  K = hmac_(K, concat_(V, [0], x, hz)); V = hmac_(K, V);
  K = hmac_(K, concat_(V, [1], x, hz)); V = hmac_(K, V);
  for (;;) {
    V = hmac_(K, V);
    var k = bytesToBig_(V);
    if (k > B0 && k < n) {
      var R = ecMul_(k, EC_.G), r = mod_(R.x, n);
      if (r !== B0) {
        var s = mod_(inv_(k, n) * (z + r * d), n);
        if (s !== B0) return concat_(bigToBytes_(r, 32), bigToBytes_(s, 32));
      }
    }
    K = hmac_(K, concat_(V, [0])); V = hmac_(K, V);
  }
}

/* ---------- AES-128-GCM (encrypt only) ---------- */
var AES_ = (function () {
  var sbox = [], rcon = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54];
  (function () {
    var p = 1, q = 1;
    do {
      p = p ^ ((p << 1) & 255) ^ (p & 128 ? 0x1b : 0);
      q ^= q << 1; q ^= q << 2; q ^= q << 4; q &= 255; if (q & 128) q ^= 0x09;
      var x = q ^ ((q << 1) | (q >> 7)) ^ ((q << 2) | (q >> 6)) ^ ((q << 3) | (q >> 5)) ^ ((q << 4) | (q >> 4));
      sbox[p] = (x ^ 0x63) & 255;
    } while (p !== 1);
    sbox[0] = 0x63;
  })();
  function xt(a) { return ((a << 1) ^ (a & 128 ? 0x1b : 0)) & 255; }
  function expand(key) {
    var w = key.slice();
    for (var i = 16, r = 1; i < 176; i += 4) {
      var t = w.slice(i - 4, i);
      if (i % 16 === 0) { t = [sbox[t[1]] ^ rcon[r++], sbox[t[2]], sbox[t[3]], sbox[t[0]]]; }
      for (var j = 0; j < 4; j++) w[i + j] = w[i - 16 + j] ^ t[j];
    }
    return w;
  }
  function block(w, input) {
    var s = input.slice(), i, c, r;
    for (i = 0; i < 16; i++) s[i] ^= w[i];
    for (r = 1; r <= 10; r++) {
      for (i = 0; i < 16; i++) s[i] = sbox[s[i]];
      s = [s[0], s[5], s[10], s[15], s[4], s[9], s[14], s[3], s[8], s[13], s[2], s[7], s[12], s[1], s[6], s[11]];
      if (r < 10) for (c = 0; c < 16; c += 4) {
        var a0 = s[c], a1 = s[c + 1], a2 = s[c + 2], a3 = s[c + 3], all = a0 ^ a1 ^ a2 ^ a3;
        s[c] ^= all ^ xt(a0 ^ a1); s[c + 1] ^= all ^ xt(a1 ^ a2); s[c + 2] ^= all ^ xt(a2 ^ a3); s[c + 3] ^= all ^ xt(a3 ^ a0);
      }
      for (i = 0; i < 16; i++) s[i] ^= w[r * 16 + i];
    }
    return s;
  }
  var R = BigInt('0xe1000000000000000000000000000000');
  function gmul(X, Y) {
    var Z = B0, V = Y;
    for (var i = 127; i >= 0; i--) {
      if ((X >> BigInt(i)) & B1) Z ^= V;
      V = (V & B1) ? (V >> B1) ^ R : V >> B1;
    }
    return Z;
  }
  function gcmEncrypt(key, iv, plain) {
    var w = expand(key), zero = []; for (var i = 0; i < 16; i++) zero.push(0);
    var H = bytesToBig_(block(w, zero));
    var j0 = concat_(iv, [0, 0, 0, 1]), out = [], ctr = j0.slice(), Y = B0;
    for (var off = 0; off < plain.length; off += 16) {
      for (var k = 15; k >= 12; k--) { ctr[k] = (ctr[k] + 1) & 255; if (ctr[k] !== 0) break; }
      var ks = block(w, ctr), chunk = plain.slice(off, off + 16), cb = [];
      for (var m = 0; m < chunk.length; m++) cb.push(chunk[m] ^ ks[m]);
      out = out.concat(cb);
      var padded = cb.concat(zero.slice(cb.length));
      Y = gmul(Y ^ bytesToBig_(padded), H);
    }
    Y = gmul(Y ^ ((BigInt(0) << BigInt(64)) | BigInt(plain.length * 8)), H);
    var tag = bigToBytes_(Y ^ bytesToBig_(block(w, j0)), 16);
    return out.concat(tag);
  }
  return { gcmEncrypt: gcmEncrypt, block: function (key, b) { return block(expand(key), b); } };
})();

/* ---------- RFC 8291 payload ---------- */
function hkdfExpand1_(prk, info, len) { return hmac_(prk, concat_(info, [1])).slice(0, len); }
function encryptPush_(uaPublic, authSecret, plaintextBytes, eph) {
  eph = eph || ecKeyPair_();
  var shared = bigToBytes_(ecMul_(eph.d, bytesToPoint_(uaPublic)).x, 32);
  var prkKey = hmac_(authSecret, shared);
  var ikm = hkdfExpand1_(prkKey, concat_(utf8_('WebPush: info'), [0], uaPublic, eph.pub), 32);
  var salt = randomBytes_(16);
  var prk = hmac_(salt, ikm);
  var cek = hkdfExpand1_(prk, concat_(utf8_('Content-Encoding: aes128gcm'), [0]), 16);
  var nonce = hkdfExpand1_(prk, concat_(utf8_('Content-Encoding: nonce'), [0]), 12);
  var cipher = AES_.gcmEncrypt(cek, nonce, concat_(plaintextBytes, [2]));
  return concat_(salt, [0, 0, 16, 0], [65], eph.pub, cipher);
}

/* ---------- VAPID ---------- */
function vapidKeys_() {
  var props = PropertiesService.getScriptProperties();
  var pub = props.getProperty('VAPID_PUBLIC'), priv = props.getProperty('VAPID_PRIVATE');
  if (!pub || !priv) {
    var kp = ecKeyPair_();
    pub = b64u_(kp.pub); priv = b64u_(bigToBytes_(kp.d, 32));
    props.setProperty('VAPID_PUBLIC', pub); props.setProperty('VAPID_PRIVATE', priv);
  }
  return { pub: pub, d: bytesToBig_(unb64u_(priv)) };
}
function vapidJwt_(audience, keys) {
  var cache = CacheService.getScriptCache(), ck = 'JWT:' + audience;
  var hit = cache.get(ck); if (hit) return hit;
  var head = b64u_(utf8_(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  var body = b64u_(utf8_(JSON.stringify({ aud: audience, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: PUSH_CONTACT })));
  var jwt = head + '.' + body + '.' + b64u_(ecdsaSign_(keys.d, utf8_(head + '.' + body)));
  cache.put(ck, jwt, 6 * 3600);
  return jwt;
}
// Builds a UrlFetchApp request for one subscription.
function pushRequest_(sub, payload, keys, eph) {
  var body = encryptPush_(unb64u_(sub.p256dh), unb64u_(sub.auth), utf8_(JSON.stringify(payload)), eph);
  var audience = sub.endpoint.match(/^https:\/\/[^\/]+/)[0];
  return {
    url: sub.endpoint, method: 'post', payload: s8_(body), contentType: 'application/octet-stream', muteHttpExceptions: true,
    headers: { TTL: '86400', Urgency: payload.urgent ? 'high' : 'normal', 'Content-Encoding': 'aes128gcm',
      Authorization: 'vapid t=' + vapidJwt_(audience, keys) + ', k=' + keys.pub }
  };
}

/* =====================================================================
 * Family hub: chat, calendar and reminders, requests, votes, lists, chores,
 * goals, meals, check-ins, activity feed and push notifications.
 * Everything a person writes lands in a sheet; notifications are queued in the
 * Feed sheet and sent by flush (called right after a write, and every 5 minutes).
 * ===================================================================== */

var HUB_URL = 'https://yshafie.github.io/shafie-hub/';
var PUSH_CONTACT = HUB_URL;
var ITEM_KINDS = ['event', 'request', 'poll', 'list', 'chore', 'goal', 'meal', 'status', 'prefs'];
var PREF_KEYS = ['chat', 'requests', 'votes', 'plan', 'chores', 'checkins', 'lists', 'money'];
var PREF_DEFAULT_OFF = { lists: true };
var RIYADH_OFFSET_MS = 3 * 3600 * 1000;

TABS.hub = { name: 'Hub', headers: ['id', 'kind', 'data', 'createdBy', 'createdAt', 'updatedAt'] };
TABS.messages = { name: 'Messages', headers: ['id', 'thread', 'memberId', 'text', 'blob', 'replyTo', 'ref', 'reactions', 'createdAt', 'updatedAt', 'deleted'] };
TABS.blobs = { name: 'Blobs', headers: ['id', 'part', 'parts', 'mime', 'data'] };
TABS.subs = { name: 'PushSubs', headers: ['endpoint', 'memberId', 'p256dh', 'auth', 'ua', 'createdAt', 'lastOk'] };
TABS.feed = { name: 'Feed', headers: ['id', 'at', 'toIds', 'pref', 'title', 'body', 'url', 'tag', 'urgent', 'sent', 'by'] };

/* ---------- versions: clients poll these to know when to reload ---------- */
function bump_(key) {
  var v = String(Date.now());
  PropertiesService.getScriptProperties().setProperty(key || 'HUB_V', v);
  CacheService.getScriptCache().put(key || 'HUB_V', v, 21600);
  return v;
}
function version_(key) {
  var c = CacheService.getScriptCache().get(key);
  if (c) return c;
  var v = PropertiesService.getScriptProperties().getProperty(key) || '0';
  CacheService.getScriptCache().put(key, v, 21600);
  return v;
}

/* ---------- small helpers ---------- */
function nowIso_() { return new Date().toISOString(); }
function memberName_(id) { var r = rows_(TABS.members).filter(function (x) { return String(x[0]) === id; })[0]; return r ? readText_(r[1]) : ''; }
function activeMemberIds_() {
  return rows_(TABS.members).filter(function (r) { return r[0] !== '' && !(r[3] === false || String(r[3]).toUpperCase() === 'FALSE'); }).map(function (r) { return String(r[0]); });
}
function needMember_(id) { if (memberIds_().indexOf(String(id)) < 0) throw new Error('INVALID_MEMBER'); return String(id); }
function money_(n) { return 'SAR ' + Math.round(Number(n) * 100) / 100; }
function riyadhParts_(ms) { var d = new Date(ms + RIYADH_OFFSET_MS); return { date: d.toISOString().slice(0, 10), hm: d.toISOString().slice(11, 16), dow: d.getUTCDay() }; }
function riyadhMs_(date, hm) { var p = date.split('-'), t = String(hm || '09:00').split(':'); return Date.UTC(+p[0], +p[1] - 1, +p[2], +t[0], +t[1]) - RIYADH_OFFSET_MS; }
function addDays_(date, n) { var d = new Date(date + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
function isDate_(v) { return /^\d{4}-\d{2}-\d{2}$/.test(String(v || '')); }

// Cleans whatever a client sends as item data: strings trimmed and length-capped, no formulas.
function sanitize_(v, depth) {
  depth = depth || 0;
  if (depth > 6) return null;
  if (v === null || v === undefined) return null;
  if (typeof v === 'boolean') return v;
  if (typeof v === 'number') return isFinite(v) ? Math.round(v * 100) / 100 : 0;
  if (typeof v === 'string') return cleanText_(v, 2000);
  if (Array.isArray(v)) return v.slice(0, 200).map(function (x) { return sanitize_(x, depth + 1); });
  if (typeof v === 'object') {
    var out = {};
    Object.keys(v).slice(0, 80).forEach(function (k) { if (/^[\w:-]{1,60}$/.test(k)) out[k] = sanitize_(v[k], depth + 1); });
    return out;
  }
  return null;
}

/* ---------- items ---------- */
function readItems_() {
  return rows_(TABS.hub).filter(function (r) { return r[0] !== ''; }).map(function (r) {
    var data = {}; try { data = JSON.parse(String(r[2] || '{}')); } catch (e) { data = {}; }
    return { id: String(r[0]), kind: String(r[1]), data: data, createdBy: String(r[3]), createdAt: String(r[4]), updatedAt: String(r[5]) };
  });
}
function getItem_(id) {
  var sh = tab_(book_(), TABS.hub), r = findRow_(sh, id);
  if (r < 0) return null;
  var row = sh.getRange(r, 1, 1, TABS.hub.headers.length).getValues()[0], data = {};
  try { data = JSON.parse(String(row[2] || '{}')); } catch (e) { data = {}; }
  return { row: r, id: String(row[0]), kind: String(row[1]), data: data, createdBy: String(row[3]), createdAt: String(row[4]), updatedAt: String(row[5]) };
}
function putItem_(item) {
  var sh = tab_(book_(), TABS.hub), json = JSON.stringify(item.data || {});
  if (json.length > 45000) throw new Error('TOO_BIG');
  var now = nowIso_(), row = [item.id, item.kind, json, item.createdBy || '', item.createdAt || now, now];
  var r = item.row || findRow_(sh, item.id);
  if (r > 0) sh.getRange(r, 1, 1, row.length).setValues([row]); else sh.appendRow(row);
  item.updatedAt = now; if (!item.createdAt) item.createdAt = now;
  delete item.row;
  bump_();
  return item;
}
function prefsFor_(memberId, items) {
  var it = (items || readItems_()).filter(function (x) { return x.id === 'prefs:' + memberId; })[0];
  var p = (it && it.data) || {};
  var out = {}; PREF_KEYS.forEach(function (k) { out[k] = p[k] === undefined ? !PREF_DEFAULT_OFF[k] : !!p[k]; });
  return out;
}

function saveItem_(p) {
  var by = needMember_(p.memberId);
  var kind = String(p.kind || '');
  if (ITEM_KINDS.indexOf(kind) < 0 || kind === 'status' || kind === 'prefs') throw new Error('INVALID_KIND');
  var data = sanitize_(p.data || {}) || {};
  var existing = p.id ? getItem_(String(p.id)) : null;
  var isNew = !existing;
  var item = existing || { id: Utilities.getUuid(), kind: kind, createdBy: by };
  if (!isNew && item.kind !== kind) throw new Error('INVALID_KIND');
  // Fields that only server actions may change survive client edits.
  if (!isNew) ['status', 'votes', 'contribs', 'done', 'doneBy', 'doneAt', 'logged', 'decidedBy', 'decidedAt', 'decisionNote', 'expenseId', 'closed', 'turn', 'lastDone'].forEach(function (k) {
    if (item.data[k] !== undefined) data[k] = item.data[k];
  });
  if (kind === 'request') {
    data.from = isNew ? by : item.data.from;
    data.to = needMember_(data.to);
    if (data.to === data.from) throw new Error('SAME_PERSON');
    if (isNew) data.status = 'pending';
  }
  if (kind === 'poll') {
    data.options = (data.options || []).map(function (o) { return cleanText_(o, 120); }).filter(Boolean).slice(0, 10);
    if (data.options.length < 2) throw new Error('POLL_OPTIONS');
    if (isNew) { data.votes = {}; data.closed = false; }
  }
  if (kind === 'chore' && isNew) { data.turn = 0; if (!isDate_(data.next)) data.next = riyadhParts_(Date.now()).date; }
  if (kind === 'goal' && isNew) data.contribs = [];
  if (kind === 'list' && isNew) data.done = false;
  item.data = data;
  putItem_(item);

  var name = memberName_(by);
  if (isNew && kind === 'event') {
    var who = (data.who && data.who.length ? data.who : activeMemberIds_()).filter(function (id) { return id !== by; });
    queue_(who, 'plan', '📅 ' + (data.title || ''), name + ' · ' + (data.date || '') + (data.time ? ' ' + data.time : ''), '#/plan/cal/' + item.id, 'evt:' + item.id, false, by);
  }
  if (isNew && kind === 'request') {
    var what = data.type === 'money' ? 'asks you for ' + money_(data.amount) : 'wants to buy: ' + (data.title || '');
    queue_([data.to], 'requests', (data.type === 'money' ? '💸 ' : '🛍️ ') + name + ' ' + what, data.note || data.title || '', '#/talk/requests/' + item.id, 'req:' + item.id, true, by);
  }
  if (isNew && kind === 'poll') {
    postCard_(by, 'poll', item.id);
    queue_(activeMemberIds_().filter(function (id) { return id !== by; }), 'votes', '🗳️ ' + name + ' started a vote', data.question || '', '#/talk/votes/' + item.id, 'poll:' + item.id, false, by);
  }
  if (isNew && kind === 'list') {
    queue_(activeMemberIds_().filter(function (id) { return id !== by; }), 'lists', '🛒 ' + name + ' added to the list', data.text || '', '#/plan/lists', 'list', false, by);
  }
  return item;
}

function deleteItem_(p) {
  needMember_(p.memberId);
  var sh = tab_(book_(), TABS.hub), r = findRow_(sh, p.id);
  if (r < 0) throw new Error('NOT_FOUND');
  sh.deleteRow(r);
  bump_();
  return { id: String(p.id) };
}

function decideRequest_(p) {
  var by = needMember_(p.memberId), item = getItem_(String(p.id));
  if (!item || item.kind !== 'request') throw new Error('NOT_FOUND');
  if (item.data.to !== by) throw new Error('NOT_ALLOWED');
  if (item.data.status !== 'pending') throw new Error('ALREADY_DECIDED');
  var decision = p.decision === 'approved' ? 'approved' : 'declined';
  item.data.status = decision; item.data.decidedBy = by; item.data.decidedAt = nowIso_(); item.data.decisionNote = cleanText_(p.note, 300);
  var expense = null;
  if (decision === 'approved' && item.data.type === 'money' && Number(item.data.amount) > 0 && p.logTransfer !== false) {
    expense = addExpense_({ type: 'move', memberId: by, toId: item.data.from, amount: item.data.amount, date: riyadhParts_(Date.now()).date,
      method: p.method || 'transfer', note: cleanText_(item.data.title || item.data.note || '', 150), place: '', addedBy: by, currency: 'SAR' });
    item.data.expenseId = expense.id;
    item.data.status = 'done';
  }
  putItem_(item);
  var name = memberName_(by);
  queue_([item.data.from], 'requests', (decision === 'approved' ? '✅ ' + name + ' approved' : '❌ ' + name + ' declined') + (item.data.type === 'money' ? ' ' + money_(item.data.amount) : ': ' + (item.data.title || '')),
    item.data.decisionNote || '', '#/talk/requests/' + item.id, 'req:' + item.id, true, by);
  return { item: item, expense: expense };
}
function completeRequest_(p) {
  var by = needMember_(p.memberId), item = getItem_(String(p.id));
  if (!item || item.kind !== 'request') throw new Error('NOT_FOUND');
  if (item.data.from !== by) throw new Error('NOT_ALLOWED');
  item.data.status = 'done'; if (p.expenseId) item.data.expenseId = cleanText_(p.expenseId, 60);
  putItem_(item);
  queue_([item.data.to], 'requests', '🧾 ' + memberName_(by) + ' bought it: ' + (item.data.title || ''), '', '#/talk/requests/' + item.id, 'req:' + item.id, false, by);
  return item;
}

function votePoll_(p) {
  var by = needMember_(p.memberId), item = getItem_(String(p.id));
  if (!item || item.kind !== 'poll') throw new Error('NOT_FOUND');
  if (item.data.closed) throw new Error('POLL_CLOSED');
  var n = (item.data.options || []).length;
  var choices = (p.choices || []).map(Number).filter(function (i) { return i >= 0 && i < n; });
  if (!item.data.multi) choices = choices.slice(0, 1);
  item.data.votes = item.data.votes || {};
  if (choices.length) item.data.votes[by] = choices; else delete item.data.votes[by];
  putItem_(item);
  var everyone = activeMemberIds_();
  if (everyone.every(function (id) { return item.data.votes[id]; })) {
    queue_([item.createdBy], 'votes', '🗳️ Everyone voted', item.data.question + ' → ' + pollWinner_(item.data), '#/talk/votes/' + item.id, 'poll:' + item.id, false, by);
  }
  return item;
}
function pollWinner_(d) {
  var counts = (d.options || []).map(function () { return 0; });
  Object.keys(d.votes || {}).forEach(function (k) { (d.votes[k] || []).forEach(function (i) { counts[i] = (counts[i] || 0) + 1; }); });
  var best = Math.max.apply(null, counts.concat([0]));
  return d.options.filter(function (o, i) { return counts[i] === best && best > 0; }).join(' / ') || '-';
}
function closePoll_(p) {
  var by = needMember_(p.memberId), item = getItem_(String(p.id));
  if (!item || item.kind !== 'poll') throw new Error('NOT_FOUND');
  item.data.closed = true; putItem_(item);
  queue_(activeMemberIds_().filter(function (id) { return id !== by; }), 'votes', '🏁 ' + (item.data.question || ''), pollWinner_(item.data), '#/talk/votes/' + item.id, 'poll:' + item.id, false, by);
  return item;
}

function toggleList_(p) {
  var by = needMember_(p.memberId), item = getItem_(String(p.id));
  if (!item || item.kind !== 'list') throw new Error('NOT_FOUND');
  item.data.done = !!p.done; item.data.doneBy = p.done ? by : ''; item.data.doneAt = p.done ? nowIso_() : '';
  return putItem_(item);
}
function clearList_(p) {
  needMember_(p.memberId);
  var sh = tab_(book_(), TABS.hub), ids = (p.ids || []).map(String), removed = [];
  readItems_().filter(function (it) { return it.kind === 'list' && ids.indexOf(it.id) >= 0; }).forEach(function (it) {
    var r = findRow_(sh, it.id); if (r > 0) { sh.deleteRow(r); removed.push(it.id); }
  });
  bump_();
  return { removed: removed };
}
function choreDone_(p) {
  var by = needMember_(p.memberId), item = getItem_(String(p.id));
  if (!item || item.kind !== 'chore') throw new Error('NOT_FOUND');
  var members = item.data.members || [];
  item.data.lastDone = { by: by, at: nowIso_() };
  item.data.turn = members.length ? ((Number(item.data.turn) || 0) + 1) % members.length : 0;
  item.data.next = addDays_(riyadhParts_(Date.now()).date, Math.max(1, Number(item.data.every) || 7));
  putItem_(item);
  var nextId = members[item.data.turn];
  if (nextId && nextId !== by) queue_([nextId], 'chores', '🧹 Your turn next: ' + (item.data.title || ''), memberName_(by) + ' just did it · ' + item.data.next, '#/plan/chores', 'chore:' + item.id, false, by);
  return item;
}
function goalAdd_(p) {
  var by = needMember_(p.memberId), item = getItem_(String(p.id));
  if (!item || item.kind !== 'goal') throw new Error('NOT_FOUND');
  var amount = Math.round(Number(p.amount) * 100) / 100;
  if (!(amount !== 0) || Math.abs(amount) > MAX_AMOUNT) throw new Error('INVALID_AMOUNT');
  var before = (item.data.contribs || []).reduce(function (s, c) { return s + Number(c.amount || 0); }, 0);
  item.data.contribs = (item.data.contribs || []).concat([{ by: by, amount: amount, at: nowIso_(), note: cleanText_(p.note, 120) }]);
  putItem_(item);
  var target = Number(item.data.target) || 0;
  if (target && before < target && before + amount >= target) {
    queue_(activeMemberIds_(), 'money', '🎉 Goal reached: ' + (item.data.title || ''), money_(before + amount) + ' saved', '#/plan/goals', 'goal:' + item.id, false, by);
  }
  return item;
}
function checkIn_(p) {
  var by = needMember_(p.memberId);
  var status = String(p.status || '').slice(0, 20), text = cleanText_(p.text, 140);
  var item = getItem_('status:' + by) || { id: 'status:' + by, kind: 'status', createdBy: by };
  item.data = { status: status, text: text, at: nowIso_() };
  putItem_(item);
  var labels = { home: '🏠 is home', onway: '🚗 is on the way home', school: '🎒 is at school', work: '💼 is at work', out: '🛍️ is out', ride: '🙋 needs a ride', busy: '⛔ is busy', sleep: '😴 is sleeping' };
  queue_(activeMemberIds_().filter(function (id) { return id !== by; }), 'checkins', memberName_(by) + ' ' + (labels[status] || '📍 checked in'), text, '#/home', 'status:' + by, status === 'ride', by);
  return item;
}
function savePrefs_(p) {
  var by = needMember_(p.memberId);
  var prefs = {}; PREF_KEYS.forEach(function (k) { prefs[k] = !!(p.prefs || {})[k]; });
  var item = getItem_('prefs:' + by) || { id: 'prefs:' + by, kind: 'prefs', createdBy: by };
  item.data = prefs;
  return putItem_(item);
}

/* ---------- chat ---------- */
function readMessages_(limit, since) {
  var sh = tab_(book_(), TABS.messages), last = sh.getLastRow();
  if (last < 2) return [];
  var from = Math.max(2, last - (limit || 400) + 1);
  return sh.getRange(from, 1, last - from + 1, TABS.messages.headers.length).getValues().filter(function (r) { return r[0] !== ''; }).map(function (r) {
    var reactions = {}, ref = null;
    try { reactions = JSON.parse(String(r[7] || '{}')); } catch (e) { reactions = {}; }
    try { ref = r[6] ? JSON.parse(String(r[6])) : null; } catch (e) { ref = null; }
    return { id: String(r[0]), thread: String(r[1]), memberId: String(r[2]), text: readText_(r[3]), blob: String(r[4] || ''), replyTo: String(r[5] || ''),
      ref: ref, reactions: reactions, createdAt: String(r[8]), updatedAt: String(r[9] || r[8]), deleted: String(r[10]) === '1' };
  }).filter(function (m) { return !since || m.updatedAt > since; });
}
function cleanThread_(t) {
  t = String(t || 'family');
  if (t === 'family' || /^(exp|req|poll|evt|goal|dm):[\w:-]{1,90}$/.test(t)) return t;
  throw new Error('INVALID_THREAD');
}
function postCard_(by, type, id) {
  var sh = tab_(book_(), TABS.messages), now = nowIso_();
  sh.appendRow([Utilities.getUuid(), 'family', by, '', '', '', JSON.stringify({ type: type, id: id }), '{}', now, now, '']);
  bump_('MSG_V');
}
function sendMessage_(p) {
  var by = needMember_(p.memberId), thread = cleanThread_(p.thread);
  var text = cleanText_(p.text, 2000), blob = /^[\w-]{10,60}$/.test(String(p.blob || '')) ? String(p.blob) : '';
  if (!text && !blob) throw new Error('EMPTY');
  var replyTo = /^[\w-]{10,60}$/.test(String(p.replyTo || '')) ? String(p.replyTo) : '';
  var ref = null;
  if (p.ref && /^(expense|request|poll|event|goal)$/.test(p.ref.type) && /^[\w:-]{1,80}$/.test(p.ref.id)) ref = { type: p.ref.type, id: p.ref.id };
  var now = nowIso_(), id = Utilities.getUuid();
  tab_(book_(), TABS.messages).appendRow([id, thread, by, text, blob, replyTo, ref ? JSON.stringify(ref) : '', '{}', now, now, '']);
  bump_('MSG_V');
  // Everyone in the family hears about family-room messages; threads also notify.
  var name = memberName_(by), others = activeMemberIds_().filter(function (x) { return x !== by; });
  var mentioned = [];
  rows_(TABS.members).forEach(function (r) { var nm = readText_(r[1]); if (nm && text.indexOf('@' + nm) >= 0 && String(r[0]) !== by) mentioned.push(String(r[0])); });
  var title = name + (thread === 'family' ? '' : ' · ' + cleanText_(p.threadTitle || '', 60));
  var body = text || '📷 Photo';
  var plain = others.filter(function (x) { return mentioned.indexOf(x) < 0; });
  if (plain.length) queue_(plain, 'chat', title, body, '#/talk/' + encodeURIComponent(thread), 'chat:' + thread, false, by);
  if (mentioned.length) queue_(mentioned, 'mention', '📣 ' + title, body, '#/talk/' + encodeURIComponent(thread), 'chat:' + thread, true, by);
  return { id: id, thread: thread, memberId: by, text: text, blob: blob, replyTo: replyTo, ref: ref, reactions: {}, createdAt: now, updatedAt: now, deleted: false };
}
function messageRow_(id) { var sh = tab_(book_(), TABS.messages), r = findRow_(sh, id); if (r < 0) throw new Error('NOT_FOUND'); return { sh: sh, r: r }; }
function reactMessage_(p) {
  var by = needMember_(p.memberId), emoji = String(p.emoji || '').slice(0, 8);
  if (!emoji) throw new Error('EMPTY');
  var m = messageRow_(String(p.id)), cell = m.sh.getRange(m.r, 8), reactions = {};
  try { reactions = JSON.parse(String(cell.getValue() || '{}')); } catch (e) { reactions = {}; }
  var list = reactions[emoji] || [], i = list.indexOf(by);
  if (i >= 0) list.splice(i, 1); else list.push(by);
  if (list.length) reactions[emoji] = list; else delete reactions[emoji];
  cell.setValue(JSON.stringify(reactions));
  m.sh.getRange(m.r, 10).setValue(nowIso_());
  bump_('MSG_V');
  return { id: String(p.id), reactions: reactions };
}
function deleteMessage_(p) {
  var by = needMember_(p.memberId), m = messageRow_(String(p.id));
  var row = m.sh.getRange(m.r, 1, 1, TABS.messages.headers.length).getValues()[0];
  if (String(row[2]) !== by) throw new Error('NOT_ALLOWED');
  m.sh.getRange(m.r, 4, 1, 2).setValues([['', '']]);
  m.sh.getRange(m.r, 10, 1, 2).setValues([[nowIso_(), '1']]);
  bump_('MSG_V');
  return { id: String(p.id) };
}

/* ---------- photos (chat pictures and receipts), stored in 45k-character parts ---------- */
function uploadBlob_(p) {
  needMember_(p.memberId);
  var data = String(p.data || ''), mime = String(p.mime || '');
  if (!/^image\/(jpeg|png|webp)$/.test(mime) || !/^[A-Za-z0-9+\/=]+$/.test(data) || data.length > 900000) throw new Error('INVALID_PHOTO');
  var id = Utilities.getUuid(), size = 45000, parts = Math.ceil(data.length / size), rows = [];
  for (var i = 0; i < parts; i++) rows.push([id, i, parts, mime, data.slice(i * size, (i + 1) * size)]);
  var sh = tab_(book_(), TABS.blobs);
  sh.getRange(sh.getLastRow() + 1, 1, rows.length, 5).setValues(rows);
  return { id: id };
}
function getBlob_(p) {
  var id = String(p.id || ''), sh = tab_(book_(), TABS.blobs), last = sh.getLastRow();
  if (last < 2) throw new Error('NOT_FOUND');
  var ids = sh.getRange(2, 1, last - 1, 1).getValues(), rows = [];
  for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === id) rows.push(i + 2);
  if (!rows.length) throw new Error('NOT_FOUND');
  var parts = rows.map(function (r) { return sh.getRange(r, 1, 1, 5).getValues()[0]; }).sort(function (a, b) { return a[1] - b[1]; });
  return { id: id, mime: String(parts[0][3]), data: parts.map(function (x) { return String(x[4]); }).join('') };
}

/* ---------- notifications ---------- */
function queue_(toIds, pref, title, body, url, tag, urgent, by) {
  toIds = (toIds || []).filter(Boolean);
  if (!toIds.length) return;
  tab_(book_(), TABS.feed).appendRow([Utilities.getUuid(), nowIso_(), JSON.stringify(toIds), pref, cleanText_(title, 140), cleanText_(body, 300), String(url || '#/home'), String(tag || ''), urgent ? '1' : '', '', by || '']);
  bump_('FEED_V');
}
function readSubs_() {
  return rows_(TABS.subs).filter(function (r) { return r[0] !== ''; }).map(function (r) { return { endpoint: String(r[0]), memberId: String(r[1]), p256dh: String(r[2]), auth: String(r[3]) }; });
}
function subscribePush_(p) {
  var by = needMember_(p.memberId), endpoint = String(p.endpoint || '');
  if (!/^https:\/\/[\w.-]+(:\d+)?\//.test(endpoint) || endpoint.length > 1000) throw new Error('INVALID_SUB');
  unb64u_(p.p256dh); unb64u_(p.auth);
  var sh = tab_(book_(), TABS.subs), r = findRow_(sh, endpoint);
  var row = [endpoint, by, String(p.p256dh), String(p.auth), cleanText_(p.ua, 120), nowIso_(), ''];
  if (r > 0) sh.getRange(r, 1, 1, row.length).setValues([row]); else sh.appendRow(row);
  return { ok: true, vapidKey: vapidKeys_().pub };
}
function unsubscribePush_(p) {
  var sh = tab_(book_(), TABS.subs), r = findRow_(sh, String(p.endpoint || ''));
  if (r > 0) sh.deleteRow(r);
  return { ok: true };
}
function testPush_(p) {
  var by = needMember_(p.memberId);
  queue_([by], 'test', '🔔 Notifications are on', 'This phone will get family alerts.', '#/home', 'test', true, by);
  return flush_();
}
// Sends every queued notification that has not gone out yet.
function flush_() {
  // One flush at a time, without holding the lock that writes need.
  var cache = CacheService.getScriptCache();
  if (cache.get('FLUSHING')) return { sent: 0, busy: true };
  cache.put('FLUSHING', '1', 60);
  try {
    var sh = tab_(book_(), TABS.feed), last = sh.getLastRow();
    if (last < 2) return { sent: 0 };
    var from = Math.max(2, last - 199), rows = sh.getRange(from, 1, last - from + 1, TABS.feed.headers.length).getValues();
    var pending = [];
    rows.forEach(function (r, i) { if (r[0] !== '' && String(r[9]) === '') pending.push({ row: from + i, r: r }); });
    if (!pending.length) return { sent: 0 };
    var subs = readSubs_(), items = readItems_(), prefCache = {}, keys = vapidKeys_(), eph = ecKeyPair_();
    var requests = [], meta = [];
    pending.forEach(function (n) {
      var toIds = []; try { toIds = JSON.parse(String(n.r[2])); } catch (e) { toIds = []; }
      var pref = String(n.r[3]);
      var payload = { title: String(n.r[4]).trim(), body: String(n.r[5]).trim(), url: String(n.r[6]), tag: String(n.r[7]), urgent: String(n.r[8]) === '1', id: String(n.r[0]) };
      toIds.forEach(function (id) {
        if (!prefCache[id]) prefCache[id] = prefsFor_(id, items);
        if (PREF_KEYS.indexOf(pref) >= 0 && !prefCache[id][pref]) return;
        subs.filter(function (s) { return s.memberId === id; }).forEach(function (s) {
          try { requests.push(pushRequest_(s, payload, keys, eph)); meta.push(s); } catch (e) { /* a broken subscription is removed below */ }
        });
      });
      sh.getRange(n.row, 10).setValue('1');
    });
    var sent = 0, gone = [];
    for (var i = 0; i < requests.length; i += 50) {
      var batch = UrlFetchApp.fetchAll(requests.slice(i, i + 50));
      batch.forEach(function (res, j) {
        var code = res.getResponseCode();
        if (code >= 200 && code < 300) sent++;
        else if (code === 404 || code === 410) gone.push(meta[i + j].endpoint);
      });
    }
    if (gone.length) {
      var ss = tab_(book_(), TABS.subs);
      gone.forEach(function (ep) { var r = findRow_(ss, ep); if (r > 0) ss.deleteRow(r); });
    }
    return { sent: sent, removed: gone.length };
  } finally { cache.remove('FLUSHING'); }
}
function readFeed_(limit) {
  var sh = tab_(book_(), TABS.feed), last = sh.getLastRow();
  if (last < 2) return [];
  var from = Math.max(2, last - (limit || 150) + 1);
  return sh.getRange(from, 1, last - from + 1, TABS.feed.headers.length).getValues().filter(function (r) { return r[0] !== '' && r[3] !== 'test'; }).map(function (r) {
    var to = []; try { to = JSON.parse(String(r[2])); } catch (e) { to = []; }
    return { id: String(r[0]), at: String(r[1]), to: to, pref: String(r[3]), title: String(r[4]).trim(), body: String(r[5]).trim(), url: String(r[6]), by: String(r[10] || '') };
  });
}

/* ---------- money alerts ---------- */
function budgetAlert_(by) {
  var budgets = {}; rows_(TABS.budgets).forEach(function (r) { budgets[String(r[0])] = Number(r[1]); });
  var total = budgets.total;
  if (!(total > 0)) return;
  var ym = riyadhParts_(Date.now()).date.slice(0, 7), spent = 0;
  rows_(TABS.expenses).forEach(function (r) {
    if (readType_(r[3]) === 'out' && readDate_(r[1]).slice(0, 7) === ym) spent += (Number(r[4]) || 0) * (cleanCurrency_(r[12]) === 'SAR' ? 1 : (Number(r[13]) || 0));
  });
  var level = spent >= total ? 100 : spent >= total * 0.8 ? 80 : 0;
  var props = PropertiesService.getScriptProperties(), key = 'BUDGET_ALERT_' + ym, prev = Number(props.getProperty(key)) || 0;
  if (level > prev) {
    props.setProperty(key, String(level));
    queue_(activeMemberIds_(), 'money', level === 100 ? '🚨 The family budget is used up' : '⚠️ 80% of the family budget is used', money_(spent) + ' of ' + money_(total) + ' this month', '#/money', 'budget', level === 100, by);
  }
}

/* ---------- reminders (every 5 minutes) ---------- */
function occursOn_(d, day) {
  if (!isDate_(d.date) || day < d.date) return false;
  if (d.until && isDate_(d.until) && day > d.until) return false;
  var rep = d.repeat || 'none';
  if (rep === 'none') return day === d.date;
  if (rep === 'daily') return true;
  var a = new Date(d.date + 'T00:00:00Z'), b = new Date(day + 'T00:00:00Z');
  if (rep === 'weekly') return a.getUTCDay() === b.getUTCDay();
  var lastDay = new Date(Date.UTC(b.getUTCFullYear(), b.getUTCMonth() + 1, 0)).getUTCDate();
  var dom = Math.min(a.getUTCDate(), lastDay);
  if (rep === 'monthly') return b.getUTCDate() === dom;
  if (rep === 'yearly') return a.getUTCMonth() === b.getUTCMonth() && b.getUTCDate() === dom;
  return false;
}
function hubTick() {
  var props = PropertiesService.getScriptProperties(), now = Date.now();
  var last = Number(props.getProperty('LAST_TICK')) || now - 5 * 60000;
  if (now - last > 6 * 3600000) last = now - 10 * 60000;
  props.setProperty('LAST_TICK', String(now));
  try { tickReminders_(last, now); } catch (e) { console.error(e); }
  try { flush_(); } catch (e) { console.error(e); }
  try { trimFeed_(); } catch (e) { console.error(e); }
}
function inWindow_(t, last, now) { return t > last && t <= now; }
function tickReminders_(last, now) {
  var items = readItems_(), everyone = activeMemberIds_();
  var days = [], d0 = riyadhParts_(last - 86400000).date, d1 = riyadhParts_(now + 45 * 86400000).date;
  for (var d = d0; d <= d1 && days.length < 60; d = addDays_(d, 1)) days.push(d);
  items.forEach(function (it) {
    var d = it.data || {};
    if (it.kind === 'event') {
      var who = d.who && d.who.length ? d.who : everyone;
      var remind = Array.isArray(d.remind) ? d.remind : (d.kind === 'renewal' ? [43200, 10080, 1440, 0] : [d.time ? 30 : 0]);
      days.forEach(function (day) {
        if (!occursOn_(d, day)) return;
        var at = riyadhMs_(day, d.time || '09:00');
        remind.forEach(function (mins) {
          var t = at - Number(mins) * 60000;
          if (!inWindow_(t, last, now)) return;
          var when = Number(mins) === 0 ? 'Now' : mins >= 1440 ? 'In ' + Math.round(mins / 1440) + ' day(s)' : 'In ' + (mins >= 60 ? Math.round(mins / 60) + ' h' : mins + ' min');
          var icon = d.kind === 'bill' ? '🧾 ' : d.kind === 'renewal' ? '🪪 ' : '⏰ ';
          queue_(who, 'plan', icon + (d.title || ''), when + ' · ' + day + (d.time ? ' ' + d.time : '') + (d.amount ? ' · ' + money_(d.amount) : ''), '#/plan/cal/' + it.id, 'evt:' + it.id, d.kind !== 'event' || Number(mins) === 0, '');
        });
        // Bills marked to log themselves become an expense on their due day.
        if (d.kind === 'bill' && d.autoLog && Number(d.amount) > 0 && inWindow_(at, last, now)) {
          var logged = d.logged || {};
          if (!logged[day]) {
            try {
              var payer = memberIds_().indexOf(d.payer) >= 0 ? d.payer : it.createdBy;
              var e = addExpense_({ type: 'out', memberId: payer, forId: d.forId || FAMILY, amount: d.amount, category: OUT_CATEGORIES.indexOf(d.category) >= 0 ? d.category : 'bills',
                place: cleanText_(d.title, 80), note: 'Auto: ' + cleanText_(d.title, 100), method: d.method || 'transfer', date: day, addedBy: '', currency: 'SAR' });
              logged[day] = e.id; d.logged = logged;
              putItem_({ id: it.id, kind: it.kind, data: d, createdBy: it.createdBy, createdAt: it.createdAt });
              queue_([payer], 'money', '🧾 Logged: ' + (d.title || ''), money_(d.amount) + ' · ' + day, '#/money', 'bill:' + it.id, false, '');
            } catch (err) { console.error(err); }
          }
        }
      });
    }
    if (it.kind === 'chore' && isDate_(d.next) && d.members && d.members.length) {
      var due = riyadhMs_(d.next, '08:00');
      if (inWindow_(due, last, now)) queue_([d.members[(Number(d.turn) || 0) % d.members.length]], 'chores', '🧹 Your turn today: ' + (d.title || ''), '', '#/plan/chores', 'chore:' + it.id, false, '');
    }
    if (it.kind === 'poll' && !d.closed && d.closes && Date.parse(d.closes) > last && Date.parse(d.closes) <= now) {
      d.closed = true;
      putItem_({ id: it.id, kind: it.kind, data: d, createdBy: it.createdBy, createdAt: it.createdAt });
      queue_(everyone, 'votes', '🏁 ' + (d.question || ''), pollWinner_(d), '#/talk/votes/' + it.id, 'poll:' + it.id, false, '');
    }
  });
  // Birthdays: the day before (everyone else) and on the day (everyone).
  rows_(TABS.members).forEach(function (r) {
    var bd = cleanBirthday_(readDate_(r[8])), id = String(r[0]), name = readText_(r[1]);
    if (!bd || everyone.indexOf(id) < 0) return;
    days.slice(0, 4).forEach(function (day) {
      if (day.slice(5) !== bd.slice(5)) return;
      var eve = riyadhMs_(addDays_(day, -1), '20:00'), morning = riyadhMs_(day, '09:00');
      if (inWindow_(eve, last, now)) queue_(everyone.filter(function (x) { return x !== id; }), 'plan', '🎂 ' + name + '’s birthday is tomorrow', '', '#/home', 'bday:' + id, false, '');
      if (inWindow_(morning, last, now)) queue_(everyone, 'plan', '🎉 Happy birthday, ' + name + '!', '', '#/home', 'bday:' + id, true, '');
    });
  });
}
function trimFeed_() {
  var sh = tab_(book_(), TABS.feed), last = sh.getLastRow();
  if (last > 800) sh.deleteRows(2, last - 600);
}

/* ---------- loading and polling ---------- */
function hubData_() {
  return { items: readItems_(), messages: readMessages_(400), feed: readFeed_(150), vapidKey: vapidKeys_().pub,
    v: version_('HUB_V'), mv: version_('MSG_V'), fv: version_('FEED_V') };
}
function poll_(p) {
  var out = { v: version_('HUB_V'), mv: version_('MSG_V'), fv: version_('FEED_V') };
  if (p.mv !== out.mv) out.messages = readMessages_(400, String(p.since || ''));
  if (p.fv !== out.fv) out.feed = readFeed_(150);
  return out;
}

/* ---------- one-time setup, run from the editor ---------- */
// Creates the new sheets, the push keys and the 5-minute reminder trigger.
function setupHub() {
  var ss = book_();
  ['hub', 'messages', 'blobs', 'subs', 'feed'].forEach(function (k) { tab_(ss, TABS[k]); });
  tab_(ss, TABS.expenses); tab_(ss, TABS.members);
  var keys = vapidKeys_();
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'hubTick') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('hubTick').timeBased().everyMinutes(5).create();
  UrlFetchApp.fetch(HUB_URL, { muteHttpExceptions: true });
  bump_(); bump_('MSG_V'); bump_('FEED_V');
  Logger.log('Hub ready. Push key ' + keys.pub.slice(0, 12) + '…, reminders every 5 minutes.');
}

var HUB_ACTIONS = {
  poll: poll_,
  saveItem: function (p) { return withLock_(function () { return saveItem_(p); }); },
  deleteItem: function (p) { return withLock_(function () { return deleteItem_(p); }); },
  decideRequest: function (p) { return withLock_(function () { return decideRequest_(p); }); },
  completeRequest: function (p) { return withLock_(function () { return completeRequest_(p); }); },
  votePoll: function (p) { return withLock_(function () { return votePoll_(p); }); },
  closePoll: function (p) { return withLock_(function () { return closePoll_(p); }); },
  toggleList: function (p) { return withLock_(function () { return toggleList_(p); }); },
  clearList: function (p) { return withLock_(function () { return clearList_(p); }); },
  choreDone: function (p) { return withLock_(function () { return choreDone_(p); }); },
  goalAdd: function (p) { return withLock_(function () { return goalAdd_(p); }); },
  checkIn: function (p) { return withLock_(function () { return checkIn_(p); }); },
  savePrefs: function (p) { return withLock_(function () { return savePrefs_(p); }); },
  sendMessage: function (p) { return withLock_(function () { return sendMessage_(p); }); },
  reactMessage: function (p) { return withLock_(function () { return reactMessage_(p); }); },
  deleteMessage: function (p) { return withLock_(function () { return deleteMessage_(p); }); },
  uploadBlob: function (p) { return withLock_(function () { return uploadBlob_(p); }); },
  getBlob: getBlob_,
  subscribePush: function (p) { return withLock_(function () { return subscribePush_(p); }); },
  unsubscribePush: function (p) { return withLock_(function () { return unsubscribePush_(p); }); },
  testPush: testPush_,
  flush: flush_
};
