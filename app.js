
(function () {
'use strict';

/* =========================================================
   Text, categories, colours
   ========================================================= */
var T = {
  en: {
    family: 'Shafie family', home: 'Home', activity: 'Activity', budgets: 'Budgets', settings: 'Settings', add: 'Add',
    spentIn: 'Spent in {m}', spent: 'Spent', moneyIn: 'Money in', cur: 'SAR',
    lessThan: '{a} less than this time in {m}', moreThan: '{a} more than this time in {m}',
    lessThanFull: '{a} less than {m}', moreThanFull: '{a} more than {m}', sameAs: 'Same as {m}',
    leftOf: '{a} left of {b}', overBy: '{a} over the {b} budget',
    byPerson: 'By person', byCategory: 'By category', dayByDay: 'Day by day', topPlaces: 'Top places', recent: 'Recent', seeAll: 'See all',
    emptyMonth: 'Nothing logged for {m} yet. Tap + to add the first expense.',
    updated: 'Updated {t}', justNow: 'just now', minAgo: '{n} min ago',
    search: 'Search place, note or amount', allPeople: 'Everyone', allCats: 'All categories',
    entries: '{n} entries', entry: '1 entry', spentTotal: '{a} spent', inTotal: '{a} in',
    noMatch: 'Nothing matches these filters.', clear: 'Clear filters',
    newExpense: 'New expense', newIncome: 'Money in', editEntry: 'Edit entry', out: 'Spent', inn: 'Money in',
    who: 'Who', category: 'Category', where: 'Where', wherePh: 'e.g. Panda, Al Baik, Jarir', when: 'Date', paidWith: 'Paid with', note: 'Note', notePh: 'Optional',
    save: 'Save', saveChanges: 'Save changes', saved: 'Saved', deleted: 'Deleted', del: 'Delete', delConfirm: 'Tap again to delete', close: 'Close', cancel: 'Cancel',
    needAmount: 'Enter an amount above zero.', needCat: 'Pick a category.', needWho: 'Pick who this is for.',
    familyBudget: 'Family budget for {m}', setBudget: 'Set budget', noBudget: 'No budget set', budgetOf: '{a} of {b}', budgetFor: '{x} budget', removeBudget: 'Remove budget',
    monthlyAmount: 'Monthly amount (SAR)', perCategory: 'Per category', perPerson: 'Per person', budgetHint: 'Budgets repeat every month.',
    youAre: 'You are', language: 'Language', members: 'Family members', addPerson: 'Add person', hidden: 'Hidden from lists', edit: 'Edit',
    name: 'Name', showInLists: 'Show in lists', show: 'Show', hide: 'Hide',
    pin: 'Family PIN', pinOn: 'On. Everyone enters it once per phone.', pinOff: 'Off. Anyone with the link can open the app.',
    changePin: 'Change PIN', setPin: 'Set a PIN', turnOffPin: 'Turn off PIN', newPin: 'New PIN (4 to 8 digits)', pinSaved: 'PIN updated. Share the new one with the family.', pinRemoved: 'PIN turned off',
    data: 'Data', csv: 'Download CSV', sheet: 'Open the Google Sheet', sheetHint: 'Only the person who set up the app can open the sheet.',
    privacy: 'Everyone with the link' + ' and PIN can see and edit every entry.',
    homeScreen: 'Tip: open the link in Safari or Chrome, then Share > Add to Home Screen to use it like an app.',
    setupTitle: 'Set up the family space', setupLead: 'Add everyone whose spending you want to track. You can change this later.',
    setupPin: 'Family PIN (recommended)', setupPinHint: '4 to 8 digits. Without a PIN, anyone who gets the link can see your spending.',
    create: 'Create family space', pinTitle: 'Enter the family PIN', pinLead: 'Ask whoever set up the app for the PIN.', unlock: 'Unlock',
    whoTitle: 'Who is using this phone?', whoLead: 'New entries will be added under your name. You can switch any time in Settings.', justLooking: 'Just looking',
    loading: 'Loading the family sheet', retry: 'Try again',
    err_NETWORK: 'Couldn’t reach the family sheet. Check your connection and try again.',
    err_PIN_WRONG: 'That PIN isn’t right.', err_PIN_LOCKED: 'Too many wrong PINs. Try again in 10 minutes.',
    err_INVALID_PIN: 'The PIN must be 4 to 8 digits.', err_INVALID_MEMBERS: 'Add at least one name.', err_TOO_MANY_MEMBERS: 'That’s more than 16 people.',
    err_INVALID_AMOUNT: 'Enter an amount above zero.', err_INVALID_DATE: 'Pick a valid date.', err_INVALID_CATEGORY: 'Pick a category.',
    err_INVALID_MEMBER: 'That person was removed. Pick someone else.', err_NOT_FOUND: 'Someone else already deleted this entry.',
    err_INVALID_NAME: 'Enter a name.', err_ALREADY_SETUP: 'The family space is already set up. Reload the page.', err_other: 'Something went wrong: {e}',
    methods: { cash: 'Cash', card: 'Card', applepay: 'Apple Pay', stcpay: 'STC Pay', transfer: 'Transfer', other: 'Other' },
    curEGP: 'EGP', currency: 'Currency', currencyHint: 'Totals and budgets are shown in SAR, converted at the rate below.',
    rateTitle: 'Exchange rate', rateLine: '1 SAR = {r} EGP', rateEdit: 'Change rate', rateLabel: 'Egyptian pounds for 1 Saudi riyal',
    rateHint: 'New EGP entries use this rate. Entries already saved keep the rate they were saved with.',
    err_INVALID_RATE: 'Enter a rate above zero.',
    defaultNames: ['', ''],
    familyShort: 'Family', familyLong: 'Family / house', transfer: 'Transfer', newTransfer: 'New transfer',
    paidBy: 'Paid by', forWhom: 'Who it was for', whoGot: 'Who got it', from: 'From', to: 'To',
    forX: 'for {x}', paidByX: 'paid by {x}', fromTo: '{a} → {b}',
    forHint: 'Pick Family for things the whole house uses. It won’t count against the person who paid.',
    transferHint: 'A transfer only moves money inside the family, so it isn’t counted as spending or income. Log what gets bought with it as spending.',
    needTo: 'Pick who got the money.', err_SAME_PERSON: 'Pick two different people.',
    err_INVALID_FOR: 'That person was removed. Pick someone else.', err_INVALID_TO: 'That person was removed. Pick someone else.',
    paidForFamily: 'Paid for the family', paidForHint: 'Family shopping and things bought for someone else, by who paid.',
    sentGot: 'Sent {a} · Got {b}', movedTotal: '{a} moved',
    expectedIn: 'Expected money in', expectFrom: 'Expected from {x}', receivedOf: '{a} of {b} received', receivedNoPlan: '{a} received',
    moneyInOf: '{a} of {b} expected', stillExpected: '{a} still to come',
    noExpect: 'Not set',
    expectHint: 'What this person usually brings in each month. It only counts as money in once it arrives and someone logs it.',
    newEntry: 'New entry', appearance: 'Appearance', themeSystem: 'Automatic', themeLight: 'Light', themeDark: 'Dark',
    profile: 'Profile', editProfile: 'Edit profile', photo: 'Photo', addPhoto: 'Add photo', changePhoto: 'Change photo', removePhoto: 'Remove photo',
    color: 'Colour', birthday: 'Birthday', defaultMethod: 'Usually pays with', noDefault: 'No default',
    personalBudget: 'Personal monthly budget', expectedIncome: 'Expected monthly income', optional: 'Optional',
    birthdayIn: '{x}’s birthday is in {n} days', birthdayTomorrow: '{x}’s birthday is tomorrow', birthdayToday: 'Happy birthday, {x}!',
    ageTurns: 'Turns {n}', mostUsed: 'Most used', quickPlaces: 'Recent places', quickNotes: 'Recent notes', allOf: 'All of {x}',
    spentOnThem: 'Spent on {x}', paidForHouse: 'Paid for the family', moneyInThem: 'Money in', ofBudget: 'of {b} budget', noBudgetSet: 'No budget',
    expectedOf: 'of {b} expected', seeEntries: 'See all entries', perGroup: 'Per group', items: 'Items', thisMonth: 'This month',
    topCats: 'Where it went', viewProfile: 'View profile', me: 'Me', err_INVALID_PHOTO: 'That photo couldn’t be used. Try another one.',
    photoHint: 'Shown on everyone’s phone. Kept small so the app stays fast.', paidTotal: 'Paid in total', paidTotalHint: 'For themselves, the family and others'
  },
  ar: {
    family: 'عائلة الشافعي', home: 'الرئيسية', activity: 'السجل', budgets: 'الميزانية', settings: 'الإعدادات', add: 'إضافة',
    spentIn: 'المصروف في {m}', spent: 'المصروف', moneyIn: 'الدخل', cur: 'ر.س',
    lessThan: 'أقل بـ {a} من نفس الوقت في {m}', moreThan: 'أكثر بـ {a} من نفس الوقت في {m}',
    lessThanFull: 'أقل بـ {a} من {m}', moreThanFull: 'أكثر بـ {a} من {m}', sameAs: 'نفس {m}',
    leftOf: 'باقي {a} من {b}', overBy: 'تجاوزنا ميزانية {b} بـ {a}',
    byPerson: 'حسب الشخص', byCategory: 'حسب الفئة', dayByDay: 'يوم بيوم', topPlaces: 'أكثر الأماكن', recent: 'آخر المصاريف', seeAll: 'عرض الكل',
    emptyMonth: 'لا يوجد مصروف مسجل في {m} بعد. اضغط + لإضافة أول مصروف.',
    updated: 'آخر تحديث {t}', justNow: 'الآن', minAgo: 'قبل {n} د',
    search: 'ابحث بالمكان أو الملاحظة أو المبلغ', allPeople: 'الكل', allCats: 'كل الفئات',
    entries: '{n} عملية', entry: 'عملية واحدة', spentTotal: 'مصروف {a}', inTotal: 'دخل {a}',
    noMatch: 'لا توجد نتائج لهذه الفلاتر.', clear: 'مسح الفلاتر',
    newExpense: 'مصروف جديد', newIncome: 'دخل جديد', editEntry: 'تعديل', out: 'مصروف', inn: 'دخل',
    who: 'لمين', category: 'الفئة', where: 'المكان', wherePh: 'مثلاً: بنده، البيك، جرير', when: 'التاريخ', paidWith: 'طريقة الدفع', note: 'ملاحظة', notePh: 'اختياري',
    save: 'حفظ', saveChanges: 'حفظ التعديل', saved: 'تم الحفظ', deleted: 'تم الحذف', del: 'حذف', delConfirm: 'اضغط مرة ثانية للحذف', close: 'إغلاق', cancel: 'إلغاء',
    needAmount: 'اكتب مبلغ أكبر من صفر.', needCat: 'اختر الفئة.', needWho: 'اختر الشخص.',
    familyBudget: 'ميزانية العائلة لشهر {m}', setBudget: 'حدد ميزانية', noBudget: 'لا توجد ميزانية', budgetOf: '{a} من {b}', budgetFor: 'ميزانية {x}', removeBudget: 'حذف الميزانية',
    monthlyAmount: 'المبلغ الشهري (ر.س)', perCategory: 'حسب الفئة', perPerson: 'حسب الشخص', budgetHint: 'الميزانية تتكرر كل شهر.',
    youAre: 'أنت', language: 'اللغة', members: 'أفراد العائلة', addPerson: 'إضافة شخص', hidden: 'مخفي من القوائم', edit: 'تعديل',
    name: 'الاسم', showInLists: 'يظهر في القوائم', show: 'إظهار', hide: 'إخفاء',
    pin: 'الرقم السري للعائلة', pinOn: 'مفعّل. كل شخص يدخله مرة واحدة على جواله.', pinOff: 'غير مفعّل. أي شخص معه الرابط يقدر يفتح التطبيق.',
    changePin: 'تغيير الرقم السري', setPin: 'تفعيل رقم سري', turnOffPin: 'إيقاف الرقم السري', newPin: 'رقم سري جديد (٤ إلى ٨ أرقام)', pinSaved: 'تم تغيير الرقم السري. أرسله للعائلة.', pinRemoved: 'تم إيقاف الرقم السري',
    data: 'البيانات', csv: 'تحميل ملف CSV', sheet: 'فتح ملف Google Sheet', sheetHint: 'فقط الشخص اللي أنشأ التطبيق يقدر يفتح الملف.',
    privacy: 'كل من معه الرابط والرقم السري يقدر يشوف ويعدّل كل المصاريف.',
    homeScreen: 'نصيحة: افتح الرابط في سفاري أو كروم، ثم مشاركة > إضافة إلى الشاشة الرئيسية ليصير مثل التطبيق.',
    setupTitle: 'تجهيز مساحة العائلة', setupLead: 'أضف كل شخص تبغى تتابع مصروفه. تقدر تعدّل لاحقاً.',
    setupPin: 'رقم سري للعائلة (ننصح به)', setupPinHint: 'من ٤ إلى ٨ أرقام. بدونه أي شخص يوصله الرابط يقدر يشوف المصاريف.',
    create: 'إنشاء مساحة العائلة', pinTitle: 'أدخل الرقم السري للعائلة', pinLead: 'اطلبه من الشخص اللي جهّز التطبيق.', unlock: 'دخول',
    whoTitle: 'مين يستخدم هذا الجوال؟', whoLead: 'المصاريف الجديدة تنضاف باسمك. تقدر تغيّر من الإعدادات.', justLooking: 'بس أتفرج',
    loading: 'جاري تحميل بيانات العائلة', retry: 'حاول مرة ثانية',
    err_NETWORK: 'تعذّر الوصول لبيانات العائلة. تأكد من الإنترنت وحاول مرة ثانية.',
    err_PIN_WRONG: 'الرقم السري غير صحيح.', err_PIN_LOCKED: 'محاولات خاطئة كثيرة. حاول بعد ١٠ دقائق.',
    err_INVALID_PIN: 'الرقم السري لازم يكون من ٤ إلى ٨ أرقام.', err_INVALID_MEMBERS: 'أضف اسم واحد على الأقل.', err_TOO_MANY_MEMBERS: 'العدد أكثر من ١٦ شخص.',
    err_INVALID_AMOUNT: 'اكتب مبلغ أكبر من صفر.', err_INVALID_DATE: 'اختر تاريخ صحيح.', err_INVALID_CATEGORY: 'اختر الفئة.',
    err_INVALID_MEMBER: 'هذا الشخص انحذف. اختر شخص ثاني.', err_NOT_FOUND: 'أحد ثاني حذف هذه العملية.',
    err_INVALID_NAME: 'اكتب الاسم.', err_ALREADY_SETUP: 'مساحة العائلة جاهزة من قبل. حدّث الصفحة.', err_other: 'حصل خطأ: {e}',
    methods: { cash: 'كاش', card: 'بطاقة', applepay: 'Apple Pay', stcpay: 'STC Pay', transfer: 'تحويل', other: 'أخرى' },
    curEGP: 'ج.م', currency: 'العملة', currencyHint: 'المجاميع والميزانية بالريال، محوّلة بسعر الصرف تحت.',
    rateTitle: 'سعر الصرف', rateLine: '١ ريال = {r} جنيه', rateEdit: 'تغيير السعر', rateLabel: 'كم جنيه مصري مقابل ١ ريال سعودي',
    rateHint: 'العمليات الجديدة بالجنيه تستخدم هذا السعر. العمليات المحفوظة تبقى على سعرها.',
    err_INVALID_RATE: 'اكتب سعر أكبر من صفر.',
    defaultNames: ['', ''],
    familyShort: 'البيت', familyLong: 'البيت / العائلة', transfer: 'تحويل', newTransfer: 'تحويل جديد',
    paidBy: 'مين دفع', forWhom: 'المصروف لمين', whoGot: 'مين استلم', from: 'من', to: 'إلى',
    forX: 'لـ{x}', paidByX: 'دفع {x}', fromTo: '{a} ← {b}',
    forHint: 'اختر البيت للأشياء اللي يستخدمها الكل. ما تنحسب على اللي دفع.',
    transferHint: 'التحويل ينقل فلوس بين أفراد العائلة بس، فما ينحسب مصروف ولا دخل. سجّل اللي ينشرى فيه كمصروف.',
    needTo: 'اختر مين استلم الفلوس.', err_SAME_PERSON: 'اختر شخصين مختلفين.',
    err_INVALID_FOR: 'هذا الشخص انحذف. اختر شخص ثاني.', err_INVALID_TO: 'هذا الشخص انحذف. اختر شخص ثاني.',
    paidForFamily: 'مين صرف على البيت', paidForHint: 'مشتريات البيت والأشياء اللي انشرت لغيره، حسب اللي دفع.',
    sentGot: 'حوّل {a} · استلم {b}', movedTotal: 'تحويلات {a}',
    expectedIn: 'الدخل المتوقع', expectFrom: 'المتوقع من {x}', receivedOf: 'وصل {a} من {b}', receivedNoPlan: 'وصل {a}',
    moneyInOf: '{a} من {b} متوقع', stillExpected: 'باقي {a} ما وصل',
    noExpect: 'غير محدد',
    expectHint: 'اللي يجيبه هذا الشخص عادة كل شهر. ما ينحسب دخل إلا لما يوصل وأحد يسجله.',
    newEntry: 'عملية جديدة', appearance: 'المظهر', themeSystem: 'تلقائي', themeLight: 'فاتح', themeDark: 'داكن',
    profile: 'الملف الشخصي', editProfile: 'تعديل الملف', photo: 'الصورة', addPhoto: 'إضافة صورة', changePhoto: 'تغيير الصورة', removePhoto: 'حذف الصورة',
    color: 'اللون', birthday: 'تاريخ الميلاد', defaultMethod: 'يدفع عادة بـ', noDefault: 'بدون',
    personalBudget: 'ميزانية شخصية شهرية', expectedIncome: 'الدخل الشهري المتوقع', optional: 'اختياري',
    birthdayIn: 'عيد ميلاد {x} بعد {n} أيام', birthdayTomorrow: 'عيد ميلاد {x} بكرة', birthdayToday: 'كل سنة وأنت طيب يا {x}!',
    ageTurns: 'يكمل {n} سنة', mostUsed: 'الأكثر استخداماً', quickPlaces: 'أماكن سابقة', quickNotes: 'ملاحظات سابقة', allOf: 'كل {x}',
    spentOnThem: 'مصروف {x}', paidForHouse: 'صرف على البيت', moneyInThem: 'الدخل', ofBudget: 'من ميزانية {b}', noBudgetSet: 'بدون ميزانية',
    expectedOf: 'من {b} متوقع', seeEntries: 'كل العمليات', perGroup: 'حسب المجموعة', items: 'التفاصيل', thisMonth: 'هذا الشهر',
    topCats: 'وين راحت الفلوس', viewProfile: 'عرض الملف', me: 'أنا', err_INVALID_PHOTO: 'ما قدرنا نستخدم هذه الصورة. جرّب صورة ثانية.',
    photoHint: 'تظهر على جوالات الكل. نصغّرها عشان التطبيق يبقى سريع.', paidTotal: 'دفع إجمالاً', paidTotalHint: 'لنفسه وللبيت ولغيره'
  }
};
// Index of the default member whose money is in Egyptian pounds.
var DEFAULT_EGP_INDEX = 5;

// Spending categories: groups, each with detailed items. Code.gs keeps the same ids.
var GROUPS = [
  ['food', '🍽️', "Food & groceries", "أكل ومقاضي", [
    ['groceries', '🛒', "Supermarket", "سوبرماركت"],
    ['produce', '🥦', "Fruits & vegetables", "خضار وفواكه"],
    ['meat', '🥩', "Meat, chicken & fish", "لحوم ودجاج وسمك"],
    ['bakery', '🥖', "Bakery & bread", "مخبز وعيش"],
    ['baqala', '🏪', "Corner shop", "بقالة"],
    ['water', '💧', "Drinking water", "مياه شرب"],
    ['dining', '🍔', "Restaurants", "مطاعم"],
    ['delivery', '🛵', "Food delivery apps", "تطبيقات التوصيل"],
    ['coffee', '☕', "Coffee shops", "كافيهات وقهوة"],
    ['sweets', '🍰', "Sweets & desserts", "حلويات"],
    ['snacks', '🍿', "Snacks & drinks", "سناكات ومشروبات"]]],
  ['home', '🏠', "Home", "البيت", [
    ['home', '🔑', "Rent", "إيجار"],
    ['maid', '🧹', "Housemaid & help", "عاملة ومساعدة منزلية"],
    ['cleaning', '🧽', "Cleaning supplies", "منظفات"],
    ['furniture', '🛋️', "Furniture & appliances", "أثاث وأجهزة"],
    ['repairs', '🛠️', "Home repairs", "صيانة البيت"],
    ['gas_cyl', '🔥', "Gas cylinder", "غاز"],
    ['kitchen', '🍳', "Kitchen & tableware", "أدوات مطبخ"]]],
  ['utilities', '💡', "Bills & connectivity", "فواتير واتصالات", [
    ['internet', '📶', "Home internet (Wi-Fi)", "إنترنت البيت"],
    ['electricity', '⚡', "Electricity", "كهرباء"],
    ['water_bill', '🚰', "Water bill", "فاتورة المياه"],
    ['mobile', '📱', "Mobile plans (calls & data)", "باقات الجوال"],
    ['bills', '🧾', "Other bills", "فواتير أخرى"]]],
  ['subs', '🔁', "Subscriptions", "اشتراكات", [
    ['ai', '🤖', "AI (Claude)", "ذكاء اصطناعي (Claude)"],
    ['streaming', '🎬', "Streaming (Netflix, Shahid)", "منصات مشاهدة"],
    ['music', '🎵', "Music", "موسيقى"],
    ['cloud', '☁️', "Apps & cloud storage", "تطبيقات وتخزين سحابي"],
    ['gaming', '🎮', "Gaming", "ألعاب"],
    ['subs', '🔁', "Other subscriptions", "اشتراكات أخرى"]]],
  ['car', '🚗', "Car & transport", "سيارة ومواصلات", [
    ['fuel', '⛽', "Fuel", "بنزين"],
    ['car_care', '🔧', "Service & oil change", "صيانة وتغيير زيت"],
    ['tires', '🛞', "Tires & parts", "كفرات وقطع غيار"],
    ['car_wash', '🧼', "Car wash", "غسيل السيارة"],
    ['car_ins', '🛡️', "Car insurance", "تأمين السيارة"],
    ['car_reg', '📄', "Istimara & inspection", "استمارة وفحص دوري"],
    ['fines', '🚨', "Traffic fines", "مخالفات مرورية"],
    ['parking', '🅿️', "Parking", "مواقف"],
    ['transport', '🚕', "Taxi & ride apps", "تكسي وتطبيقات"],
    ['metro', '🚇', "Metro & bus", "مترو وباص"]]],
  ['gov', '🏛️', "Government", "حكومي", [
    ['gov', '🪪', "Iqama fees", "رسوم الإقامات"],
    ['dependents', '👨‍👩‍👧', "Dependents fee", "رسوم المرافقين"],
    ['visas', '🛂', "Visas & exit re-entry", "تأشيرات وخروج وعودة"],
    ['passports', '📘', "Passports & embassy", "جوازات وسفارة"],
    ['gov_other', '🏛️', "Other government fees", "رسوم حكومية أخرى"]]],
  ['health', '🩺', "Health", "صحة", [
    ['health', '💊', "Pharmacy", "صيدلية"],
    ['doctor', '👨‍⚕️', "Doctor & hospital", "دكتور ومستشفى"],
    ['dental', '🦷', "Dental", "أسنان"],
    ['optical', '👓', "Eyes & glasses", "عيون ونظارات"],
    ['lab', '🧪', "Lab tests", "تحاليل"],
    ['health_ins', '🩺', "Health insurance", "تأمين طبي"],
    ['fitness', '🏋️', "Gym & sports", "نادي ورياضة"]]],
  ['education', '🎓', "Education", "تعليم", [
    ['education', '🏫', "School fees", "رسوم المدارس"],
    ['courses', '📚', "Courses & tutoring", "دورات ودروس"],
    ['uni', '🎓', "University", "جامعة"],
    ['supplies', '✏️', "Books & supplies", "كتب وأدوات"],
    ['transport_school', '🚌', "School transport", "توصيل المدارس"]]],
  ['personal', '👤', "Personal", "شخصي", [
    ['shopping', '👕', "Clothes & shoes", "ملابس وأحذية"],
    ['care', '💈', "Barber & salon", "حلاقة وصالون"],
    ['cosmetics', '🧴', "Perfume & cosmetics", "عطور ومستحضرات"],
    ['electronics', '💻', "Phones & electronics", "جوالات وإلكترونيات"],
    ['accessories', '⌚', "Watches & accessories", "ساعات وإكسسوارات"],
    ['kids', '🧃', "Pocket money", "مصروف شخصي"]]],
  ['fun', '🎉', "Outings & travel", "طلعات وسفر", [
    ['fun', '🎳', "Outings", "طلعات"],
    ['events', '🎟️', "Events & tickets", "فعاليات وتذاكر"],
    ['hobbies', '🎨', "Hobbies", "هوايات"],
    ['travel', '✈️', "Flights & travel", "طيران وسفر"],
    ['hotels', '🏨', "Hotels & stays", "فنادق وسكن"]]],
  ['giving', '🎁', "Family & giving", "عائلة وعطاء", [
    ['family', '🎁', "Gifts", "هدايا"],
    ['occasions', '🎊', "Occasions & Eid", "مناسبات وعيد"],
    ['relatives', '🤝', "Help for relatives", "مساعدة الأقارب"],
    ['charity', '🤲', "Charity & zakat", "صدقة وزكاة"]]],
  ['money', '💳', "Instalments & fees", "أقساط ورسوم", [
    ['debt', '🗓️', "Instalments (Tabby, Tamara)", "أقساط (تابي وتمارا)"],
    ['loan', '🏦', "Loan repayment", "سداد قروض"],
    ['bank_fees', '🏧', "Bank & transfer fees", "رسوم بنكية وتحويل"],
    ['other', '📦', "Other", "أخرى"]]]
];
var CATS_OUT = [];
var GROUP = {};
GROUPS.forEach(function (g) {
  GROUP[g[0]] = { id: g[0], e: g[1], en: g[2], ar: g[3], items: g[4].map(function (i) { return i[0]; }) };
  g[4].forEach(function (i) { CATS_OUT.push([i[0], i[1], i[2], i[3], g[0]]); });
});
var CATS_IN = [
  ['salary', '💼', "Salary", "راتب"],
  ['project', '🏗️', "Project payment", "دفعة مشروع"],
  ['freelance', '💻', "Freelance work", "عمل حر"],
  ['allowance', '💵', "Allowance", "مصروف"],
  ['gift_in', '🎉', "Gift", "هدية"],
  ['refund', '↩️', "Refund", "استرجاع"],
  ['other_in', '➕', "Other", "أخرى"]
];
var CAT = {};
CATS_OUT.concat(CATS_IN, [['transfer', '↔️', 'Transfer', 'تحويل']]).forEach(function (c) { CAT[c[0]] = { id: c[0], e: c[1], en: c[2], ar: c[3], g: c[4] || '' }; });
function catGroup(id) { return (CAT[id] && CAT[id].g) || 'money'; }
function groupLabel(id) { var g = GROUP[id]; return g ? (state.lang === 'ar' ? g.ar : g.en) : id; }
var FAMILY = 'family';
// A new expense starts as "Family" for house bills and rent, and for shopping at the big supermarket chains.
var HOUSE_CATS = ['groceries', 'produce', 'meat', 'bakery', 'water', 'internet', 'electricity', 'water_bill', 'bills', 'home', 'maid', 'cleaning', 'furniture', 'repairs', 'gas_cyl', 'kitchen', 'fuel', 'car_care', 'tires', 'car_wash', 'car_ins', 'car_reg'];
var CHAIN_RE = /رشيد|كيو|عثيم|بند[ةه]|دانوب|كارفور|لولو|تميمي|نستو|هايبر|rashid|othaim|panda|danube|carrefour|lulu|tamimi|nesto|hyper|(^|\s)q(\s|$)/i;
var METHOD_IDS = ['cash', 'card', 'applepay', 'stcpay', 'transfer', 'other'];

// Validated categorical palette (fixed order; colour follows the person, never their rank).
var PALETTE = {
  light: ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2', '#ec4647'],
  dark: ['#338ced', '#e76624', '#00a888', '#d28e05', '#e24d8b', '#0aac23', '#9887ef', '#eb6263'],
  otherLight: '#8a93a6', otherDark: '#6b7489',
  familyLight: '#3f5579', familyDark: '#8aa0c6'
};
// Colours a person can pick for their profile.
var SWATCHES = ['#0a6cff', '#00a3ff', '#00b894', '#12a150', '#8fc31f', '#f2a600', '#ff8a00', '#f4511e', '#e53935', '#ec407a', '#ab47bc', '#6a4ce2', '#3949ab', '#455a64', '#8d6e63', '#1f2937'];

/* =========================================================
   State
   ========================================================= */
var store = (function () {
  var mem = {};
  return {
    get: function (k) { try { var v = window.localStorage.getItem('sfm.' + k); return v === null ? (k in mem ? mem[k] : null) : v; } catch (e) { return k in mem ? mem[k] : null; } },
    set: function (k, v) { mem[k] = v; try { if (v === null) window.localStorage.removeItem('sfm.' + k); else window.localStorage.setItem('sfm.' + k, v); } catch (e) { /* private mode */ } }
  };
})();

var state = {
  lang: store.get('lang') || 'ar',
  egpPerSar: 13.5,
  pin: store.get('pin') || '',
  me: store.get('me') || '',
  view: 'home',
  month: todayStr().slice(0, 7),
  members: [], expenses: [], budgets: {}, sheetUrl: '',
  loadedAt: 0, ready: false,
  filter: { member: '', cat: '', q: '' },
  theme: store.get('theme') || 'system', personId: ''
};
var dark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : { matches: false };
function isDark() { return state.theme === 'dark' || (state.theme !== 'light' && dark.matches); }
function applyTheme() { if (state.theme === 'system') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', state.theme); }
function setTheme(v) { state.theme = v; store.set('theme', v); applyTheme(); render(); }

/* =========================================================
   Helpers
   ========================================================= */
function t(key, vars) {
  var s = (T[state.lang] && T[state.lang][key]) || T.en[key] || key;
  if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
  return s;
}
function locale() { return state.lang === 'ar' ? 'ar-SA-u-nu-latn-ca-gregory' : 'en-GB'; }
function el(tag, props) {
  var node = document.createElement(tag);
  if (props) Object.keys(props).forEach(function (k) {
    var v = props[k];
    if (v === null || v === undefined || v === false) return;
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else if (k.slice(0, 2) === 'on') node.addEventListener(k.slice(2), v);
    else if (k === 'style') node.setAttribute('style', v);
    else node.setAttribute(k, v === true ? '' : v);
  });
  for (var i = 2; i < arguments.length; i++) append(node, arguments[i]);
  return node;
}
function append(node, kid) {
  if (kid === null || kid === undefined || kid === false) return;
  if (Array.isArray(kid)) { kid.forEach(function (k) { append(node, k); }); return; }
  node.appendChild(typeof kid === 'string' || typeof kid === 'number' ? document.createTextNode(String(kid)) : kid);
}
var SVGNS = 'http://www.w3.org/2000/svg';
function svg(tag, attrs) {
  var n = document.createElementNS(SVGNS, tag);
  Object.keys(attrs || {}).forEach(function (k) {
    if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), attrs[k]); else n.setAttribute(k, attrs[k]);
  });
  for (var i = 2; i < arguments.length; i++) if (arguments[i]) n.appendChild(arguments[i]);
  return n;
}

function normDigits(s) {
  return String(s || '').replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 1632); })
    .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 1776); })
    .replace(/[٫,]/g, function (c) { return c === '٫' ? '.' : ''; }).replace(/[^\d.]/g, '');
}
function fmtNum(n, decimals) {
  return new Intl.NumberFormat(locale(), { minimumFractionDigits: decimals || 0, maximumFractionDigits: decimals === undefined ? 2 : decimals }).format(n);
}
function money(n, opts) {
  var v = fmtNum(Math.round(n * 100) / 100, opts && opts.whole ? 0 : undefined);
  if (opts && opts.whole) v = fmtNum(Math.round(n), 0);
  var c = curLabel(opts && opts.cur);
  return state.lang === 'ar' ? v + ' ' + c : c + ' ' + v;
}
function curLabel(code) { return code === 'EGP' ? t('curEGP') : t('cur'); }
function moneyEl(n, cls, opts) { return el('span', { class: 'num ' + (cls || ''), dir: 'auto', text: money(n, opts) }); }

function todayStr() {
  try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Riyadh', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); }
  catch (e) { return new Date().toISOString().slice(0, 10); }
}
function dateOffset(str, days) { var d = new Date(str + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + days); return d.toISOString().slice(0, 10); }
function monthName(ym, withYear) {
  var d = new Date(ym + '-01T00:00:00Z');
  var o = { month: 'long', timeZone: 'UTC' }; if (withYear) o.year = 'numeric';
  return new Intl.DateTimeFormat(locale(), o).format(d);
}
function shiftMonth(ym, n) { var d = new Date(ym + '-01T00:00:00Z'); d.setUTCMonth(d.getUTCMonth() + n); return d.toISOString().slice(0, 7); }
function daysIn(ym) { var d = new Date(ym + '-01T00:00:00Z'); d.setUTCMonth(d.getUTCMonth() + 1); d.setUTCDate(0); return d.getUTCDate(); }
function dayLabel(ds) { return new Intl.DateTimeFormat(locale(), { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(ds + 'T00:00:00Z')); }

function memberById(id) { for (var i = 0; i < state.members.length; i++) if (state.members[i].id === id) return state.members[i]; return null; }
function memberColor(id) {
  if (id === FAMILY) return isDark() ? PALETTE.familyDark : PALETTE.familyLight;
  var mm = memberById(id); if (mm && mm.color) return mm.color;
  var idx = -1; state.members.forEach(function (m, i) { if (m.id === id) idx = i; });
  var pal = isDark() ? PALETTE.dark : PALETTE.light;
  if (idx < 0 || idx >= pal.length) return isDark() ? PALETTE.otherDark : PALETTE.otherLight;
  return pal[idx];
}
function memberName(id) { if (id === FAMILY) return t('familyShort'); var m = memberById(id); return '\u2068' + (m ? m.name : '?') + '\u2069'; }
// Who an expense was for: the family, another member, or (by default) the person who paid.
function forOf(e) { return e.forId || e.memberId; }
function initial(name) { var s = String(name || '?').replace(/[\u2066-\u2069]/g, '').trim(); return Array.from(s)[0] ? Array.from(s)[0].toUpperCase() : '?'; }
function avatar(id, size) {
  var fam = id === FAMILY;
  var m = fam ? null : memberById(id);
  var photo = m && m.photo;
  var cls = 'avatar' + (size === true || size === 'sm' ? ' sm' : size === 'xl' ? ' xl' : '') + (fam ? ' fam' : '');
  var style = 'background-color:' + memberColor(id) + (photo ? ';background-image:url("' + photo + '")' : '');
  return el('span', { class: cls, style: style, 'aria-hidden': 'true', text: fam ? '🏠' : photo ? '' : initial(memberName(id)) });
}
function catLabel(id) { var c = CAT[id]; return c ? (state.lang === 'ar' ? c.ar : c.en) : id; }
function catEmoji(id) { var c = CAT[id]; return c ? c.e : '•'; }
function activeMembers() { return state.members.filter(function (m) { return m.active; }); }

function inMonth(e, ym) { return e.date.slice(0, 7) === ym; }
// All totals are in riyals: e.sar is the entry converted at the rate it was saved with.
function sum(list) { return list.reduce(function (s, e) { return s + e.sar; }, 0); }
function outs(ym) { return state.expenses.filter(function (e) { return e.type === 'out' && inMonth(e, ym); }); }
function ofType(type, ym) { return state.expenses.filter(function (e) { return e.type === type && inMonth(e, ym); }); }
function touches(e, id) { return e.memberId === id || e.forId === id || e.toId === id; }

/* =========================================================
   Backend
   ========================================================= */
function errText(err) {
  var code = String((err && err.message) || err || 'NETWORK');
  var key = 'err_' + code;
  return (T[state.lang][key] || T.en[key]) ? t(key) : t('err_other', { e: code });
}

var toastTimer = null;
function toast(msg, bad) {
  var n = document.getElementById('toast');
  n.textContent = msg; n.className = 'toast' + (bad ? ' bad' : ''); n.style.display = 'block';
  clearTimeout(toastTimer); toastTimer = setTimeout(function () { n.style.display = 'none'; }, bad ? 4200 : 1900);
}

function applyMoneyData(d) {
  state.members = d.members || [];
  state.expenses = (d.expenses || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : (a.createdAt < b.createdAt ? 1 : -1); });
  state.expenses.forEach(function (e) { if (typeof e.sar !== 'number') e.sar = e.amount; if (!e.currency) e.currency = 'SAR'; e.forId = e.forId || ''; e.toId = e.toId || ''; });
  state.budgets = d.budgets || {};
  if (d.egpPerSar > 0) state.egpPerSar = d.egpPerSar;
  state.sheetUrl = d.sheetUrl || '';
  state.loadedAt = Date.now();
  if (state.me && !memberById(state.me)) { state.me = ''; store.set('me', null); }
}


/* =========================================================
   Boot & gate screens
   ========================================================= */
function setDir() {
  applyTheme();
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t('hub');
}
function langSwitch() {
  return el('button', { class: 'chip plain lang-switch', type: 'button', onclick: function () { setLang(state.lang === 'ar' ? 'en' : 'ar'); }, text: state.lang === 'ar' ? 'English' : 'العربية' });
}
function setLang(l) { state.lang = l; store.set('lang', l); setDir(); if (state.ready) { render(); } else { boot(); } }

function showLoading() {
  var app = document.getElementById('app');
  app.replaceChildren(el('div', { class: 'loading' }, el('div', null, el('div', { class: 'spinner' }), el('div', { text: t('loading') }))));
}
function showLoadError(err) {
  document.getElementById('tabbar').hidden = true;
  document.getElementById('app').replaceChildren(el('div', { class: 'gate' }, el('div', { class: 'card glass', style: 'text-align:center' },
    el('p', { class: 'lead', text: errText(err) }), el('button', { class: 'btn', type: 'button', onclick: boot, text: t('retry') }),
    window.HUB_CONFIG && window.HUB_CONFIG.api ? null : el('button', { class: 'btn secondary', type: 'button', style: 'margin-top:10px', text: t('connectChange'), onclick: function () { store.set('api', null); HUB.api = ''; showConnect(); } }))));
}


function showSetup() {
  state.gate = true;
  var names = T[state.lang].defaultNames.slice();
  var egpName = names[DEFAULT_EGP_INDEX];
  var listBox = el('div');
  var errBox = el('div', { class: 'err', role: 'alert' });
  var pinIn = el('input', { class: 'input pin-input', inputmode: 'numeric', autocomplete: 'off', maxlength: '8', id: 'setup-pin', 'aria-describedby': 'pin-hint' });
  function drawNames() {
    listBox.replaceChildren(...names.map(function (n, i) {
      var inp = el('input', { class: 'input', value: n, placeholder: t('name'), maxlength: '30', 'aria-label': t('name') + ' ' + (i + 1), oninput: function (ev) { names[i] = ev.target.value; } });
      return el('div', { class: 'name-row' }, inp,
        el('button', { class: 'icon-btn', type: 'button', 'aria-label': t('del'), onclick: function () { names.splice(i, 1); drawNames(); } }, icon('x')));
    }));
  }
  drawNames();
  var btn = el('button', { class: 'btn', type: 'button', text: t('create'), onclick: function () {
    var clean = names.map(function (s) { return s.trim(); }).filter(Boolean);
    var pin = normDigits(pinIn.value);
    if (!clean.length) { errBox.textContent = t('err_INVALID_MEMBERS'); return; }
    if (pin && !/^\d{4,8}$/.test(pin)) { errBox.textContent = t('err_INVALID_PIN'); return; }
    btn.disabled = true;
    var members = clean.map(function (n) { return { name: n, currency: n === egpName ? 'EGP' : 'SAR' }; });
    call('setup', { members: members, pin: pin }).then(function () {
      state.pin = pin; store.set('pin', pin || null); boot();
    }, function (err) { btn.disabled = false; errBox.textContent = errText(err); });
  } });
  document.getElementById('app').replaceChildren(langSwitch(), el('div', { class: 'gate' }, el('div', { class: 'card glass' },
    el('h1', { text: t('setupTitle') }), el('p', { class: 'lead', text: t('setupLead') }),
    listBox,
    el('button', { class: 'btn secondary small', type: 'button', text: '+ ' + t('addPerson'), onclick: function () { names.push(''); drawNames(); listBox.lastChild.querySelector('input').focus(); } }),
    el('div', { class: 'field' }, el('label', { for: 'setup-pin', text: t('setupPin') }), pinIn, el('div', { class: 'hint', id: 'pin-hint', text: t('setupPinHint') })),
    errBox, btn)));
}

function showPin(code) {
  state.gate = true;
  var errBox = el('div', { class: 'err', role: 'alert', text: code ? errText(new Error(code)) : '' });
  var inp = el('input', { class: 'input pin-input', inputmode: 'numeric', autocomplete: 'one-time-code', maxlength: '8', id: 'pin-in', 'aria-label': t('pinTitle'),
    onkeydown: function (e) { if (e.key === 'Enter') go(); } });
  var btn = el('button', { class: 'btn', type: 'button', text: t('unlock'), onclick: go });
  function go() {
    var pin = normDigits(inp.value);
    if (!pin) { errBox.textContent = t('err_PIN_WRONG'); return; }
    btn.disabled = true; state.pin = pin;
    call('load').then(function (d) {
      store.set('pin', pin); applyData(d); state.ready = true; saveSnap(); afterBoot();
      if (!state.me && store.get('meSkipped') !== '1') showWho(); else render();
    }, function (err) { btn.disabled = false; state.pin = ''; errBox.textContent = errText(err); inp.select(); });
  }
  document.getElementById('app').replaceChildren(langSwitch(), el('div', { class: 'gate' }, el('div', { class: 'card glass' },
    el('h1', { text: t('pinTitle') }), el('p', { class: 'lead', text: t('pinLead') }), inp, errBox, btn)));
  setTimeout(function () { inp.focus(); }, 50);
}

function showWho() {
  state.gate = true;
  document.getElementById('tabbar').hidden = true;
  document.getElementById('app').replaceChildren(langSwitch(), el('div', { class: 'gate' }, el('div', { class: 'card glass' },
    el('h1', { text: t('whoTitle') }), el('p', { class: 'lead', text: t('whoLead') }),
    el('div', { class: 'who-grid' }, activeMembers().map(function (m) {
      return el('button', { class: 'who-btn', type: 'button', onclick: function () { setMe(m.id); render(); } }, avatar(m.id), el('span', { text: m.name }));
    })),
    el('button', { class: 'btn secondary', type: 'button', text: t('justLooking'), onclick: function () { store.set('meSkipped', '1'); render(); } }))));
}
function setMe(id) { state.me = id; store.set('me', id); onMeChanged(); }

/* =========================================================
   Main render
   ========================================================= */

function monthSwitch() {
  var cur = todayStr().slice(0, 7);
  return el('div', { class: 'month glass' },
    el('button', { class: 'icon-btn', type: 'button', 'aria-label': monthName(shiftMonth(state.month, -1), true), onclick: function () { state.month = shiftMonth(state.month, -1); render(); } }, el('span', { class: 'flip', style: 'display:grid' }, icon('left'))),
    el('span', { text: monthName(state.month, state.month.slice(0, 4) !== cur.slice(0, 4)), 'aria-live': 'polite' }),
    el('button', { class: 'icon-btn', type: 'button', disabled: state.month >= cur, 'aria-label': monthName(shiftMonth(state.month, 1), true), onclick: function () { state.month = shiftMonth(state.month, 1); render(); } }, el('span', { class: 'flip', style: 'display:grid' }, icon('right'))));
}

/* ---------- Home ---------- */
function viewHome() {
  var ym = state.month;
  var list = outs(ym);
  var total = sum(list);
  // Spending is shown by who it was for, so buying for the house never counts against the buyer.
  var byMember = {};
  list.forEach(function (e) { var k = forOf(e); byMember[k] = (byMember[k] || 0) + e.sar; });
  var people = state.members.filter(function (m) { return m.active || byMember[m.id]; });
  Object.keys(byMember).forEach(function (id) { if (id !== FAMILY && !memberById(id)) people.push({ id: id, name: '?', active: false }); });
  if (byMember[FAMILY]) people.unshift({ id: FAMILY, name: t('familyLong'), active: true });

  var hero = el('section', { class: 'hero', 'aria-label': t('spentIn', { m: monthName(ym) }) },
    ring(people, byMember, total, ym), heroFacts(ym, total),
    el('div', { class: 'list' }, people.map(function (m) {
      var amt = byMember[m.id] || 0;
      return el('button', { class: 'row-btn', type: 'button', 'data-member': m.id, onclick: function () { openPerson(m.id); } },
        avatar(m.id),
        el('div', { class: 'row-main' }, el('div', { class: 'row-title', text: m.name })),
        el('div', { class: 'row-end' }, moneyEl(amt, 'row-amt'), el('div', { class: 'row-share', text: total ? fmtNum(Math.round(amt / total * 100), 0) + '%' : '' })));
    })));

  var col1 = [hero];
  var payCard = paidForCard(list, ym);
  if (payCard) col1.push(payCard);
  var col2 = [];
  if (list.length) {
    col2.push(categoryCard(list, ym));
    col2.push(dayChart(list, ym));
    var places = topPlaces(list);
    if (places.length) col2.push(el('section', { class: 'card' }, el('h2', { text: t('topPlaces') }),
      el('div', { class: 'list' }, places.map(function (p) {
        return el('button', { class: 'row-btn', type: 'button', onclick: function () { state.filter = { member: '', cat: '', q: p.name }; go('money/activity'); } },
          el('span', { class: 'cat-tile', text: catEmoji(p.cat) }),
          el('div', { class: 'row-main' }, el('div', { class: 'row-title', text: p.name }), el('div', { class: 'row-sub', text: p.count === 1 ? t('entry') : t('entries', { n: fmtNum(p.count, 0) }) })),
          moneyEl(p.amount, 'row-amt'));
      }))));
  }
  var recent = state.expenses.filter(function (e) { return inMonth(e, ym); }).slice(0, 5);
  if (recent.length) col2.push(el('section', { class: 'card' },
    el('div', { class: 'card-head' }, el('h2', { text: t('recent') }), el('button', { class: 'link', type: 'button', text: t('seeAll'), onclick: function () { go('money/activity'); } })),
    el('div', { class: 'list' }, recent.map(entryRow))));

  var bday = birthdayBanner();
  if (bday) col1.unshift(bday);
  return el('div', null, header(t('money'), true),
    el('div', { class: 'grid' }, el('div', { class: 'col stack' }, col1), el('div', { class: 'col stack' }, col2)));
}

// Who carried the house: what each person paid for the family or for someone else, plus transfers.
function paidForCard(list, ym) {
  var paid = {}, sent = {}, got = {};
  list.forEach(function (e) { if (e.forId) paid[e.memberId] = (paid[e.memberId] || 0) + e.sar; });
  ofType('move', ym).forEach(function (e) {
    sent[e.memberId] = (sent[e.memberId] || 0) + e.sar;
    got[e.toId] = (got[e.toId] || 0) + e.sar;
  });
  var ids = state.members.map(function (m) { return m.id; }).filter(function (id) { return paid[id] || sent[id] || got[id]; });
  if (!ids.length) return null;
  ids.sort(function (a, b) { return (paid[b] || 0) - (paid[a] || 0); });
  var totalPaid = ids.reduce(function (s, id) { return s + (paid[id] || 0); }, 0);
  return el('section', { class: 'card' }, el('h2', { text: t('paidForFamily') }), el('p', { class: 'chart-cap', text: t('paidForHint') }),
    el('div', { class: 'list' }, ids.map(function (id) {
      var amt = paid[id] || 0;
      var moves = (sent[id] || got[id]) ? t('sentGot', { a: money(sent[id] || 0, { whole: true }), b: money(got[id] || 0, { whole: true }) }) : '';
      return el('button', { class: 'row-btn', type: 'button', onclick: function () { openPerson(id); } },
        avatar(id),
        el('div', { class: 'row-main' }, el('div', { class: 'row-title', text: memberName(id) }), moves ? el('div', { class: 'row-sub num', dir: 'auto', text: moves }) : null),
        el('div', { class: 'row-end' }, moneyEl(amt, 'row-amt'), el('div', { class: 'row-share', text: totalPaid && amt ? fmtNum(Math.round(amt / totalPaid * 100), 0) + '%' : '' })));
    })));
}
function expectedTotal() {
  return Object.keys(state.budgets).reduce(function (s, k) { return /^expect:/.test(k) ? s + state.budgets[k] : s; }, 0);
}

function heroFacts(ym, total) {
  var facts = el('div', { class: 'hero-facts' });
  var cur = todayStr();
  var prevYm = shiftMonth(ym, -1);
  var isCurrent = ym === cur.slice(0, 7);
  var prevList = outs(prevYm);
  var prevTotal;
  var thisTotal = total;
  if (isCurrent) {
    var day = Number(cur.slice(8, 10));
    var cutoff = prevYm + '-' + String(Math.min(day, daysIn(prevYm))).padStart(2, '0');
    prevTotal = sum(prevList.filter(function (e) { return e.date <= cutoff; }));
  } else prevTotal = sum(prevList);
  if (prevTotal > 0 || thisTotal > 0) {
    if (prevTotal > 0) {
      var diff = thisTotal - prevTotal;
      var key = Math.abs(diff) < 0.5 ? 'sameAs' : (diff < 0 ? (isCurrent ? 'lessThan' : 'lessThanFull') : (isCurrent ? 'moreThan' : 'moreThanFull'));
      facts.appendChild(el('div', { class: 'delta' }, deltaText(key, Math.abs(diff), monthName(prevYm))));
    }
  } else {
    facts.appendChild(el('div', { class: 'delta', text: t('emptyMonth', { m: monthName(ym) }) }));
  }
  var budget = state.budgets.total;
  if (budget) facts.appendChild(budgetLine(total, budget));
  var income = sum(ofType('in', ym));
  var expected = expectedTotal();
  if (expected > 0) {
    var left = expected - income;
    facts.appendChild(el('button', { class: 'in-pill', type: 'button', style: 'border:0', onclick: function () { go('money/budgets'); } }, t('moneyIn') + ' ',
      el('b', null, moneyEl(income, '', { whole: true })), ' ', el('span', { class: 'num', dir: 'auto', text: '/ ' + money(expected, { whole: true }) }),
      left > 0.5 ? el('div', { style: 'font-size:13px', text: t('stillExpected', { a: money(left, { whole: true }) }) }) : null));
  } else if (income > 0) facts.appendChild(el('div', { class: 'in-pill' }, t('moneyIn') + ' ', el('b', null, moneyEl(income))));
  return facts;
}
function deltaText(key, amount, m) {
  // Bold the amount without building HTML from strings.
  var tpl = t(key, { m: m });
  var parts = tpl.split('{a}');
  return [parts[0], parts.length > 1 ? el('b', null, moneyEl(amount, '', { whole: true })) : null, parts[1] || ''];
}
function budgetLine(spent, budget) {
  var over = spent > budget;
  var pct = Math.min(100, spent / budget * 100);
  return el('div', { class: 'budget-line' },
    el('div', { class: 'row' }, el('span', { text: over ? t('overBy', { a: money(spent - budget, { whole: true }), b: money(budget, { whole: true }) }) : t('leftOf', { a: money(budget - spent, { whole: true }), b: money(budget, { whole: true }) }) }),
      el('span', { class: 'num', text: fmtNum(Math.round(spent / budget * 100), 0) + '%' })),
    el('div', { class: 'bar' + (over ? ' over' : ''), role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(Math.round(pct)) }, el('i', { style: 'width:' + pct + '%' })));
}

function ring(people, byMember, total, ym) {
  var size = 224, r = 94, sw = 22, C = 2 * Math.PI * r;
  var wrap = el('div', { class: 'ring-wrap' });
  var root = svg('svg', { viewBox: '0 0 ' + size + ' ' + size, role: 'img', 'aria-label': t('spentIn', { m: monthName(ym) }) + ': ' + money(total) });
  var g = svg('g', { transform: 'rotate(-90 ' + size / 2 + ' ' + size / 2 + ')' });
  g.appendChild(svg('circle', { cx: size / 2, cy: size / 2, r: r, fill: 'none', stroke: 'currentColor', 'stroke-opacity': isDark() ? '.1' : '.08', 'stroke-width': sw }));
  var segs = people.filter(function (m) { return byMember[m.id] > 0; });
  var gap = segs.length > 1 ? 3 : 0;
  var offset = 0;
  var center = el('div', { class: 'ring-center' });
  function setCenter(label, amount, sub) {
    center.replaceChildren();
    append(center, [el('div', { class: 'ring-label', text: label }), el('div', { class: 'ring-total' }, moneyEl(amount, '', { whole: amount >= 1000 })), sub ? el('div', { class: 'ring-sub', text: sub }) : null]);
  }
  function reset() { wrap.classList.remove('focused'); setCenter(t('spentIn', { m: monthName(ym) }), total); Array.prototype.forEach.call(g.querySelectorAll('.ring-seg'), function (s) { s.classList.remove('on'); }); }
  segs.forEach(function (m) {
    var len = byMember[m.id] / total * C;
    var dash = Math.max(len - gap, 0.6);
    var seg = svg('circle', { class: 'ring-seg', cx: size / 2, cy: size / 2, r: r, fill: 'none', stroke: memberColor(m.id), 'stroke-width': sw,
      'stroke-dasharray': dash + ' ' + (C - dash), 'stroke-dashoffset': String(-offset), 'stroke-linecap': 'butt', tabindex: '0', role: 'button',
      'aria-label': m.name + ': ' + money(byMember[m.id]) });
    function focus() {
      wrap.classList.add('focused');
      Array.prototype.forEach.call(g.querySelectorAll('.ring-seg'), function (s) { s.classList.toggle('on', s === seg); });
      setCenter(m.name, byMember[m.id], fmtNum(Math.round(byMember[m.id] / total * 100), 0) + '%');
    }
    seg.addEventListener('pointerenter', focus); seg.addEventListener('focus', focus);
    seg.addEventListener('click', function (e) { e.stopPropagation(); if (seg.classList.contains('on')) { reset(); } else focus(); });
    seg.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') reset(); });
    seg.addEventListener('blur', reset);
    g.appendChild(seg);
    offset += len;
  });
  root.appendChild(g);
  wrap.appendChild(root); wrap.appendChild(center);
  reset();
  return wrap;
}

// Spending by group; tap a group to see its detailed items.
var openGroups = {};
function categoryCard(list, ym, title) {
  var byG = {}, byI = {};
  list.forEach(function (e) { var g = catGroup(e.category); byG[g] = (byG[g] || 0) + e.sar; byI[e.category] = (byI[e.category] || 0) + e.sar; });
  var total = sum(list) || 1;
  var gids = Object.keys(byG).sort(function (a, b) { return byG[b] - byG[a]; });
  var max = byG[gids[0]] || 1;
  var box = el('div', { class: 'list' });
  gids.forEach(function (gid) {
    var b = state.budgets['grp:' + gid];
    var over = b && byG[gid] > b;
    var width = b ? Math.min(100, byG[gid] / b * 100) : byG[gid] / max * 100;
    var items = Object.keys(byI).filter(function (id) { return catGroup(id) === gid; }).sort(function (a, b) { return byI[b] - byI[a]; });
    var isOpen = !!openGroups[gid];
    var row = el('button', { class: 'row-btn' + (isOpen ? ' open' : ''), type: 'button', 'aria-expanded': String(isOpen), onclick: function () { openGroups[gid] = !openGroups[gid]; render(); } },
      el('span', { class: 'cat-tile', text: GROUP[gid] ? GROUP[gid].e : '•' }),
      el('div', { class: 'row-main' }, el('div', { class: 'row-title', text: groupLabel(gid) }),
        el('div', { class: 'row-sub', text: b ? t('budgetOf', { a: money(byG[gid], { whole: true }), b: money(b, { whole: true }) }) : fmtNum(Math.round(byG[gid] / total * 100), 0) + '% · ' + items.slice(0, 3).map(catLabel).join(state.lang === 'ar' ? '، ' : ', ') })),
      el('div', { class: 'row-end', style: 'display:flex;align-items:center;gap:6px' }, moneyEl(byG[gid], 'row-amt'), chevron()),
      el('div', { class: 'row-bar' }, el('div', { class: 'bar' + (over ? ' over' : '') }, el('i', { style: 'width:' + width + '%;' + (b ? '' : 'opacity:.55') }))));
    box.appendChild(row);
    if (isOpen) box.appendChild(el('div', { class: 'sub-list list' }, items.map(function (id) {
      var ib = state.budgets['cat:' + id];
      return el('button', { class: 'row-btn', type: 'button', onclick: function () { state.filter = { member: state.view === 'person' ? state.personId : '', cat: id, q: '' }; go('money/activity'); } },
        el('span', { class: 'cat-tile sm', text: catEmoji(id) }),
        el('div', { class: 'row-main' }, el('div', { class: 'row-title', text: catLabel(id) }), ib ? el('div', { class: 'row-sub', text: t('budgetOf', { a: money(byI[id], { whole: true }), b: money(ib, { whole: true }) }) }) : null),
        moneyEl(byI[id], 'row-amt'));
    })));
  });
  return el('section', { class: 'card' }, el('h2', { text: title || t('byCategory') }), box);
}
function chevron() {
  return svg('svg', { class: 'chev flip', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2.2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' }, svg('path', { d: 'M9 6l6 6-6 6' }));
}

/* ---------- Birthdays ---------- */
function daysUntilBirthday(bd) {
  if (!bd) return -1;
  var today = todayStr(), y = Number(today.slice(0, 4));
  var next = y + bd.slice(4);
  if (next < today) next = (y + 1) + bd.slice(4);
  return Math.round((new Date(next + 'T00:00:00Z') - new Date(today + 'T00:00:00Z')) / 86400000);
}
function ageOn(bd, ds) { var a = Number(ds.slice(0, 4)) - Number(bd.slice(0, 4)); if (ds.slice(5) < bd.slice(5)) a--; return a; }
function birthdayBanner() {
  var soon = activeMembers().map(function (m) { return { m: m, d: daysUntilBirthday(m.birthday) }; })
    .filter(function (x) { return x.d >= 0 && x.d <= 14; }).sort(function (a, b) { return a.d - b.d; })[0];
  if (!soon) return null;
  var key = soon.d === 0 ? 'birthdayToday' : soon.d === 1 ? 'birthdayTomorrow' : 'birthdayIn';
  return el('button', { class: 'banner', type: 'button', style: 'width:100%;text-align:start;color:inherit', onclick: function () { openPerson(soon.m.id); } },
    el('span', { class: 'e', text: '🎂' }), avatar(soon.m.id), el('span', { text: t(key, { x: soon.m.name, n: fmtNum(soon.d, 0) }) }));
}

function topPlaces(list) {
  var map = {};
  list.forEach(function (e) {
    if (!e.place) return;
    var k = e.place.toLowerCase();
    if (!map[k]) map[k] = { name: e.place, amount: 0, count: 0, cats: {} };
    map[k].amount += e.sar; map[k].count++; map[k].cats[e.category] = (map[k].cats[e.category] || 0) + 1;
  });
  return Object.keys(map).map(function (k) {
    var p = map[k]; p.cat = Object.keys(p.cats).sort(function (a, b) { return p.cats[b] - p.cats[a]; })[0]; return p;
  }).sort(function (a, b) { return b.amount - a.amount; }).slice(0, 5);
}

function dayChart(list, ym) {
  var n = daysIn(ym), W = 330, H = 140, top = 8, bottom = 18;
  var byDay = new Array(n + 1).join('0').split('').map(Number);
  list.forEach(function (e) { byDay[Number(e.date.slice(8, 10)) - 1] += e.sar; });
  var max = Math.max.apply(null, byDay) || 1;
  var slot = W / n, bw = Math.max(slot - 2, 2);
  var rtl = state.lang === 'ar';
  var box = el('div', { class: 'chart' });
  var tip = el('div', { class: 'tip', role: 'status' });
  var root = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': t('dayByDay') });
  var plotH = H - top - bottom;
  [0.5, 1].forEach(function (f) { var y = top + plotH * (1 - f); root.appendChild(svg('line', { x1: 0, x2: W, y1: y, y2: y, stroke: 'currentColor', 'stroke-opacity': '.08', 'stroke-dasharray': '2 4' })); });
  root.appendChild(svg('line', { x1: 0, x2: W, y1: top + plotH, y2: top + plotH, stroke: 'currentColor', 'stroke-opacity': '.18' }));
  var tint = getComputedStyle(document.documentElement).getPropertyValue('--tint').trim() || '#0a6cff';
  var bars = [];
  byDay.forEach(function (v, i) {
    var x = (rtl ? (n - 1 - i) : i) * slot + (slot - bw) / 2;
    var h = v > 0 ? Math.max(plotH * v / max, 3) : 0;
    var y = top + plotH - h;
    var rr = Math.min(3, bw / 2, h);
    var d = h ? 'M' + x + ',' + (top + plotH) + 'V' + (y + rr) + 'Q' + x + ',' + y + ' ' + (x + rr) + ',' + y + 'H' + (x + bw - rr) + 'Q' + (x + bw) + ',' + y + ' ' + (x + bw) + ',' + (y + rr) + 'V' + (top + plotH) + 'Z' : '';
    var bar = d ? svg('path', { d: d, fill: tint }) : null;
    bars.push(bar);
    if (bar) root.appendChild(bar);
    var ds = ym + '-' + String(i + 1).padStart(2, '0');
    var hit = svg('rect', { class: 'bar-hit', x: x - (slot - bw) / 2, y: 0, width: slot, height: H, tabindex: v > 0 ? '0' : '-1',
      'aria-label': dayLabel(ds) + ': ' + money(v) });
    function show() {
      bars.forEach(function (b) { if (b) b.setAttribute('fill-opacity', b === bar ? '1' : '.35'); });
      tip.replaceChildren(el('span', { text: dayLabel(ds) }), el('b', { class: 'num', text: money(v) }));
      var pct = (x + bw / 2) / W * 100;
      tip.style.left = Math.min(Math.max(pct, 14), 86) + '%'; tip.style.display = 'block';
    }
    function hide() { bars.forEach(function (b) { if (b) b.removeAttribute('fill-opacity'); }); tip.style.display = 'none'; }
    hit.addEventListener('pointerenter', show); hit.addEventListener('focus', show); hit.addEventListener('click', show);
    hit.addEventListener('pointerleave', hide); hit.addEventListener('blur', hide);
    root.appendChild(hit);
  });
  [1, 8, 15, 22, n].forEach(function (d) {
    var i = d - 1;
    var x = (rtl ? (n - 1 - i) : i) * slot + slot / 2;
    root.appendChild(svg('text', { class: 'axis', x: x, y: H - 4, 'text-anchor': 'middle' }, document.createTextNode(fmtNum(d, 0))));
  });
  box.appendChild(root); box.appendChild(tip);
  var peakIdx = byDay.indexOf(max);
  return el('section', { class: 'card' }, el('h2', { text: t('dayByDay') }),
    el('p', { class: 'chart-cap' }, dayLabel(ym + '-' + String(peakIdx + 1).padStart(2, '0')) + ': ', el('b', null, moneyEl(max))), box);
}

function entryRow(e) {
  var title = e.place || catLabel(e.category);
  var sub;
  if (e.type === 'move') { title = e.place || t('transfer'); sub = [t('fromTo', { a: memberName(e.memberId), b: memberName(e.toId) })]; }
  else if (e.type === 'out' && e.forId) sub = [(e.forId === FAMILY ? '🏠 ' : '') + memberName(e.forId), t('paidByX', { x: memberName(e.memberId) }), catLabel(e.category)];
  else sub = [memberName(e.memberId), catLabel(e.category)];
  if (e.note) sub.push(e.note);
  return el('button', { class: 'row-btn', type: 'button', 'data-entry': e.id, onclick: function () { openEntry(e); } },
    el('span', { class: 'cat-tile', text: catEmoji(e.category) }),
    el('div', { class: 'row-main' }, el('div', { class: 'row-title' }, title, entryBadges(e)),
      el('div', { class: 'row-sub', text: sub.join(state.lang === 'ar' ? '، ' : ', ') })),
    el('div', { class: 'row-end' }, el('span', { class: 'num row-amt' + (e.type === 'in' ? ' in' : e.type === 'move' ? ' move' : ''), dir: 'auto', text: (e.type === 'in' ? '+' : e.type === 'move' ? '↔ ' : '') + money(e.amount, { cur: e.currency }) }),
      e.currency !== 'SAR' ? el('div', { class: 'row-share num', dir: 'auto', text: '≈ ' + money(e.sar) }) : null));
}
function memberCurrency(id) { var m = memberById(id); return (m && m.currency) || 'SAR'; }

/* ---------- Activity ---------- */
function viewActivity() {
  var ym = state.month, f = state.filter;
  var q = f.q.trim().toLowerCase();
  var qNum = normDigits(q);
  var list = state.expenses.filter(function (e) {
    if (!inMonth(e, ym)) return false;
    if (f.member && !touches(e, f.member)) return false;
    if (f.cat && (f.cat.slice(0, 2) === 'g:' ? (e.type !== 'out' || catGroup(e.category) !== f.cat.slice(2)) : e.category !== f.cat)) return false;
    if (q) {
      var hay = (e.place + ' ' + e.note + ' ' + catLabel(e.category) + ' ' + memberName(e.memberId) + ' ' + (e.forId ? memberName(e.forId) : '') + ' ' + (e.toId ? memberName(e.toId) : '')).toLowerCase();
      var amtHit = qNum && /^\d/.test(qNum) && String(e.amount).indexOf(qNum) === 0;
      if (hay.indexOf(q) < 0 && !amtHit) return false;
    }
    return true;
  });
  var outSum = sum(list.filter(function (e) { return e.type === 'out'; }));
  var inSum = sum(list.filter(function (e) { return e.type === 'in'; }));
  var moveSum = sum(list.filter(function (e) { return e.type === 'move'; }));

  var search = el('input', { type: 'search', value: f.q, placeholder: t('search'), 'aria-label': t('search'), id: 'q' });
  var timer;
  search.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(function () { state.filter.q = search.value; render(); var s = document.getElementById('q'); if (s) { s.focus(); s.setSelectionRange(s.value.length, s.value.length); } }, 220); });

  var chips = el('div', { class: 'chips', role: 'group', 'aria-label': t('who') },
    el('button', { class: 'chip plain', type: 'button', 'aria-pressed': String(!f.member), text: t('allPeople'), onclick: function () { state.filter.member = ''; render(); } }),
    [{ id: FAMILY, name: t('familyShort') }].concat(state.members).map(function (m) {
      return el('button', { class: 'chip', type: 'button', 'aria-pressed': String(f.member === m.id), onclick: function () { state.filter.member = f.member === m.id ? '' : m.id; render(); } }, avatar(m.id, true), el('span', { text: m.name }));
    }));
  var catSel = el('select', { class: 'select', 'aria-label': t('category'), onchange: function (ev) { state.filter.cat = ev.target.value; render(); } },
    el('option', { value: '', text: t('allCats') }),
    GROUPS.map(function (g) {
      return el('optgroup', { label: g[1] + ' ' + groupLabel(g[0]) },
        el('option', { value: 'g:' + g[0], selected: f.cat === 'g:' + g[0], text: t('allOf', { x: groupLabel(g[0]) }) }),
        g[4].map(function (c) { return el('option', { value: c[0], selected: f.cat === c[0], text: c[1] + ' ' + (state.lang === 'ar' ? c[3] : c[2]) }); }));
    }),
    el('optgroup', { label: t('moneyIn') }, CATS_IN.concat([['transfer', '↔️', 'Transfer', 'تحويل']]).map(function (c) { return el('option', { value: c[0], selected: f.cat === c[0], text: c[1] + ' ' + (state.lang === 'ar' ? c[3] : c[2]) }); })));

  var groups = [], cur = null;
  list.forEach(function (e) { if (!cur || cur.date !== e.date) { cur = { date: e.date, items: [] }; groups.push(cur); } cur.items.push(e); });

  var summaryBits = [list.length === 1 ? t('entry') : t('entries', { n: fmtNum(list.length, 0) }), t('spentTotal', { a: money(outSum) })];
  if (inSum) summaryBits.push(t('inTotal', { a: money(inSum) }));
  if (moveSum) summaryBits.push(t('movedTotal', { a: money(moveSum) }));

  var body = groups.length ? groups.map(function (g) {
    var dayOut = sum(g.items.filter(function (e) { return e.type === 'out'; }));
    return el('section', { class: 'card', style: 'padding:10px 12px' },
      el('div', { class: 'day-head' }, el('span', { text: dayLabel(g.date) }), dayOut ? moneyEl(dayOut) : null),
      el('div', { class: 'list' }, g.items.map(entryRow)));
  }) : el('div', { class: 'card empty' }, el('p', { text: (f.member || f.cat || f.q) ? t('noMatch') : t('emptyMonth', { m: monthName(ym) }) }),
    (f.member || f.cat || f.q) ? el('button', { class: 'btn secondary small', type: 'button', text: t('clear'), onclick: function () { state.filter = { member: '', cat: '', q: '' }; render(); } }) : null);

  return el('div', null, header(t('activity'), true), el('div', { class: 'stack' },
    el('div', { class: 'search' }, icon('search'), search), chips, el('div', { class: 'filters' }, catSel),
    el('div', { class: 'summary', id: 'summary', text: summaryBits.join(state.lang === 'ar' ? '، ' : ', ') }), body));
}

/* ---------- Budgets ---------- */
function viewBudgets() {
  var ym = state.month, list = outs(ym), total = sum(list);
  function budgetRow(key, lead, label, spent) {
    var b = state.budgets[key];
    var over = b && spent > b;
    return el('button', { class: 'row-btn', type: 'button', 'data-budget': key, onclick: function () { openBudget(key, label); } },
      lead,
      el('div', { class: 'row-main' }, el('div', { class: 'row-title', text: label }),
        el('div', { class: 'row-sub', style: over ? 'color:var(--bad)' : '', text: b ? t('budgetOf', { a: money(spent, { whole: true }), b: money(b, { whole: true }) }) : t('noBudget') })),
      el('span', { class: 'link', text: b ? t('edit') : t('setBudget') }),
      b ? el('div', { class: 'row-bar' }, el('div', { class: 'bar' + (over ? ' over' : '') }, el('i', { style: 'width:' + Math.min(100, spent / b * 100) + '%' }))) : null);
  }
  var famB = state.budgets.total;
  var family = el('section', { class: 'hero', style: 'padding-bottom:18px' },
    el('div', { class: 'card-head' }, el('h2', { text: t('familyBudget', { m: monthName(ym) }) }),
      el('button', { class: 'link', type: 'button', text: famB ? t('edit') : t('setBudget'), onclick: function () { openBudget('total', t('family')); } })),
    el('div', { class: 'ring-total', style: 'margin:4px 0 10px' }, moneyEl(total)),
    famB ? budgetLine(total, famB) : el('p', { class: 'muted', text: t('budgetHint') }));
  var byCat = {}; list.forEach(function (e) { byCat[e.category] = (byCat[e.category] || 0) + e.sar; });
  var byMem = {}; list.forEach(function (e) { var k = forOf(e); byMem[k] = (byMem[k] || 0) + e.sar; });
  var gotIn = {}; ofType('in', ym).forEach(function (e) { gotIn[e.memberId] = (gotIn[e.memberId] || 0) + e.sar; });
  function expectRow(m) {
    var key = 'expect:' + m.id, b = state.budgets[key], got = gotIn[m.id] || 0;
    var done = b && got >= b;
    return el('button', { class: 'row-btn', type: 'button', 'data-budget': key, onclick: function () { openBudget(key, m.name); } },
      avatar(m.id),
      el('div', { class: 'row-main' }, el('div', { class: 'row-title', text: m.name }),
        el('div', { class: 'row-sub', style: done ? 'color:var(--good)' : '', text: b ? t('receivedOf', { a: money(got, { whole: true }), b: money(b, { whole: true }) }) : (got ? t('receivedNoPlan', { a: money(got, { whole: true }) }) : t('noExpect')) })),
      el('span', { class: 'link', text: b ? t('edit') : t('setBudget') }),
      b ? el('div', { class: 'row-bar' }, el('div', { class: 'bar' }, el('i', { style: 'width:' + Math.min(100, got / b * 100) + '%;background:var(--good)' }))) : null);
  }
  var expectCard = el('section', { class: 'card' }, el('h2', { text: t('expectedIn') }), el('p', { class: 'chart-cap', text: t('expectHint') }),
    el('div', { class: 'list' }, activeMembers().map(expectRow)));
  return el('div', null, header(t('budgets'), true), el('div', { class: 'grid' },
    el('div', { class: 'col stack' }, family,
      el('section', { class: 'card' }, el('h2', { text: t('perPerson') }), el('div', { class: 'list' },
        activeMembers().map(function (m) { return budgetRow('member:' + m.id, avatar(m.id), m.name, byMem[m.id] || 0); }))),
      expectCard),
    el('div', { class: 'col stack' },
      el('section', { class: 'card' }, el('h2', { text: t('perGroup') }), el('div', { class: 'list' },
        GROUPS.map(function (g) {
          var gid = g[0], spent = 0;
          g[4].forEach(function (c) { spent += byCat[c[0]] || 0; });
          var isOpen = !!openGroups['b:' + gid];
          var row = budgetRow('grp:' + gid, el('span', { class: 'cat-tile', text: g[1] }), groupLabel(gid), spent);
          var tog = el('button', { class: 'icon-btn' + (isOpen ? ' open' : ''), type: 'button', 'aria-expanded': String(isOpen), 'aria-label': t('items') + ': ' + groupLabel(gid),
            onclick: function (ev) { ev.stopPropagation(); openGroups['b:' + gid] = !isOpen; render(); } }, chevron());
          var link = row.children[2], wrap = el('span', { style: 'display:flex;align-items:center;gap:2px' });
          row.insertBefore(wrap, link); wrap.append(link, tog);
          return [row, isOpen ? el('div', { class: 'sub-list list' }, g[4].map(function (c) {
            return budgetRow('cat:' + c[0], el('span', { class: 'cat-tile sm', text: c[1] }), state.lang === 'ar' ? c[3] : c[2], byCat[c[0]] || 0);
          })) : null];
        }))))));
}

/* ---------- Settings ---------- */
function viewSettingsBase() {
  var pinOn = !!state.pin;
  return el('div', null, header(t('me'), false), el('div', { class: 'grid' },
    el('div', { class: 'col stack' },
      state.me && memberById(state.me) ? el('section', { class: 'card' },
        el('button', { class: 'row-btn', type: 'button', style: 'padding:4px', onclick: function () { openProfile(memberById(state.me)); } }, avatar(state.me, 'xl'),
          el('div', { class: 'row-main' }, el('div', { class: 'row-title', style: 'font-size:22px', text: memberName(state.me) }), el('div', { class: 'row-sub', text: t('editProfile') })), chevron())) : null,
      el('section', { class: 'card' }, el('h2', { text: t('youAre') }),
        el('div', { class: 'who-row' }, activeMembers().map(function (m) {
          return el('button', { class: 'who-btn', type: 'button', 'aria-pressed': String(state.me === m.id), onclick: function () { setMe(m.id); render(); } }, avatar(m.id), el('span', { text: m.name }));
        }))),
      el('section', { class: 'card' }, el('h2', { text: t('appearance') }),
        el('div', { class: 'seg', role: 'group', 'aria-label': t('appearance') }, ['system', 'light', 'dark'].map(function (v) {
          return el('button', { type: 'button', 'aria-pressed': String(state.theme === v), text: t('theme' + v.charAt(0).toUpperCase() + v.slice(1)), onclick: function () { setTheme(v); } });
        }))),
      el('section', { class: 'card' }, el('h2', { text: t('language') }),
        el('div', { class: 'seg', role: 'group', 'aria-label': t('language') },
          el('button', { type: 'button', 'aria-pressed': String(state.lang === 'en'), text: 'English', onclick: function () { setLang('en'); } }),
          el('button', { type: 'button', 'aria-pressed': String(state.lang === 'ar'), text: 'العربية', onclick: function () { setLang('ar'); } }))),
      el('section', { class: 'card' },
        el('div', { class: 'card-head' }, el('h2', { text: t('members') }), el('button', { class: 'link', type: 'button', text: '+ ' + t('addPerson'), onclick: function () { openProfile(); } })),
        el('div', { class: 'list' }, state.members.map(function (m) {
          return el('button', { class: 'row-btn', type: 'button', onclick: function () { openProfile(m); } }, avatar(m.id),
            el('div', { class: 'row-main' }, el('div', { class: 'row-title', text: m.name }), el('div', { class: 'row-sub', text: m.active ? profileLine(m) : t('hidden') })),
            el('span', { class: 'link', text: t('edit') }));
        })))),
    el('div', { class: 'col stack' },
      el('section', { class: 'card' }, el('h2', { text: t('pin') }), el('p', { class: 'muted', style: 'margin:0 0 12px', text: pinOn ? t('pinOn') : t('pinOff') }),
        el('button', { class: 'btn secondary small', type: 'button', text: pinOn ? t('changePin') : t('setPin'), onclick: openPin })),
      el('section', { class: 'card' }, el('h2', { text: t('rateTitle') }),
        el('div', { class: 'settings-row' }, el('span', { class: 'num', dir: 'auto', text: t('rateLine', { r: fmtNum(state.egpPerSar) }) }),
          el('button', { class: 'btn secondary small', type: 'button', text: t('rateEdit'), onclick: openRate })),
        el('div', { class: 'hint', text: t('rateHint') })),
      el('section', { class: 'card' }, el('h2', { text: t('data') }),
        el('div', { class: 'settings-row' }, el('span', { text: t('csv') }), el('button', { class: 'btn secondary small', type: 'button', text: 'CSV', onclick: downloadCsv })),
        state.sheetUrl && /^https:\/\//.test(state.sheetUrl) ? el('div', { class: 'settings-row' }, el('div', null, el('div', { text: t('sheet') }), el('div', { class: 'hint', text: t('sheetHint') })),
          el('a', { class: 'btn secondary small', href: state.sheetUrl, target: '_blank', rel: 'noopener', text: 'Sheets' })) : null),
      el('section', { class: 'card' }, el('p', { class: 'muted', style: 'margin:0 0 8px', text: t('privacy') }), el('p', { class: 'muted', style: 'margin:0', text: t('homeScreen') })))));
}

function downloadCsv() {
  var head = ['date', 'person', 'for', 'to', 'type', 'amount', 'currency', 'amount_sar', 'category', 'place', 'note', 'paid_with', 'added_by'];
  function q(v) { var s = String(v == null ? '' : v).replace(/[\u2066-\u2069]/g, ''); if (/^[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; }
  var rows = state.expenses.slice().reverse().map(function (e) {
    return [e.date, memberName(e.memberId), e.type === 'out' ? memberName(forOf(e)) : '', e.toId ? memberName(e.toId) : '', e.type, e.amount, e.currency, e.sar, catLabel(e.category), e.place, e.note, (T[state.lang].methods[e.method] || e.method), e.addedBy ? memberName(e.addedBy) : ''].map(q).join(',');
  });
  var csv = '﻿' + head.join(',') + '\n' + rows.join('\n');
  var name = 'shafie-family-money-' + todayStr() + '.csv';
  try {
    var url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    var a = el('a', { href: url, download: name }); document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  } catch (err) {
    window.open('data:text/csv;charset=utf-8,' + encodeURIComponent(csv), '_blank');
  }
}

/* =========================================================
   Sheets (modals)
   ========================================================= */
var lastFocus = null;
function openSheet(title, body, labelId) {
  closeSheet();
  lastFocus = document.activeElement;
  var id = labelId || 'sheet-title';
  var sheet = el('div', { class: 'sheet', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': id },
    el('div', { class: 'grabber', 'aria-hidden': 'true' }),
    el('div', { class: 'sheet-head' }, el('h2', { id: id, text: title }),
      el('button', { class: 'icon-btn', type: 'button', 'aria-label': t('close'), onclick: closeSheet, style: 'background:var(--fill)' }, icon('x'))),
    body);
  var scrim = el('div', { class: 'scrim', onclick: function (e) { if (e.target === scrim) closeSheet(); } }, sheet);
  document.getElementById('sheet-root').replaceChildren(scrim);
  document.addEventListener('keydown', escClose);
  return sheet;
}
function escClose(e) { if (e.key === 'Escape') closeSheet(); }
function closeSheet() {
  var root = document.getElementById('sheet-root');
  if (!root.firstChild) return;
  root.replaceChildren();
  document.removeEventListener('keydown', escClose);
  if (lastFocus && lastFocus.focus && document.body.contains(lastFocus)) lastFocus.focus();
}

// Values the family used before, most frequent first. Entries by the same person, then with the same
// category (when one is picked), rank higher, so the right suggestions sit at the front.
function usage(pick, memberId, cat, catOf) {
  var score = {};
  state.expenses.forEach(function (x, i) {
    var v = pick(x); if (!v) return;
    var w = 1 + (memberId && x.memberId === memberId ? 1 : 0) + (cat && catOf && catOf(x) === cat ? 3 : 0) + Math.max(0, 1 - i / 200);
    score[v] = (score[v] || 0) + w;
  });
  return Object.keys(score).sort(function (a, b) { return score[b] - score[a]; });
}
function topFor(pick) { return usage(pick)[0] || ''; }
function placeSuggestions() {
  var c = {};
  state.expenses.forEach(function (e) { if (e.place) c[e.place] = (c[e.place] || 0) + 1; });
  return Object.keys(c).sort(function (a, b) { return c[b] - c[a]; }).slice(0, 40);
}

function openEntry(existing, preset) {
  var e = existing ? JSON.parse(JSON.stringify(existing)) : {
    type: 'out', amount: '', memberId: state.me || (activeMembers()[0] && activeMembers()[0].id) || '', category: '', place: '', note: '',
    method: '', date: todayStr(), forId: '', toId: '', photo: ''
  };
  var onSaved = preset && preset.onSaved;
  if (!existing && preset) Object.keys(preset).forEach(function (k) { if (k !== 'onSaved' && preset[k] !== undefined) e[k] = preset[k]; });
  e.photo = e.photo || '';
  var methodTouched = !!existing;
  function defaultMethod() { var m = memberById(e.memberId); return (m && m.method) || store.get('lastMethod') || 'card'; }
  if (!e.method) e.method = defaultMethod();
  e.forId = e.forId || ''; e.toId = e.toId || '';
  var forTouched = !!existing;
  if (!e.currency) e.currency = memberCurrency(e.memberId);
  var body = el('div');
  var curSpan = el('span', { class: 'cur' });
  var curField = el('div', { class: 'field', style: 'margin-top:4px' });
  function drawCur() {
    curSpan.textContent = curLabel(e.currency);
    var show = memberCurrency(e.memberId) !== 'SAR' || e.currency !== 'SAR';
    curField.style.display = show ? '' : 'none';
    curField.replaceChildren(
      el('div', { class: 'seg', role: 'group', 'aria-label': t('currency') }, ['SAR', 'EGP'].map(function (c) {
        return el('button', { type: 'button', 'aria-pressed': String(e.currency === c), text: curLabel(c), onclick: function () { e.currency = c; drawCur(); } });
      })),
      el('div', { class: 'hint', text: t('currencyHint') + ' ' + t('rateLine', { r: fmtNum(state.egpPerSar) }) }));
  }
  var errBox = el('div', { class: 'err', role: 'alert' });
  var amountIn = el('input', { id: 'amount', inputmode: 'decimal', autocomplete: 'off', placeholder: '0', value: e.amount ? String(e.amount) : '', 'aria-label': t('cur'),
    oninput: function () { var v = normDigits(amountIn.value); var parts = v.split('.'); if (parts.length > 2) v = parts[0] + '.' + parts.slice(1).join(''); if (v !== amountIn.value) amountIn.value = v; sizeAmount(); } });
  function sizeAmount() { amountIn.style.width = (Math.max(1, amountIn.value.length) + 0.6) + 'ch'; }
  sizeAmount();
  var placeIn = el('input', { class: 'input', id: 'place', value: e.place, maxlength: '80', placeholder: t('wherePh'), autocomplete: 'off' });
  var noteIn = el('input', { class: 'input', id: 'note', value: e.note, maxlength: '200', placeholder: t('notePh'), autocomplete: 'off' });
  var dateIn = el('input', { class: 'input', id: 'date', type: 'date', value: e.date, max: todayStr() });
  var placeChips = el('div', { class: 'chips', role: 'group', 'aria-label': t('quickPlaces') });
  var noteChips = el('div', { class: 'chips', role: 'group', 'aria-label': t('quickNotes') });
  var groupRow = el('div', { class: 'chips', role: 'group', 'aria-label': t('category') });
  var usedRow = el('div', { class: 'chips', role: 'group', 'aria-label': t('mostUsed') });
  var curGroup = e.category && CAT[e.category] && CAT[e.category].g ? CAT[e.category].g : '';

  var typeSeg = el('div', { class: 'seg', role: 'group' });
  var whoRow = el('div', { class: 'who-row', role: 'group', 'aria-label': t('who') });
  var whoLbl = el('div', { class: 'lbl' });
  var forRow = el('div', { class: 'who-row', role: 'group', 'aria-label': t('forWhom') });
  var forLbl = el('div', { class: 'lbl' });
  var forHint = el('div', { class: 'for-note' });
  var forField = el('div', { class: 'field' }, forLbl, forRow, forHint);
  var catField, placeField;
  var catGrid = el('div', { class: 'cat-grid', role: 'group', 'aria-label': t('category') });
  var methodRow = el('div', { class: 'chips', role: 'group', 'aria-label': t('paidWith') });

  function drawType() {
    typeSeg.replaceChildren(...['out', 'in', 'move'].map(function (ty) {
      return el('button', { type: 'button', 'aria-pressed': String(e.type === ty), text: ty === 'out' ? t('out') : ty === 'in' ? t('inn') : t('transfer'), onclick: function () {
        if (e.type !== ty) { e.type = ty; e.category = ''; drawType(); drawCats(); drawWho(); drawFor(); drawLayout(); }
      } });
    }));
  }
  function peopleWith(id) {
    var people = activeMembers();
    if (id && id !== FAMILY && !people.some(function (m) { return m.id === id; }) && memberById(id)) people = people.concat([memberById(id)]);
    return people;
  }
  function drawWho() {
    whoLbl.textContent = e.type === 'out' ? t('paidBy') : e.type === 'in' ? t('whoGot') : t('from');
    whoRow.replaceChildren(...peopleWith(e.memberId).map(function (m) {
      return el('button', { class: 'who-btn', type: 'button', 'aria-pressed': String(e.memberId === m.id), onclick: function () { e.memberId = m.id; e.currency = memberCurrency(m.id); if (e.forId === m.id) e.forId = ''; if (e.toId === m.id) e.toId = ''; if (!methodTouched) { e.method = defaultMethod(); drawMethods(); } drawWho(); drawFor(); drawCur(); drawQuick(); } }, avatar(m.id), el('span', { text: m.name }));
    }));
  }
  // "For" on spending (Family, the payer, or someone else); "To" on a transfer.
  function drawFor() {
    if (e.type === 'move') {
      forLbl.textContent = t('to'); forHint.textContent = t('transferHint');
      forRow.replaceChildren(...peopleWith(e.toId).filter(function (m) { return m.id !== e.memberId; }).map(function (m) {
        return el('button', { class: 'who-btn', type: 'button', 'aria-pressed': String(e.toId === m.id), onclick: function () { e.toId = m.id; drawFor(); } }, avatar(m.id), el('span', { text: m.name }));
      }));
      return;
    }
    forLbl.textContent = t('forWhom'); forHint.textContent = t('forHint');
    var cur = e.forId || e.memberId;
    var opts = [{ id: FAMILY, name: t('familyShort') }].concat(peopleWith(e.forId));
    forRow.replaceChildren(...opts.map(function (m) {
      return el('button', { class: 'who-btn', type: 'button', 'data-for': m.id, 'aria-pressed': String(cur === m.id), onclick: function () { forTouched = true; e.forId = m.id === e.memberId ? '' : m.id; drawFor(); } }, avatar(m.id), el('span', { text: m.name }));
    }));
  }
  function autoFor() {
    if (e.type !== 'out' || forTouched) return;
    e.forId = (HOUSE_CATS.indexOf(e.category) >= 0 || CHAIN_RE.test(placeIn.value.trim())) ? FAMILY : '';
    drawFor();
  }
  placeIn.addEventListener('input', autoFor);
  placeIn.addEventListener('change', autoFor);
  function drawLayout() {
    forField.style.display = e.type === 'in' ? 'none' : '';
    if (catField) catField.style.display = e.type === 'move' ? 'none' : '';
    if (placeField) placeField.style.display = e.type === 'move' ? 'none' : '';
    var h = document.getElementById('sheet-title');
    if (h && !existing) h.textContent = e.type === 'in' ? t('newIncome') : e.type === 'move' ? t('newTransfer') : t('newExpense');
    drawQuick();
  }
  function pickCat(id) {
    e.category = id;
    if (CAT[id] && CAT[id].g) curGroup = CAT[id].g;
    autoFor(); drawCats(); drawQuick();
  }
  function drawCats() {
    var inMode = e.type === 'in';
    var used = usage(function (x) { return x.type === e.type ? x.category : ''; }, e.memberId).slice(0, 8);
    usedRow.style.display = used.length && !inMode ? '' : 'none';
    usedRow.replaceChildren(...used.map(function (id) {
      return el('button', { class: 'chip', type: 'button', 'data-cat': id, 'aria-pressed': String(e.category === id), onclick: function () { pickCat(id); } },
        el('span', { class: 'e', text: catEmoji(id) }), el('span', { text: catLabel(id) }));
    }));
    groupRow.style.display = inMode ? 'none' : '';
    if (!inMode && !curGroup) curGroup = GROUPS[0][0];
    groupRow.replaceChildren(...GROUPS.map(function (g) {
      return el('button', { class: 'chip', type: 'button', 'data-group': g[0], 'aria-pressed': String(curGroup === g[0]), onclick: function () { curGroup = g[0]; drawCats(); } },
        el('span', { class: 'e', text: g[1] }), el('span', { text: groupLabel(g[0]) }));
    }));
    var cats = inMode ? CATS_IN : CATS_OUT.filter(function (c) { return c[4] === curGroup; });
    catGrid.replaceChildren(...cats.map(function (c) {
      return el('button', { class: 'cat-btn', type: 'button', 'data-cat': c[0], 'aria-pressed': String(e.category === c[0]), onclick: function () { pickCat(c[0]); } },
        el('span', { class: 'e', 'aria-hidden': 'true', text: c[1] }), el('span', { text: state.lang === 'ar' ? c[3] : c[2] }));
    }));
  }
  function drawMethods() {
    methodRow.replaceChildren(...METHOD_IDS.map(function (m) {
      return el('button', { class: 'chip plain', type: 'button', 'aria-pressed': String(e.method === m), text: T[state.lang].methods[m], onclick: function () { e.method = m; methodTouched = true; drawMethods(); } });
    }));
  }
  // Quick picks: places and notes the family already used, best matches first.
  function drawQuick() {
    var q = placeIn.value.trim().toLowerCase();
    var places = usage(function (x) { return x.type === e.type ? x.place : ''; }, e.memberId, e.category, function (x) { return x.category; })
      .filter(function (pl) { return !q || (pl.toLowerCase().indexOf(q) >= 0 && pl.toLowerCase() !== q); }).slice(0, 12);
    placeChips.style.display = places.length ? '' : 'none';
    placeChips.replaceChildren(...places.map(function (pl) {
      return el('button', { class: 'chip soft plain', type: 'button', onclick: function () {
        placeIn.value = pl;
        if (!e.category && e.type !== 'move') { var c = topFor(function (x) { return x.place === pl && x.type === e.type ? x.category : ''; }); if (c) { pickCat(c); return; } }
        autoFor(); drawQuick();
      } }, el('span', { text: pl }));
    }));
    var nq = noteIn.value.trim();
    var notes = usage(function (x) { return x.type === e.type ? x.note : ''; }, e.memberId, e.category, function (x) { return x.category; })
      .filter(function (n) { return n !== nq; }).slice(0, 10);
    noteChips.style.display = notes.length ? '' : 'none';
    noteChips.replaceChildren(...notes.map(function (n) {
      return el('button', { class: 'chip soft plain', type: 'button', onclick: function () { noteIn.value = n; noteIn.focus(); drawQuick(); } }, el('span', { text: n }));
    }));
  }
  placeIn.addEventListener('input', drawQuick);
  noteIn.addEventListener('input', drawQuick);
  drawType(); drawWho(); drawFor(); drawCats(); drawMethods(); drawCur(); drawQuick();

  var saveBtn = el('button', { class: 'btn', type: 'button', id: 'save', text: existing ? t('saveChanges') : t('save'), onclick: save });
  var delBtn = null, delArmed = false;
  if (existing) {
    delBtn = el('button', { class: 'btn danger', type: 'button', id: 'delete', style: 'margin-top:10px', text: t('del'), onclick: function () {
      if (!delArmed) { delArmed = true; delBtn.textContent = t('delConfirm'); return; }
      delBtn.disabled = true; saveBtn.disabled = true;
      call('deleteExpense', { id: existing.id }).then(function () {
        state.expenses = state.expenses.filter(function (x) { return x.id !== existing.id; });
        closeSheet(); render(); toast(t('deleted')); refresh(true);
      }, function (err) { delBtn.disabled = false; saveBtn.disabled = false; errBox.textContent = errText(err); if (String(err.message) === 'NOT_FOUND') refresh(true); });
    } });
  }

  function save() {
    var amount = Number(normDigits(amountIn.value));
    errBox.textContent = '';
    if (!(amount > 0)) { errBox.textContent = t('needAmount'); amountIn.focus(); return; }
    if (!e.memberId) { errBox.textContent = t('needWho'); return; }
    if (e.type === 'move') {
      if (!e.toId) { errBox.textContent = t('needTo'); forRow.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
      if (e.toId === e.memberId) { errBox.textContent = t('err_SAME_PERSON'); return; }
    } else if (!e.category) { errBox.textContent = t('needCat'); catGrid.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
    var payload = { id: existing ? existing.id : undefined, type: e.type, amount: amount, memberId: e.memberId, category: e.type === 'move' ? 'transfer' : e.category,
      forId: e.type === 'out' ? e.forId : '', toId: e.type === 'move' ? e.toId : '',
      place: placeIn.value.trim(), note: noteIn.value.trim(), method: e.method, date: dateIn.value || todayStr(), addedBy: state.me || '', currency: e.currency, photo: e.photo || '' };
    saveBtn.disabled = true;
    call(existing ? 'updateExpense' : 'addExpense', payload).then(function (saved) {
      store.set('lastMethod', e.method);
      state.expenses = state.expenses.filter(function (x) { return x.id !== saved.id; });
      state.expenses.unshift(saved);
      state.expenses.sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : (a.createdAt < b.createdAt ? 1 : -1); });
      if (saved.date.slice(0, 7) !== state.month) state.month = saved.date.slice(0, 7);
      closeSheet(); render(); toast(t('saved')); kickFlush(); if (onSaved) onSaved(saved); refresh(true);
    }, function (err) { saveBtn.disabled = false; errBox.textContent = errText(err); });
  }

  body.append(
    typeSeg,
    el('div', { class: 'amount' }, curSpan, amountIn),
    curField,
    el('div', { class: 'field' }, whoLbl, whoRow),
    forField,
    (catField = el('div', { class: 'field' }, el('div', { class: 'lbl', text: t('category') }), usedRow, groupRow, catGrid)),
    (placeField = el('div', { class: 'field' }, el('label', { for: 'place', text: t('where') }), placeIn, placeChips)),
    el('div', { class: 'field' }, el('label', { for: 'note', text: t('note') }), noteIn, noteChips),
    el('div', { class: 'field' }, el('label', { for: 'date', text: t('when') }), dateIn),
    el('div', { class: 'field' }, el('div', { class: 'lbl', text: t('paidWith') }), methodRow),
    receiptField(e), errBox, saveBtn, existing ? el('div', { class: 'sheet-extra' }, discussBtn('exp:' + existing.id)) : null, delBtn);
  openSheet(existing ? t('editEntry') : (e.type === 'in' ? t('newIncome') : t('newExpense')), body);
  drawLayout();
  if (!existing) setTimeout(function () { amountIn.focus(); }, 80);
}

function openBudget(key, label) {
  var cur = state.budgets[key] || '';
  var errBox = el('div', { class: 'err', role: 'alert' });
  var inp = el('input', { class: 'input', id: 'budget-amount', inputmode: 'decimal', value: cur ? String(cur) : '', placeholder: '0',
    oninput: function () { var v = normDigits(inp.value); if (v !== inp.value) inp.value = v; } });
  function save(amount) {
    btn.disabled = true;
    call('saveBudget', { key: key, amount: amount }).then(function (r) {
      if (r.amount > 0) state.budgets[key] = r.amount; else delete state.budgets[key];
      closeSheet(); render(); toast(t('saved'));
    }, function (err) { btn.disabled = false; errBox.textContent = errText(err); });
  }
  var btn = el('button', { class: 'btn', type: 'button', text: t('save'), onclick: function () {
    var v = Number(normDigits(inp.value));
    if (!(v > 0)) { errBox.textContent = t('needAmount'); return; }
    save(v);
  } });
  var isExpect = /^expect:/.test(key);
  openSheet(key === 'total' ? t('familyBudget', { m: monthName(state.month) }) : isExpect ? t('expectFrom', { x: label }) : t('budgetFor', { x: label }), el('div', null,
    el('div', { class: 'field' }, el('label', { for: 'budget-amount', text: t('monthlyAmount') }), inp, el('div', { class: 'hint', text: isExpect ? t('expectHint') : t('budgetHint') })),
    errBox, btn, cur ? el('button', { class: 'btn danger', type: 'button', style: 'margin-top:10px', text: t('removeBudget'), onclick: function () { save(0); } }) : null));
  setTimeout(function () { inp.focus(); }, 80);
}

/* ---------- Person page ---------- */
function openPerson(id) {
  if (id === FAMILY) { state.filter = { member: FAMILY, cat: '', q: '' }; go('money/activity'); return; }
  go('person/' + encodeURIComponent(id));
}
function profileLine(m) {
  var bits = [];
  if (m.birthday) bits.push('🎂 ' + new Intl.DateTimeFormat(locale(), { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(m.birthday + 'T00:00:00Z')));
  if (m.method) bits.push(T[state.lang].methods[m.method]);
  if (m.currency && m.currency !== 'SAR') bits.push(curLabel(m.currency));
  return bits.join(' · ');
}
function viewPerson() {
  var m = memberById(state.personId);
  if (!m) { state.view = 'home'; return viewHome(); }
  var ym = state.month, id = m.id;
  var mine = outs(ym).filter(function (e) { return forOf(e) === id; });
  var spent = sum(mine);
  var paidFam = sum(outs(ym).filter(function (e) { return e.memberId === id && e.forId; }));
  var gotIn = sum(ofType('in', ym).filter(function (e) { return e.memberId === id; }));
  var budget = state.budgets['member:' + id], expect = state.budgets['expect:' + id];
  var d = daysUntilBirthday(m.birthday);
  function tile(k, v, sub, extra) { return el('div', { class: 'tile' }, el('div', { class: 'k', text: k }), el('div', { class: 'v' }, moneyEl(v, '', { whole: v >= 1000 })), sub ? el('div', { class: 's', text: sub }) : null, extra || null); }
  var head = el('section', { class: 'hero' },
    el('div', { class: 'person-head' }, avatar(id, 'xl'), el('h1', { text: m.name }),
      m.birthday ? el('p', { class: 'muted', text: '🎂 ' + new Intl.DateTimeFormat(locale(), { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(m.birthday + 'T00:00:00Z')) +
        (d >= 0 && d <= 30 ? ' · ' + t(d === 0 ? 'birthdayToday' : d === 1 ? 'birthdayTomorrow' : 'birthdayIn', { x: m.name, n: fmtNum(d, 0) }) : '') +
        (d >= 0 ? ' · ' + t('ageTurns', { n: fmtNum(ageOn(m.birthday, dateOffset(todayStr(), d)), 0) }) : '') }) : null,
      el('div', { style: 'display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;justify-content:center' },
        el('button', { class: 'btn secondary small', type: 'button', text: t('editProfile'), onclick: function () { openProfile(m); } }),
        el('button', { class: 'btn secondary small', type: 'button', text: t('seeEntries'), onclick: function () { state.filter = { member: id, cat: '', q: '' }; go('money/activity'); } }))),
    el('div', { class: 'tiles', style: 'margin-top:14px' },
      tile(t('spentOnThem', { x: m.name }), spent, budget ? t('ofBudget', { b: money(budget, { whole: true }) }) : t('noBudgetSet'),
        budget ? el('div', { class: 'bar' + (spent > budget ? ' over' : ''), style: 'margin-top:8px' }, el('i', { style: 'width:' + Math.min(100, spent / budget * 100) + '%' })) : null),
      tile(t('paidForHouse'), paidFam, ''),
      tile(t('moneyInThem'), gotIn, expect ? t('expectedOf', { b: money(expect, { whole: true }) }) : '',
        expect ? el('div', { class: 'bar good', style: 'margin-top:8px' }, el('i', { style: 'width:' + Math.min(100, gotIn / expect * 100) + '%' })) : null),
      tile(t('paidTotal'), sum(outs(ym).filter(function (e) { return e.memberId === id; })), t('paidTotalHint'))));
  var recent = state.expenses.filter(function (e) { return inMonth(e, ym) && touches(e, id); }).slice(0, 8);
  var col2 = [];
  if (mine.length) col2.push(categoryCard(mine, ym, t('topCats')));
  if (recent.length) col2.push(el('section', { class: 'card' },
    el('div', { class: 'card-head' }, el('h2', { text: t('recent') }), el('button', { class: 'link', type: 'button', text: t('seeAll'), onclick: function () { state.filter = { member: id, cat: '', q: '' }; go('money/activity'); } })),
    el('div', { class: 'list' }, recent.map(entryRow))));
  if (!col2.length) col2.push(el('div', { class: 'card empty' }, el('p', { text: t('emptyMonth', { m: monthName(ym) }) })));
  return el('div', null, header(t('profile'), true), el('div', { class: 'grid' }, el('div', { class: 'col stack' }, head), el('div', { class: 'col stack' }, col2)));
}

/* ---------- Profile editor ---------- */
// Shrinks a picked photo to a 192px square JPEG so it stays small in the sheet.
function photoToDataUrl(file) {
  return new Promise(function (resolve, reject) {
    var reader = new FileReader();
    reader.onerror = function () { reject(new Error('INVALID_PHOTO')); };
    reader.onload = function () {
      var img = new Image();
      img.onerror = function () { reject(new Error('INVALID_PHOTO')); };
      img.onload = function () {
        var size = 192, c = document.createElement('canvas'); c.width = c.height = size;
        var side = Math.min(img.naturalWidth, img.naturalHeight);
        var ctx = c.getContext('2d');
        ctx.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, size, size);
        var q = 0.82, url = c.toDataURL('image/jpeg', q);
        while (url.length > 40000 && q > 0.4) { q -= 0.1; url = c.toDataURL('image/jpeg', q); }
        if (url.length > 44000) reject(new Error('INVALID_PHOTO')); else resolve(url);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
function openProfile(m) {
  var errBox = el('div', { class: 'err', role: 'alert' });
  var d = m ? JSON.parse(JSON.stringify(m)) : { name: '', active: true, currency: 'SAR', color: '', photo: '', method: '', birthday: '' };
  var photoChanged = false;
  var budget0 = m ? state.budgets['member:' + m.id] || '' : '', expect0 = m ? state.budgets['expect:' + m.id] || '' : '';
  var nameIn = el('input', { class: 'input', id: 'member-name', maxlength: '30', value: d.name, oninput: function () { d.name = nameIn.value; drawPhoto(); } });
  var bdayIn = el('input', { class: 'input', id: 'member-bday', type: 'date', value: d.birthday || '', max: todayStr() });
  var budgetIn = el('input', { class: 'input', id: 'member-budget', inputmode: 'decimal', placeholder: t('optional'), value: budget0 ? String(budget0) : '', oninput: function () { var v = normDigits(budgetIn.value); if (v !== budgetIn.value) budgetIn.value = v; } });
  var expectIn = el('input', { class: 'input', id: 'member-expect', inputmode: 'decimal', placeholder: t('optional'), value: expect0 ? String(expect0) : '', oninput: function () { var v = normDigits(expectIn.value); if (v !== expectIn.value) expectIn.value = v; } });
  var fileIn = el('input', { type: 'file', accept: 'image/*', style: 'display:none', onchange: function () {
    var f = fileIn.files && fileIn.files[0]; if (!f) return;
    photoToDataUrl(f).then(function (url) { d.photo = url; photoChanged = true; drawPhoto(); }, function (err) { errBox.textContent = errText(err); });
  } });
  var photoBox = el('div', { class: 'photo-row' });
  function previewAvatar() {
    var style = 'background-color:' + (d.color || (m ? memberColor(m.id) : SWATCHES[0])) + (d.photo ? ';background-image:url("' + d.photo + '")' : '');
    return el('span', { class: 'avatar xl', style: style, 'aria-hidden': 'true', text: d.photo ? '' : initial(d.name || '?') });
  }
  function drawPhoto() {
    photoBox.replaceChildren(previewAvatar(), el('div', { class: 'btns' },
      el('button', { class: 'btn secondary small', type: 'button', text: d.photo ? t('changePhoto') : t('addPhoto'), onclick: function () { fileIn.click(); } }),
      d.photo ? el('button', { class: 'btn danger small', type: 'button', text: t('removePhoto'), onclick: function () { d.photo = ''; photoChanged = true; drawPhoto(); } }) : null));
  }
  var swatchBox = el('div', { class: 'swatches', role: 'group', 'aria-label': t('color') });
  function drawSwatches() {
    var cur = d.color || (m ? memberColor(m.id) : '');
    swatchBox.replaceChildren(...SWATCHES.map(function (c) {
      return el('button', { class: 'swatch', type: 'button', style: 'background:' + c, 'aria-label': c, 'aria-pressed': String(cur.toLowerCase() === c), onclick: function () { d.color = c; drawSwatches(); drawPhoto(); } });
    }), el('label', { class: 'swatch custom', 'aria-label': t('color') }, el('input', { type: 'color', value: /^#[0-9a-f]{6}$/i.test(cur) ? cur : '#0a6cff',
      oninput: function (ev) { d.color = ev.target.value.toLowerCase(); drawSwatches(); drawPhoto(); } })));
  }
  function seg(values, getLabel, get, set) {
    var box = el('div', { class: 'seg', role: 'group' });
    (function draw() { box.replaceChildren(...values.map(function (v) { return el('button', { type: 'button', 'aria-pressed': String(get() === v), text: getLabel(v), onclick: function () { set(v); draw(); } }); })); })();
    return box;
  }
  var methodRow = el('div', { class: 'chips wrap', role: 'group', 'aria-label': t('defaultMethod') });
  function drawMethods() {
    methodRow.replaceChildren(...[''].concat(METHOD_IDS).map(function (v) {
      return el('button', { class: 'chip plain', type: 'button', 'aria-pressed': String((d.method || '') === v), text: v ? T[state.lang].methods[v] : t('noDefault'), onclick: function () { d.method = v; drawMethods(); } });
    }));
  }
  drawPhoto(); drawSwatches(); drawMethods();
  var btn = el('button', { class: 'btn', type: 'button', text: t('save'), onclick: function () {
    d.name = nameIn.value.trim(); d.birthday = bdayIn.value || '';
    if (!d.name) { errBox.textContent = t('err_INVALID_NAME'); nameIn.focus(); return; }
    var budget = Number(normDigits(budgetIn.value)) || 0, expect = Number(normDigits(expectIn.value)) || 0;
    btn.disabled = true; errBox.textContent = '';
    var payload = { id: m ? m.id : undefined, name: d.name, active: d.active !== false, currency: d.currency, color: d.color || '', method: d.method || '', birthday: d.birthday };
    if (photoChanged || !m) payload.photo = d.photo || '';
    call('saveMember', payload).then(function (saved) {
      var i = state.members.findIndex(function (x) { return x.id === saved.id; });
      if (i >= 0) state.members[i] = saved; else state.members.push(saved);
      var jobs = [];
      if (budget !== (Number(budget0) || 0)) jobs.push(call('saveBudget', { key: 'member:' + saved.id, amount: budget }));
      if (expect !== (Number(expect0) || 0)) jobs.push(call('saveBudget', { key: 'expect:' + saved.id, amount: expect }));
      return Promise.all(jobs).then(function (rs) {
        rs.forEach(function (r) { if (r.amount > 0) state.budgets[r.key] = r.amount; else delete state.budgets[r.key]; });
        closeSheet(); render(); toast(t('saved'));
      });
    }).catch(function (err) { btn.disabled = false; errBox.textContent = errText(err); });
  } });
  openSheet(m ? t('editProfile') : t('addPerson'), el('div', null,
    el('div', { class: 'field' }, el('div', { class: 'lbl', text: t('photo') }), photoBox, fileIn, el('div', { class: 'hint', text: t('photoHint') })),
    el('div', { class: 'field' }, el('label', { for: 'member-name', text: t('name') }), nameIn),
    el('div', { class: 'field' }, el('div', { class: 'lbl', text: t('color') }), swatchBox),
    el('div', { class: 'two' },
      el('div', { class: 'field', style: 'margin-top:0' }, el('label', { for: 'member-bday', text: t('birthday') }), bdayIn),
      el('div', { class: 'field', style: 'margin-top:0' }, el('div', { class: 'lbl', text: t('currency') }),
        seg(['SAR', 'EGP'], curLabel, function () { return d.currency; }, function (v) { d.currency = v; }))),
    el('div', { class: 'field' }, el('div', { class: 'lbl', text: t('defaultMethod') }), methodRow),
    el('div', { class: 'two' },
      el('div', { class: 'field', style: 'margin-top:0' }, el('label', { for: 'member-budget', text: t('personalBudget') }), budgetIn),
      el('div', { class: 'field', style: 'margin-top:0' }, el('label', { for: 'member-expect', text: t('expectedIncome') }), expectIn)),
    m ? el('div', { class: 'field' }, el('div', { class: 'lbl', text: t('showInLists') }),
      seg([true, false], function (v) { return v ? t('show') : t('hide'); }, function () { return d.active !== false; }, function (v) { d.active = v; })) : null,
    errBox, btn));
}

function openRate() {
  var errBox = el('div', { class: 'err', role: 'alert' });
  var inp = el('input', { class: 'input', id: 'rate-in', inputmode: 'decimal', value: String(state.egpPerSar),
    oninput: function () { var v = normDigits(inp.value); if (v !== inp.value) inp.value = v; } });
  var btn = el('button', { class: 'btn', type: 'button', text: t('save'), onclick: function () {
    var v = Number(normDigits(inp.value));
    if (!(v > 0)) { errBox.textContent = t('err_INVALID_RATE'); return; }
    btn.disabled = true;
    call('setRate', { egpPerSar: v }).then(function (r) {
      state.egpPerSar = r.egpPerSar; closeSheet(); render(); toast(t('saved'));
    }, function (err) { btn.disabled = false; errBox.textContent = errText(err); });
  } });
  openSheet(t('rateTitle'), el('div', null,
    el('div', { class: 'field' }, el('label', { for: 'rate-in', text: t('rateLabel') }), inp, el('div', { class: 'hint', text: t('rateHint') })),
    errBox, btn));
  setTimeout(function () { inp.focus(); }, 80);
}

function openPin() {
  var errBox = el('div', { class: 'err', role: 'alert' });
  var inp = el('input', { class: 'input pin-input', id: 'new-pin', inputmode: 'numeric', maxlength: '8', autocomplete: 'off' });
  function save(pin) {
    btn.disabled = true;
    call('setPin', { newPin: pin }).then(function () {
      state.pin = pin; store.set('pin', pin || null);
      closeSheet(); render(); toast(pin ? t('pinSaved') : t('pinRemoved'));
    }, function (err) { btn.disabled = false; errBox.textContent = errText(err); });
  }
  var btn = el('button', { class: 'btn', type: 'button', text: t('save'), onclick: function () {
    var pin = normDigits(inp.value);
    if (!/^\d{4,8}$/.test(pin)) { errBox.textContent = t('err_INVALID_PIN'); return; }
    save(pin);
  } });
  openSheet(state.pin ? t('changePin') : t('setPin'), el('div', null,
    el('div', { class: 'field' }, el('label', { for: 'new-pin', text: t('newPin') }), inp), errBox, btn,
    state.pin ? el('button', { class: 'btn danger', type: 'button', style: 'margin-top:10px', text: t('turnOffPin'), onclick: function () { save(''); } }) : null));
  setTimeout(function () { inp.focus(); }, 80);
}


/* =========================================================
   Hub strings (added to T)
   ========================================================= */
var T2 = {
  en: {
    family: 'Shafie family', hub: 'Shafie Hub', money: 'Money', talk: 'Talk', plan: 'Plan', me: 'Me', overview: 'Overview',
    goodMorning: 'Good morning', goodAfternoon: 'Good afternoon', goodEvening: 'Good evening', goodNight: 'Good night',
    riyadh: 'Riyadh', notifications: 'Notifications', noFeed: 'Nothing new yet.', seeAll: 'See all', open: 'Open', send: 'Send',
    addWhat: 'What do you want to add?', aExpense: 'Expense', aIncome: 'Money in', aTransfer: 'Transfer', aEvent: 'Event', aBill: 'Bill / reminder',
    aRenewal: 'Renewal', aRequest: 'Request', aPoll: 'Vote', aList: 'Shopping item', aChore: 'Chore', aGoal: 'Goal', aMeal: 'Meal', aCheckin: 'Check in', aMessage: 'Message',
    whereEveryone: 'Where is everyone', statusNone: 'No update', st_home: 'Home', st_onway: 'On my way', st_school: 'At school', st_work: 'At work', st_out: 'Out',
    st_ride: 'Need a ride', st_busy: 'Busy', st_sleep: 'Sleeping', st_custom: 'Other', checkinText: 'Add a note (optional)', checkedIn: 'Family notified',
    needsYou: 'Needs you', nothingForYou: 'All clear. Nothing waiting for you.', approve: 'Approve', decline: 'Decline', vote: 'Vote', voted: 'Voted', yourTurn: 'Your turn',
    upcoming: 'Coming up', nothingUpcoming: 'Nothing in the next two weeks.', today: 'Today', tomorrow: 'Tomorrow', inDays: 'in {n} days',
    shopping: 'Shopping list', todo: 'To-do', listEmpty: 'The list is empty.', addItem: 'Add an item', qty: 'Qty', clearDone: 'Clear done', logAsExpense: 'Log as expense',
    dinnerTonight: 'Dinner tonight', noMealPlanned: 'Nothing planned yet', chores: 'Chores', goals: 'Goals', meals: 'Meals', lists: 'Lists', calendar: 'Calendar',
    latestChat: 'Family chat', saySomething: 'Message', chatEmpty: 'No messages yet. Say hi 👋', photo: 'Photo', reply: 'Reply', copy: 'Copy', copied: 'Copied',
    deleteMsg: 'Delete message', deletedMsg: 'Message deleted', replyingTo: 'Replying to {x}', threads: 'Threads', familyRoom: 'Family', discuss: 'Discuss',
    discussion: 'Discussion', comments: '{n} comments', thread_exp: 'Expense', thread_req: 'Request', thread_poll: 'Vote', thread_evt: 'Event', thread_goal: 'Goal',
    requests: 'Requests', votes: 'Votes', toMe: 'For me', fromMe: 'Mine', history: 'History', noRequests: 'No requests here.', newRequest: 'New request',
    reqMoney: 'Money', reqPurchase: 'Purchase', askWho: 'Ask who', reqFor: 'What for', reqForPh: 'e.g. lunch, school trip, new shoes', amountOpt: 'Amount (SAR)',
    r_pending: 'Waiting', r_approved: 'Approved', r_declined: 'Declined', r_done: 'Done', boughtIt: 'I bought it', decisionNote: 'Note (optional)',
    asksFor: '{a} asks {b} for {c}', wantsToBuy: '{a} wants {b} to approve: {c}', transferLogged: 'Transfer logged in Money',
    newPoll: 'New vote', question: 'Question', questionPh: 'e.g. Dinner tonight?', options: 'Options', option: 'Option {n}', addOption: '+ Add option',
    multiChoice: 'Allow more than one choice', closesAt: 'Closes', noClose: 'No end time', closeVote: 'Close vote', closed: 'Closed', results: 'Results',
    votesCount: '{n} votes', noPolls: 'No votes yet.', pollDinner: 'Start a dinner vote',
    newEvent: 'New event', editEvent: 'Edit', title: 'Title', titlePh: 'e.g. Parents meeting', kind: 'Type', k_event: 'Event', k_bill: 'Bill', k_renewal: 'Renewal',
    date: 'Date', time: 'Time', allDay: 'All day', repeat: 'Repeat', rp_none: 'Never', rp_daily: 'Every day', rp_weekly: 'Every week', rp_monthly: 'Every month', rp_yearly: 'Every year',
    remind: 'Remind', rm_0: 'At the time', rm_10: '10 min before', rm_30: '30 min before', rm_60: '1 hour before', rm_1440: '1 day before', rm_10080: '1 week before', rm_43200: '30 days before',
    who: 'Who', everyone: 'Everyone', amount: 'Amount (SAR)', payer: 'Who pays', autoLog: 'Log it in Money automatically on the day', document: 'Document',
    doc_iqama: 'Iqama', doc_passport: 'Passport', doc_istimara: 'Istimara', doc_license: 'Driving licence', doc_insurance: 'Insurance', doc_other: 'Other',
    expires: 'Expires', person: 'Person', noEvents: 'Nothing on this day.', birthdayOf: '{x}’s birthday', addToDay: '+ Add',
    newChore: 'New chore', choreTitle: 'Chore', choreTitlePh: 'e.g. Dishes, take out the rubbish', takeTurns: 'Who takes turns', every: 'How often',
    ev_1: 'Every day', ev_2: 'Every 2 days', ev_7: 'Every week', ev_14: 'Every 2 weeks', ev_30: 'Every month', startOn: 'Starts', done: 'Done', doneBy: 'Done by {x}', nextUp: 'Next: {x}',
    due: 'Due {d}', overdue: 'Overdue', noChores: 'No chores yet.', emoji: 'Icon',
    newGoal: 'New goal', goalTitle: 'Goal', goalTitlePh: 'e.g. Summer trip, new sofa', target: 'Target (SAR)', deadline: 'By (optional)', addMoney: 'Add money',
    savedOf: '{a} of {b}', noGoals: 'No goals yet.', reached: 'Reached 🎉', contributors: 'Who put in',
    lunch: 'Lunch', dinner: 'Dinner', dish: 'Dish', dishPh: 'e.g. Kabsa, molokhia', cook: 'Who cooks', ingredients: 'Ingredients', ingredientsPh: 'Comma separated, e.g. rice, chicken, onions',
    addIngredients: 'Add ingredients to the shopping list', addedToList: 'Added to the shopping list', weekMeals: 'This week',
    pushTitle: 'Notifications', pushOn: 'Notifications are on for this phone', pushOff: 'Off on this phone', enablePush: 'Turn on notifications', testPush: 'Send a test',
    pushIOS: 'On iPhone, add the app to your Home Screen first, then open it from there and turn notifications on.', pushNo: 'This browser can’t show notifications.',
    pushDenied: 'Notifications are blocked. Allow them in your phone settings for this app.', pref_chat: 'Chat messages', pref_requests: 'Requests', pref_votes: 'Votes',
    pref_plan: 'Events, bills and birthdays', pref_chores: 'Chores', pref_checkins: 'Check-ins', pref_lists: 'Shopping list changes', pref_money: 'Budget alerts and goals',
    install: 'Install the app', installed: 'Installed on this device', installBtn: 'Install', installIOS: 'Tap the Share button, then “Add to Home Screen”.',
    installAndroid: 'Tap Install, or open the browser menu and choose “Install app”.', background: 'Background', bgAuto: 'Changes twice a day', bgPlain: 'Plain',
    bgHint: 'Daytime scenes from 6 am, evening scenes from 6 pm.', weather: 'Weather', receipt: 'Receipt photo', addReceipt: 'Add receipt photo', removePhoto: 'Remove photo',
    uploading: 'Uploading…', err_POLL_OPTIONS: 'Add at least two options.', err_NOT_ALLOWED: 'Only the right person can do that.', err_ALREADY_DECIDED: 'Someone already answered this.',
    err_POLL_CLOSED: 'This vote is closed.', err_EMPTY: 'Write something first.', err_PUSH_DENIED: 'Notifications are blocked for this app.', err_INVALID_SUB: 'This phone couldn’t sign up for notifications.',
    err_INVALID_KIND: 'Something went wrong.', err_TOO_BIG: 'That’s too long.', needTitle: 'Add a title.', needWhoAsk: 'Pick who to ask.', pickMeFirst: 'Pick who you are in Me first.',
    hijri: 'Hijri', now: 'now', minShort: '{n}m', hourShort: '{n}h', dayShort: '{n}d', online: 'Updated', offline: 'Offline — showing saved data',
    newMessages: '{n} new', sendPhoto: 'Send photo', mention: 'Mention',
    chat: 'Chat', yesterday: 'Yesterday', tonight: 'Tonight', cancelReq: 'Cancel request', willLog: 'Approving logs a transfer from you to {x} in Money.',
    pickUp: 'I’ll get them', pickUpMsg: '@{x} 🚗 On my way to pick you up', testSent: 'Sent. Check your notifications.', testBusy: 'Still sending the last batch. Try again in a minute.',
    testNone: 'No phone of yours is signed up yet.', asksYou: '{a} asks you for {c}', wantsYou: '{a} wants your OK: {c}', activityFeed: 'Family activity',
    connectLead: 'Open the family link from the family group once on this phone, or paste it here.', connectPaste: 'Paste the family link', connectOr: 'Family link', connectBtn: 'Connect', connectBad: 'That doesn’t look like the family link.', connectChange: 'Use a different link'
  },
  ar: {
    family: 'عائلة الشافعي', hub: 'بيت الشافعي', money: 'الفلوس', talk: 'الدردشة', plan: 'الخطة', me: 'أنا', overview: 'نظرة عامة',
    goodMorning: 'صباح الخير', goodAfternoon: 'مساء الخير', goodEvening: 'مساء الخير', goodNight: 'تصبح على خير',
    riyadh: 'الرياض', notifications: 'التنبيهات', noFeed: 'لا جديد.', seeAll: 'عرض الكل', open: 'فتح', send: 'إرسال',
    addWhat: 'وش تبغى تضيف؟', aExpense: 'مصروف', aIncome: 'دخل', aTransfer: 'تحويل', aEvent: 'موعد', aBill: 'فاتورة / تذكير',
    aRenewal: 'تجديد', aRequest: 'طلب', aPoll: 'تصويت', aList: 'غرض للمقاضي', aChore: 'مهمة بيت', aGoal: 'هدف', aMeal: 'وجبة', aCheckin: 'وينك؟', aMessage: 'رسالة',
    whereEveryone: 'وين الكل', statusNone: 'بدون تحديث', st_home: 'بالبيت', st_onway: 'في الطريق', st_school: 'بالمدرسة', st_work: 'بالشغل', st_out: 'برا',
    st_ride: 'أبغى توصيلة', st_busy: 'مشغول', st_sleep: 'نايم', st_custom: 'غير', checkinText: 'ملاحظة (اختياري)', checkedIn: 'وصل التنبيه للعائلة',
    needsYou: 'ينتظرك', nothingForYou: 'ما فيه شي ينتظرك.', approve: 'موافق', decline: 'رفض', vote: 'صوّت', voted: 'صوّتت', yourTurn: 'دورك',
    upcoming: 'القادم', nothingUpcoming: 'ما فيه شي خلال أسبوعين.', today: 'اليوم', tomorrow: 'بكرة', inDays: 'بعد {n} أيام',
    shopping: 'قائمة المقاضي', todo: 'مهام', listEmpty: 'القائمة فاضية.', addItem: 'أضف غرض', qty: 'الكمية', clearDone: 'امسح المنتهي', logAsExpense: 'سجّلها كمصروف',
    dinnerTonight: 'عشاء الليلة', noMealPlanned: 'ما انحدد شي', chores: 'مهام البيت', goals: 'الأهداف', meals: 'الوجبات', lists: 'القوائم', calendar: 'التقويم',
    latestChat: 'دردشة العائلة', saySomething: 'رسالة', chatEmpty: 'ما فيه رسائل. قول هلا 👋', photo: 'صورة', reply: 'رد', copy: 'نسخ', copied: 'تم النسخ',
    deleteMsg: 'حذف الرسالة', deletedMsg: 'تم حذف الرسالة', replyingTo: 'رد على {x}', threads: 'المواضيع', familyRoom: 'العائلة', discuss: 'ناقش',
    discussion: 'النقاش', comments: '{n} تعليق', thread_exp: 'مصروف', thread_req: 'طلب', thread_poll: 'تصويت', thread_evt: 'موعد', thread_goal: 'هدف',
    requests: 'الطلبات', votes: 'التصويت', toMe: 'لي', fromMe: 'طلباتي', history: 'السابقة', noRequests: 'ما فيه طلبات.', newRequest: 'طلب جديد',
    reqMoney: 'فلوس', reqPurchase: 'شراء', askWho: 'تطلب من مين', reqFor: 'عشان وش', reqForPh: 'مثلاً: غداء، رحلة مدرسة، جزمة', amountOpt: 'المبلغ (ر.س)',
    r_pending: 'بالانتظار', r_approved: 'موافق عليه', r_declined: 'مرفوض', r_done: 'تم', boughtIt: 'اشتريته', decisionNote: 'ملاحظة (اختياري)',
    asksFor: '{a} يطلب من {b} {c}', wantsToBuy: '{a} يبغى موافقة {b} على: {c}', transferLogged: 'انسجل التحويل في الفلوس',
    newPoll: 'تصويت جديد', question: 'السؤال', questionPh: 'مثلاً: وش العشاء الليلة؟', options: 'الخيارات', option: 'خيار {n}', addOption: '+ خيار',
    multiChoice: 'يسمح بأكثر من خيار', closesAt: 'ينتهي', noClose: 'بدون وقت', closeVote: 'أنهِ التصويت', closed: 'انتهى', results: 'النتيجة',
    votesCount: '{n} أصوات', noPolls: 'ما فيه تصويت.', pollDinner: 'صوّتوا على العشاء',
    newEvent: 'موعد جديد', editEvent: 'تعديل', title: 'العنوان', titlePh: 'مثلاً: اجتماع أولياء الأمور', kind: 'النوع', k_event: 'موعد', k_bill: 'فاتورة', k_renewal: 'تجديد',
    date: 'التاريخ', time: 'الوقت', allDay: 'طول اليوم', repeat: 'التكرار', rp_none: 'بدون', rp_daily: 'كل يوم', rp_weekly: 'كل أسبوع', rp_monthly: 'كل شهر', rp_yearly: 'كل سنة',
    remind: 'التذكير', rm_0: 'وقتها', rm_10: 'قبل ١٠ د', rm_30: 'قبل ٣٠ د', rm_60: 'قبل ساعة', rm_1440: 'قبل يوم', rm_10080: 'قبل أسبوع', rm_43200: 'قبل ٣٠ يوم',
    who: 'مين', everyone: 'الكل', amount: 'المبلغ (ر.س)', payer: 'مين يدفع', autoLog: 'سجّلها في الفلوس تلقائياً يوم الاستحقاق', document: 'المستند',
    doc_iqama: 'إقامة', doc_passport: 'جواز', doc_istimara: 'استمارة', doc_license: 'رخصة قيادة', doc_insurance: 'تأمين', doc_other: 'غيره',
    expires: 'ينتهي', person: 'الشخص', noEvents: 'ما فيه شي هذا اليوم.', birthdayOf: 'عيد ميلاد {x}', addToDay: '+ إضافة',
    newChore: 'مهمة جديدة', choreTitle: 'المهمة', choreTitlePh: 'مثلاً: غسيل الصحون، رمي الزبالة', takeTurns: 'مين يتناوب', every: 'كل كم',
    ev_1: 'كل يوم', ev_2: 'كل يومين', ev_7: 'كل أسبوع', ev_14: 'كل أسبوعين', ev_30: 'كل شهر', startOn: 'تبدأ', done: 'خلصت', doneBy: 'سواها {x}', nextUp: 'التالي: {x}',
    due: 'موعدها {d}', overdue: 'متأخرة', noChores: 'ما فيه مهام.', emoji: 'الأيقونة',
    newGoal: 'هدف جديد', goalTitle: 'الهدف', goalTitlePh: 'مثلاً: سفرة الصيف، كنبة جديدة', target: 'المبلغ المطلوب (ر.س)', deadline: 'قبل (اختياري)', addMoney: 'أضف مبلغ',
    savedOf: '{a} من {b}', noGoals: 'ما فيه أهداف.', reached: 'تحقق 🎉', contributors: 'مين ساهم',
    lunch: 'الغداء', dinner: 'العشاء', dish: 'الأكلة', dishPh: 'مثلاً: كبسة، ملوخية', cook: 'مين يطبخ', ingredients: 'المكونات', ingredientsPh: 'افصل بفاصلة: رز، دجاج، بصل',
    addIngredients: 'أضف المكونات لقائمة المقاضي', addedToList: 'انضافت لقائمة المقاضي', weekMeals: 'هذا الأسبوع',
    pushTitle: 'التنبيهات', pushOn: 'التنبيهات شغالة على هذا الجوال', pushOff: 'مطفية على هذا الجوال', enablePush: 'شغّل التنبيهات', testPush: 'أرسل تجربة',
    pushIOS: 'في الآيفون: أضف التطبيق للشاشة الرئيسية أول، وافتحه من هناك وشغّل التنبيهات.', pushNo: 'هذا المتصفح ما يدعم التنبيهات.',
    pushDenied: 'التنبيهات مقفلة. اسمح لها من إعدادات الجوال لهذا التطبيق.', pref_chat: 'رسائل الدردشة', pref_requests: 'الطلبات', pref_votes: 'التصويت',
    pref_plan: 'المواعيد والفواتير وأعياد الميلاد', pref_chores: 'مهام البيت', pref_checkins: 'تحديثات وينك', pref_lists: 'تغييرات قائمة المقاضي', pref_money: 'تنبيهات الميزانية والأهداف',
    install: 'ثبّت التطبيق', installed: 'مثبت على هذا الجهاز', installBtn: 'تثبيت', installIOS: 'اضغط زر المشاركة، ثم «إضافة إلى الشاشة الرئيسية».',
    installAndroid: 'اضغط تثبيت، أو افتح قائمة المتصفح واختر «تثبيت التطبيق».', background: 'الخلفية', bgAuto: 'تتغير مرتين باليوم', bgPlain: 'سادة',
    bgHint: 'مناظر النهار من ٦ الصبح، ومناظر المساء من ٦ المغرب.', weather: 'الطقس', receipt: 'صورة الفاتورة', addReceipt: 'أضف صورة الفاتورة', removePhoto: 'حذف الصورة',
    uploading: 'جاري الرفع…', err_POLL_OPTIONS: 'أضف خيارين على الأقل.', err_NOT_ALLOWED: 'هذا مو من صلاحيتك.', err_ALREADY_DECIDED: 'أحد رد على هذا الطلب.',
    err_POLL_CLOSED: 'التصويت انتهى.', err_EMPTY: 'اكتب شي أول.', err_PUSH_DENIED: 'التنبيهات مقفلة لهذا التطبيق.', err_INVALID_SUB: 'ما قدر الجوال يشترك بالتنبيهات.',
    err_INVALID_KIND: 'حصل خطأ.', err_TOO_BIG: 'طويل زيادة.', needTitle: 'اكتب العنوان.', needWhoAsk: 'اختر مين تطلب منه.', pickMeFirst: 'اختر مين أنت من صفحة أنا أول.',
    hijri: 'هجري', now: 'الآن', minShort: '{n}د', hourShort: '{n}س', dayShort: '{n}ي', online: 'محدث', offline: 'بدون إنترنت — نعرض آخر بيانات',
    newMessages: '{n} جديدة', sendPhoto: 'أرسل صورة', mention: 'منشن',
    chat: 'المحادثة', yesterday: 'أمس', tonight: 'الليلة', cancelReq: 'إلغاء الطلب', willLog: 'الموافقة تسجّل تحويل منك إلى {x} في الفلوس.',
    pickUp: 'أنا أجيبه', pickUpMsg: '@{x} 🚗 جايك في الطريق', testSent: 'انرسلت. شوف التنبيهات.', testBusy: 'لسه يرسل الدفعة اللي قبل. جرّب بعد دقيقة.',
    testNone: 'ما فيه جوال لك مشترك بالتنبيهات.', asksYou: '{a} يطلب منك {c}', wantsYou: '{a} يبغى موافقتك: {c}', activityFeed: 'نشاط العائلة',
    connectLead: 'افتح رابط العائلة من قروب العائلة مرة وحدة على هذا الجوال، أو الصقه هنا.', connectPaste: 'الصق رابط العائلة', connectOr: 'رابط العائلة', connectBtn: 'اتصل', connectBad: 'هذا مو رابط العائلة.', connectChange: 'استخدم رابط ثاني'
  }
};
Object.keys(T2).forEach(function (l) { Object.keys(T2[l]).forEach(function (k) { T[l][k] = T2[l][k]; }); });

/* =========================================================
   Hub core: API, data, routing, polling, background, push
   ========================================================= */
var HUB = { api: resolveApi() };
// The site itself holds no address for the family's data: the family link brings it (?k=<deployment id>) and each phone keeps it.
function resolveApi() {
  var fixed = window.HUB_CONFIG && window.HUB_CONFIG.api;
  if (fixed) return fixed;
  var m = (location.search + '&' + location.hash).match(/[?&#]k=([\w-]{30,120})/);
  if (m) store.set('api', 'https://script.google.com/macros/s/' + m[1] + '/exec');
  return store.get('api') || '';
}
function keyFrom(text) {
  var m = String(text || '').match(/\/s\/([\w-]{30,120})\/exec/) || String(text || '').match(/[?&#]k=([\w-]{30,120})/) || String(text || '').trim().match(/^([\w-]{30,120})$/);
  return m ? m[1] : '';
}
function showConnect(bad) {
  state.gate = true;
  document.getElementById('tabbar').hidden = true;
  var inp = el('input', { class: 'input', id: 'connect-in', placeholder: 'https://…', autocomplete: 'off', dir: 'ltr' });
  var errBox = el('div', { class: 'err', role: 'alert', text: bad ? t('connectBad') : '' });
  function use(text) {
    var k = keyFrom(text);
    if (!k) { errBox.textContent = t('connectBad'); return; }
    store.set('api', 'https://script.google.com/macros/s/' + k + '/exec'); HUB.api = store.get('api');
    try { history.replaceState(null, '', location.pathname + '?k=' + k + '#/home'); } catch (e) { /* fine */ }
    state.gate = false; boot();
  }
  var kids = [el('div', { class: 'install-steps' }, el('div', { class: 'install-ic' }, el('img', { src: 'icons/icon-192.png', alt: '' })),
    el('h1', { text: t('hub') }), el('p', { class: 'lead', text: t('connectLead') })),
    navigator.clipboard && navigator.clipboard.readText ? el('button', { class: 'btn', type: 'button', text: '📋 ' + t('connectPaste'), onclick: function () {
      navigator.clipboard.readText().then(use, function () { inp.focus(); });
    } }) : null,
    el('div', { class: 'field' }, el('label', { for: 'connect-in', text: t('connectOr') }), inp), errBox,
    el('button', { class: 'btn secondary', type: 'button', text: t('connectBtn'), onclick: function () { use(inp.value); } })];
  document.getElementById('app').replaceChildren(langSwitch(), el('div', { class: 'gate' }, el('div', { class: 'card glass' }, kids)));
}
// iPhones keep a Home Screen app's storage apart from Safari, so their install starts from the link itself (no fixed start_url).
(function () { try { if (isIOS()) { var l = document.querySelector('link[rel="manifest"]'); if (l) l.setAttribute('href', 'manifest-ios.webmanifest'); } } catch (e) { /* fine */ } })();
state.items = []; state.msgs = []; state.feed = []; state.vapidKey = '';
state.hv = ''; state.mv = ''; state.fv = ''; state.sub = ''; state.arg = '';
state.offline = false; state.gate = false; state.push = 'off';
if (!store.get('firstUse')) store.set('firstUse', new Date().toISOString());

function icon(name) {
  var paths = {
    home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
    list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',
    target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01',
    gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
    plus: 'M12 5v14M5 12h14',
    left: 'M15 18l-6-6 6-6', right: 'M9 18l6-6-6-6',
    x: 'M18 6 6 18M6 6l12 12',
    search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
    wallet: 'M3 7a2 2 0 0 1 2-2h13a1 1 0 0 1 1 1v2M3 7v11a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-3M3 7h16a1 1 0 0 1 1 1v3M21 11h-4a2 2 0 0 0 0 4h4v-4z',
    chat: 'M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z',
    calendar: 'M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 10h16M9 2v4M15 2v4',
    user: 'M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM4 21a8 8 0 0 1 16 0',
    bell: 'M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9zM10 20a2.2 2.2 0 0 0 4 0',
    send: 'M5 12 3 4l18 8-18 8 2-8zm0 0h7',
    image: 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM3 16l5-5 4 4 3-3 6 6M15.5 9.5h.01',
    check: 'M5 12.5 10 17 19 7',
    reply: 'M9 14 4 9l5-5M4 9h10a6 6 0 0 1 6 6v4',
    copy: 'M9 9h10v12H9zM5 15V3h10',
    trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
    pin: 'M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
    cart: 'M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.3a1 1 0 0 0 1-.8L21 8H6.2M9 20h.01M18 20h.01',
    vote: 'M4 20h16M6 16V10M12 16V5M18 16v-8',
    clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
    download: 'M12 4v11M7 10l5 5 5-5M5 20h14'
  };
  return svg('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': name === 'plus' ? '2.6' : '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' },
    svg('path', { d: paths[name] || paths.list }));
}

/* ---------- API: a JSON POST to the Apps Script web app ---------- */
function call(action, payload) {
  var ctrl = window.AbortController ? new AbortController() : null;
  var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, /flush|testPush|uploadBlob/.test(action) ? 90000 : 35000) : null;
  var body = JSON.stringify({ action: action, payload: payload || {}, pin: state.pin || '' });
  return fetch(HUB.api, { method: 'POST', body: body, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, credentials: 'omit', redirect: 'follow', signal: ctrl ? ctrl.signal : undefined })
    .then(function (r) { return r.json(); })
    .catch(function () { throw new Error('NETWORK'); })
    .then(function (r) {
      if (timer) clearTimeout(timer);
      if (r && r.ok) return r.data;
      throw new Error((r && r.error) || 'NETWORK');
    }, function (e) { if (timer) clearTimeout(timer); throw e; });
}
var flushTimer = null;
// Notifications go out right after a write; the 5-minute trigger is only the safety net.
function kickFlush() { clearTimeout(flushTimer); flushTimer = setTimeout(function () { call('flush').catch(function () {}); }, 350); }

/* ---------- data ---------- */
function sortMsgs(list) { return list.slice().sort(function (a, b) { return a.createdAt < b.createdAt ? -1 : a.createdAt > b.createdAt ? 1 : 0; }); }
function applyHubData(d) {
  if (d.items) state.items = d.items;
  if (d.messages) state.msgs = sortMsgs(d.messages);
  if (d.feed) state.feed = d.feed.slice().reverse();
  if (d.vapidKey) state.vapidKey = d.vapidKey;
  if (d.v) state.hv = d.v;
  if (d.mv) state.mv = d.mv;
  if (d.fv) state.fv = d.fv;
}
function applyData(d) { applyMoneyData(d); applyHubData(d); }
function mergeMsgs(list) {
  var byId = {};
  state.msgs.forEach(function (m) { byId[m.id] = m; });
  list.forEach(function (m) { byId[m.id] = m; });
  state.msgs = sortMsgs(Object.keys(byId).map(function (k) { return byId[k]; })).slice(-600);
}
function items(kind) { return state.items.filter(function (i) { return i.kind === kind; }); }
function itemById(id) { for (var i = 0; i < state.items.length; i++) if (state.items[i].id === id) return state.items[i]; return null; }
function upsertItem(it) { if (!it || !it.id) return it; state.items = state.items.filter(function (x) { return x.id !== it.id; }).concat([it]); return it; }
function dropItem(id) { state.items = state.items.filter(function (x) { return x.id !== id; }); }
function needMe() { if (state.me && memberById(state.me)) return true; toast(t('pickMeFirst'), true); go('me'); return false; }
function act(action, payload) {
  payload = payload || {}; payload.memberId = state.me;
  return call(action, payload).then(function (r) { kickFlush(); return r; });
}
function saveItem(kind, data, id) {
  return act('saveItem', { kind: kind, data: data, id: id || undefined }).then(function (it) { upsertItem(it); saveSnapSoon(); return it; });
}
function deleteItem(id) { return act('deleteItem', { id: id }).then(function () { dropItem(id); saveSnapSoon(); }); }

/* ---------- snapshot: the last good data, so the app opens instantly and offline ---------- */
var snapTimer = null;
function saveSnap() {
  try {
    store.set('snap', JSON.stringify({ members: state.members, expenses: state.expenses, budgets: state.budgets, egpPerSar: state.egpPerSar, sheetUrl: state.sheetUrl,
      items: state.items, messages: state.msgs.slice(-300), feed: state.feed.slice(0, 120).reverse(), vapidKey: state.vapidKey, at: Date.now() }));
  } catch (e) { /* storage full: the app still works online */ }
}
function saveSnapSoon() { clearTimeout(snapTimer); snapTimer = setTimeout(saveSnap, 800); }
function readSnap() { try { var s = store.get('snap'); return s ? JSON.parse(s) : null; } catch (e) { return null; } }

/* ---------- loading ---------- */
var loading = false;
function refresh(silent) {
  if (loading) return Promise.resolve();
  loading = true;
  return call('load').then(function (d) {
    loading = false; applyData(d); state.ready = true; state.offline = false; saveSnap();
    softRender();
  }, function (err) {
    loading = false;
    var code = String(err.message);
    if (code === 'PIN_WRONG' || code === 'PIN_LOCKED') { state.pin = ''; store.set('pin', null); store.set('snap', null); boot(); return; }
    if (code === 'NETWORK') { state.offline = true; updateSync(); }
    if (!silent) showLoadError(err); else if (code !== 'NETWORK') toast(errText(err), true);
  });
}
function isTyping() {
  var a = document.activeElement;
  return !!(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && document.getElementById('app').contains(a));
}
// Redraw after background data arrives without stealing focus or jumping the page.
function softRender() {
  if (!state.ready || state.gate) return;
  renderTabbar(); updateBell(); updateBadge();
  if (state.view === 'talk' && chatUI.root && document.body.contains(chatUI.root)) { chatUI.update(); return; }
  if (isTyping()) return;
  var y = window.scrollY; render(); window.scrollTo(0, y);
}

function boot() {
  setDir(); applyBg(); parseHash();
  document.getElementById('tabbar').hidden = true;
  if (!HUB.api) { showConnect(); return; }
  var snap = state.ready ? null : readSnap();
  if (snap) {
    applyData(snap); state.ready = true; state.offline = true;
    if (state.me || store.get('meSkipped') === '1') render(); else showWho();
  } else if (!state.ready) showLoading();
  call('status').then(function (s) {
    if (!s.setupDone) return showSetup();
    if (s.pinRequired && !state.pin) { state.ready = false; store.set('snap', null); return showPin(); }
    return call('load').then(function (d) {
      var first = !state.ready;
      applyData(d); state.ready = true; state.offline = false; saveSnap();
      afterBoot();
      if (!state.me && store.get('meSkipped') !== '1') { if (!state.gate) showWho(); return; }
      if (first) render(); else softRender();
    });
  }).catch(function (err) {
    var code = String(err.message);
    if (code === 'PIN_WRONG' || code === 'PIN_LOCKED') { state.pin = ''; state.ready = false; store.set('pin', null); store.set('snap', null); showPin(code); return; }
    if (state.ready) { state.offline = true; updateSync(); afterBoot(); schedulePoll(15000); return; }
    showLoadError(err);
  });
}
var booted = false;
function afterBoot() {
  if (booted) return; booted = true;
  schedulePoll(); registerSW(); loadWeather();
}

/* ---------- live updates: cheap version checks, full reload only when something else changed ---------- */
var pollTimer = null, polling = false;
function pollGap() { return state.view === 'talk' ? 4000 : 20000; }
function schedulePoll(ms) { clearTimeout(pollTimer); pollTimer = setTimeout(pollNow, ms == null ? pollGap() : ms); }
function lastStamp() { var s = ''; state.msgs.forEach(function (m) { if (m.updatedAt > s) s = m.updatedAt; }); return s; }
function pollNow() {
  if (!state.ready || state.gate || document.visibilityState !== 'visible' || polling) { schedulePoll(); return; }
  polling = true;
  call('poll', { mv: state.mv, fv: state.fv, since: lastStamp() }).then(function (r) {
    polling = false;
    var wasOffline = state.offline; state.offline = false;
    var changed = wasOffline;
    if (r.messages && r.messages.length) { mergeMsgs(r.messages); changed = true; }
    if (r.feed) { state.feed = r.feed.slice().reverse(); changed = true; }
    state.mv = r.mv; state.fv = r.fv;
    if (r.v !== state.hv) refresh(true);
    else if (changed) { saveSnapSoon(); softRender(); }
    schedulePoll();
  }, function (err) {
    polling = false;
    var code = String(err.message);
    if (code === 'PIN_WRONG' || code === 'PIN_LOCKED') { state.pin = ''; store.set('pin', null); store.set('snap', null); state.ready = false; boot(); return; }
    if (code === 'NETWORK' && !state.offline) { state.offline = true; updateSync(); }
    schedulePoll(30000);
  });
}
document.addEventListener('visibilitychange', function () {
  if (document.visibilityState === 'visible' && state.ready) { schedulePoll(50); applyBg(); clearBadgeIfRead(); }
});
window.addEventListener('online', function () { if (state.ready) schedulePoll(50); });
if (dark.addEventListener) dark.addEventListener('change', function () { if (state.ready && !state.gate) softRender(); });

/* ---------- routing: #/view/sub/arg ---------- */
var VIEWS = ['home', 'money', 'talk', 'plan', 'me', 'person'];
var lastArg = '';
// A link's target item (#/plan/cal/<id>) is opened or highlighted once, not on every redraw.
function takeArg() { if (!state.arg || state.arg === lastArg) return ''; lastArg = state.arg; return state.arg; }
function parseHash() {
  var parts = String(location.hash || '').replace(/^#\/?/, '').split('/').map(function (x) { try { return decodeURIComponent(x); } catch (e) { return x; } });
  state.view = VIEWS.indexOf(parts[0]) >= 0 ? parts[0] : 'home';
  state.sub = parts[1] || '';
  state.arg = parts.slice(2).join('/');
  if (state.view === 'person') state.personId = state.sub;
}
function go(path) {
  var target = '#/' + path;
  if (location.hash === target) { parseHash(); render(); window.scrollTo(0, 0); }
  else location.hash = target;
}
window.addEventListener('hashchange', function () {
  parseHash(); closeSheet(); lastArg = '';
  if (state.ready && !state.gate) { render(); if (state.view !== 'talk' || /^(requests|votes)$/.test(state.sub)) window.scrollTo(0, 0); }
});

function render() {
  state.gate = false;
  setDir(); applyBg(); renderTabbar();
  var app = document.getElementById('app');
  var fn = { home: viewHub, money: viewMoney, talk: viewTalk, plan: viewPlan, me: viewMe, person: viewPerson }[state.view] || viewHub;
  if (state.view !== 'talk') chatUI.root = null;
  app.setAttribute('data-view', state.view);
  app.replaceChildren(fn());
  updateBell(); updateBadge();
  if (state.view === 'talk' && chatUI.root) chatUI.afterMount();
}

function renderTabbar() {
  var bar = document.getElementById('tabbar');
  bar.hidden = false;
  var unread = unreadTotal(), asks = needsMeCount();
  function tab(id, ic, badge) {
    var cur = state.view === id || (id === 'money' && state.view === 'person');
    return el('button', { class: 'tab' + (id === 'me' ? ' side-only' : ''), type: 'button', 'aria-current': cur ? 'page' : null, onclick: function () { go(id); } },
      el('span', { class: 'tab-ic' }, icon(ic), badge ? el('b', { class: 'badge', text: badge > 99 ? '99+' : String(badge) }) : null),
      el('span', { class: 'tab-lbl', text: t(id) }));
  }
  bar.setAttribute('aria-label', t('hub'));
  bar.replaceChildren(
    el('div', { class: 'brand' }, el('img', { src: 'icons/icon-192.png', alt: '', width: '32', height: '32' }), el('span', { text: t('hub') })),
    tab('home', 'home', asks), tab('money', 'wallet'),
    el('button', { class: 'tab-add', type: 'button', 'aria-label': t('add'), onclick: function () { openAdd(); } }, icon('plus'), el('span', { class: 'lbl', text: t('add') })),
    tab('talk', 'chat', unread), tab('plan', 'calendar'), tab('me', 'user'));
}

function syncText() {
  if (state.offline) return t('offline');
  var mins = Math.floor((Date.now() - state.loadedAt) / 60000);
  return t('updated', { t: mins < 1 ? t('justNow') : t('minAgo', { n: mins }) });
}
function updateSync() { Array.prototype.forEach.call(document.querySelectorAll('.sync'), function (n) { n.textContent = syncText(); n.classList.toggle('off', !!state.offline); }); }
function header(title, withMonth) {
  return el('div', { class: 'top' + (withMonth ? ' has-month' : '') },
    el('div', { class: 'top-title' }, el('h1', { text: title }), el('div', { class: 'sync' + (state.offline ? ' off' : ''), text: syncText() })),
    withMonth ? monthSwitch() : null,
    el('div', { class: 'top-actions' },
      el('button', { class: 'round-btn bell', type: 'button', 'aria-label': t('notifications'), onclick: openFeed }, icon('bell'), el('b', { class: 'badge', hidden: true })),
      el('button', { class: 'round-btn me-btn', type: 'button', 'aria-label': t('me'), onclick: function () { go('me'); } },
        state.me && memberById(state.me) ? avatar(state.me, 'sm') : icon('user'))));
}

/* ---------- helpers ---------- */
function nowIso() { return new Date().toISOString(); }
function timeAgo(iso) {
  var ms = Date.now() - Date.parse(iso);
  if (!(ms >= 0)) ms = 0;
  var m = Math.floor(ms / 60000);
  if (m < 1) return t('now');
  if (m < 60) return t('minShort', { n: fmtNum(m, 0) });
  var h = Math.floor(m / 60);
  if (h < 24) return t('hourShort', { n: fmtNum(h, 0) });
  var d = Math.floor(h / 24);
  if (d < 7) return t('dayShort', { n: fmtNum(d, 0) });
  return dayLabel(riyadhDate(iso));
}
function riyadhDate(iso) { return new Date(Date.parse(iso) + 3 * 3600000).toISOString().slice(0, 10); }
function clockTime(iso) { return new Intl.DateTimeFormat(locale(), { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Riyadh' }).format(new Date(iso)); }
function hmLabel(hm) {
  if (!hm) return t('allDay');
  var p = hm.split(':');
  return new Intl.DateTimeFormat(locale(), { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }).format(new Date(Date.UTC(2000, 0, 1, +p[0], +p[1])));
}
function relDay(ds) {
  var today = todayStr();
  if (ds === today) return t('today');
  if (ds === dateOffset(today, 1)) return t('tomorrow');
  var n = Math.round((Date.parse(ds) - Date.parse(today)) / 86400000);
  if (n > 1 && n < 7) return new Intl.DateTimeFormat(locale(), { weekday: 'long', timeZone: 'UTC' }).format(new Date(ds + 'T00:00:00Z'));
  return dayLabel(ds);
}
function hijri(ds) {
  try {
    return new Intl.DateTimeFormat(state.lang === 'ar' ? 'ar-SA-u-ca-islamic-umalqura-nu-latn' : 'en-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(ds + 'T12:00:00Z'));
  } catch (e) { return ''; }
}
function widget(cls, spans, kids) {
  return el('section', { class: 'card w ' + (cls || ''), style: '--sm:' + spans[0] + ';--md:' + spans[1] + ';--lg:' + spans[2] }, kids);
}
function wHead(emoji, title, link, onLink) {
  return el('div', { class: 'w-head' }, el('span', { class: 'w-ic', text: emoji }), el('h2', { text: title }),
    link ? el('button', { class: 'link', type: 'button', text: link, onclick: onLink }) : null);
}
function emptyLine(text) { return el('p', { class: 'w-empty', text: text }); }
function pill(text, cls) { return el('span', { class: 'pill ' + (cls || ''), text: text }); }
function toggleSwitch(on, onChange, label) {
  var b = el('button', { class: 'switch', type: 'button', role: 'switch', 'aria-checked': String(!!on), 'aria-label': label || '', onclick: function () {
    var v = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', String(v)); onChange(v);
  } }, el('i'));
  return b;
}
function whoPicker(selected, opts) {
  // opts: { multi, allowNone, includeEveryone, exclude }
  opts = opts || {};
  var box = el('div', { class: 'who-row' });
  function draw() {
    var kids = [];
    if (opts.includeEveryone) kids.push(el('button', { class: 'who-btn', type: 'button', 'aria-pressed': String(!selected.length), onclick: function () { selected.length = 0; draw(); if (opts.onChange) opts.onChange(); } },
      el('span', { class: 'avatar fam', style: 'background-color:' + memberColor(FAMILY), text: '🏠' }), el('span', { text: t('everyone') })));
    activeMembers().forEach(function (m) {
      if (opts.exclude && opts.exclude.indexOf(m.id) >= 0) return;
      var on = selected.indexOf(m.id) >= 0;
      kids.push(el('button', { class: 'who-btn', type: 'button', 'aria-pressed': String(on), onclick: function () {
        if (opts.multi) { if (on) selected.splice(selected.indexOf(m.id), 1); else selected.push(m.id); }
        else { var was = on; selected.length = 0; if (!was || !opts.allowNone) selected.push(m.id); }
        draw(); if (opts.onChange) opts.onChange();
      } }, avatar(m.id), el('span', { text: m.name })));
    });
    box.replaceChildren.apply(box, kids);
  }
  draw();
  return box;
}
function chipRow(options, value, onPick, multi) {
  // options: [[value, label]]; value: string or array (multi)
  var row = el('div', { class: 'chips wrap' });
  function draw() {
    row.replaceChildren.apply(row, options.map(function (o) {
      var on = multi ? value.indexOf(o[0]) >= 0 : value === o[0];
      return el('button', { class: 'chip plain', type: 'button', 'aria-pressed': String(on), onclick: function () {
        if (multi) { if (on) value.splice(value.indexOf(o[0]), 1); else value.push(o[0]); } else value = o[0];
        draw(); onPick(multi ? value : o[0]);
      } }, el('span', { text: o[1] }));
    }));
  }
  draw();
  return row;
}
function field(label, input, forId) { return el('div', { class: 'field' }, el(forId ? 'label' : 'div', forId ? { for: forId, text: label } : { class: 'lbl', text: label }), input); }
function sheetButtons(saveBtn, extra) { return el('div', { class: 'sheet-actions' }, saveBtn, extra || null); }
function busy(btn, on) { btn.disabled = !!on; btn.classList.toggle('busy', !!on); }

/* ---------- background: a calm scene that changes at 6 am and 6 pm Riyadh time ---------- */
var SCENES = { day: ['dawn-dunes', 'red-sea-morning', 'highland-mist', 'oasis-noon', 'green-hills'], eve: ['sunset-dunes', 'starry-dunes', 'sea-twilight', 'mountain-dusk', 'night-oasis'] };
function currentScene() {
  var ms = Date.now() + 3 * 3600000, h = new Date(ms).getUTCHours(), day = Math.floor(ms / 86400000);
  var isDay = h >= 6 && h < 18;
  if (h < 6) day -= 1;
  var pool = isDay ? SCENES.day : SCENES.eve;
  return pool[(day + (isDay ? 0 : 3)) % pool.length];
}
function applyBg() {
  var wall = document.querySelector('.wall');
  if (!wall) return;
  var mode = store.get('bg') || 'auto';
  document.documentElement.setAttribute('data-bg', mode);
  if (mode !== 'auto') return;
  var portrait = window.innerHeight > window.innerWidth * 1.1;
  var url = 'bg/' + currentScene() + (portrait ? '-t' : '-w') + '.webp';
  if (wall.getAttribute('data-src') === url) return;
  wall.setAttribute('data-src', url);
  var layers = wall.querySelectorAll('.scene');
  var next = layers[0].classList.contains('on') ? layers[1] : layers[0], prev = next === layers[0] ? layers[1] : layers[0];
  var img = new Image();
  img.onload = function () { next.style.backgroundImage = 'url("' + url + '")'; next.classList.add('on'); prev.classList.remove('on'); };
  img.src = url;
}
var bgResize = null;
window.addEventListener('resize', function () { clearTimeout(bgResize); bgResize = setTimeout(applyBg, 300); });
setInterval(applyBg, 5 * 60000);

/* ---------- weather (Open-Meteo, no key), cached for 30 minutes ---------- */
var WX_URL = 'https://api.open-meteo.com/v1/forecast?latitude=24.71&longitude=46.68&current=temperature_2m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FRiyadh&forecast_days=1';
state.wx = null;
try { state.wx = JSON.parse(store.get('wx') || 'null'); } catch (e) { state.wx = null; }
function loadWeather() {
  if (state.wx && Date.now() - state.wx.at < 30 * 60000) return;
  fetch(WX_URL).then(function (r) { return r.json(); }).then(function (j) {
    if (!j || !j.current) return;
    state.wx = { at: Date.now(), temp: j.current.temperature_2m, code: j.current.weather_code, day: j.current.is_day === 1,
      hi: j.daily && j.daily.temperature_2m_max ? j.daily.temperature_2m_max[0] : null, lo: j.daily && j.daily.temperature_2m_min ? j.daily.temperature_2m_min[0] : null };
    store.set('wx', JSON.stringify(state.wx));
    if (state.view === 'home') softRender();
  }).catch(function () { /* the widget just leaves weather out */ });
}
setInterval(loadWeather, 30 * 60000);
function wxInfo(code, isDay) {
  var c = Number(code);
  var e = c === 0 ? (isDay ? '☀️' : '🌙') : c <= 2 ? (isDay ? '🌤️' : '☁️') : c === 3 ? '☁️' : c <= 48 ? '🌫️' : c <= 57 ? '🌦️' : c <= 67 ? '🌧️' : c <= 77 ? '❄️' : c <= 82 ? '🌦️' : '⛈️';
  var en = c === 0 ? 'Clear' : c <= 2 ? 'Partly cloudy' : c === 3 ? 'Cloudy' : c <= 48 ? 'Fog' : c <= 57 ? 'Drizzle' : c <= 67 ? 'Rain' : c <= 77 ? 'Snow' : c <= 82 ? 'Showers' : 'Thunderstorms';
  var ar = c === 0 ? 'صحو' : c <= 2 ? 'غائم جزئياً' : c === 3 ? 'غائم' : c <= 48 ? 'ضباب' : c <= 57 ? 'رذاذ' : c <= 67 ? 'مطر' : c <= 77 ? 'ثلج' : c <= 82 ? 'زخات مطر' : 'عواصف رعدية';
  return { e: e, text: state.lang === 'ar' ? ar : en };
}

/* ---------- unread counts and the app icon badge ---------- */
function seenMap() { try { return JSON.parse(store.get('seen') || '{}'); } catch (e) { return {}; } }
function markSeen(thread) {
  var last = '';
  state.msgs.forEach(function (m) { if (m.thread === thread && m.createdAt > last) last = m.createdAt; });
  var s = seenMap();
  if (last && s[thread] !== last) { s[thread] = last; store.set('seen', JSON.stringify(s)); }
}
function unreadIn(thread, seen) {
  seen = seen || seenMap();
  var since = seen[thread] || store.get('firstUse') || '';
  return state.msgs.filter(function (m) { return m.thread === thread && m.memberId !== state.me && !m.deleted && m.createdAt > since; }).length;
}
function unreadTotal() {
  var seen = seenMap(), threads = {};
  state.msgs.forEach(function (m) { threads[m.thread] = 1; });
  return Object.keys(threads).reduce(function (s, th) { return s + unreadIn(th, seen); }, 0);
}
function myFeed() { return state.feed.filter(function (f) { return !state.me || (f.to || []).indexOf(state.me) >= 0; }); }
function feedUnread() { var since = store.get('feedSeen') || store.get('firstUse') || ''; return myFeed().filter(function (f) { return f.at > since && f.by !== state.me; }).length; }
function updateBell() {
  var n = feedUnread();
  Array.prototype.forEach.call(document.querySelectorAll('.bell .badge'), function (b) { b.hidden = !n; b.textContent = n > 99 ? '99+' : String(n); });
}
function updateBadge() {
  var n = unreadTotal() + feedUnread();
  try {
    if (navigator.setAppBadge) { if (n) navigator.setAppBadge(n).catch(function () {}); else navigator.clearAppBadge().catch(function () {}); }
  } catch (e) { /* badges are optional */ }
}
function clearBadgeIfRead() { updateBadge(); }

/* ---------- activity feed sheet ---------- */
function openFeed() {
  var list = myFeed().slice(0, 80);
  store.set('feedSeen', nowIso()); updateBell(); updateBadge();
  openSheet(t('notifications'), el('div', { class: 'list feed-list' }, list.length ? list.map(feedRow) : emptyLine(t('noFeed'))));
}
function feedRow(f) {
  return el('button', { class: 'row-btn feed-row', type: 'button', onclick: function () { closeSheet(); openUrl(f.url); } },
    f.by && memberById(f.by) ? avatar(f.by, 'sm') : el('span', { class: 'cat-tile sm', text: '🔔' }),
    el('div', { class: 'row-main' }, el('div', { class: 'row-title', text: f.title }), f.body ? el('div', { class: 'row-sub', text: f.body }) : null),
    el('span', { class: 'row-time', text: timeAgo(f.at) }));
}
function openUrl(url) {
  var h = String(url || '').replace(/^[^#]*/, '');
  if (h && h.charAt(0) === '#') { lastArg = ''; if (location.hash === h) { parseHash(); render(); } else location.hash = h; }
}

/* ---------- push notifications ---------- */
var swReg = null;
function isStandalone() { return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true; }
function isIOS() { return /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
function registerSW() {
  if (!('serviceWorker' in navigator)) { state.push = 'no'; return; }
  navigator.serviceWorker.register('sw.js').then(function (r) { swReg = r; return checkPush(); }).then(function () { if (state.view === 'me') softRender(); }).catch(function () { state.push = 'no'; });
  navigator.serviceWorker.addEventListener('message', function (e) {
    var d = e.data || {};
    if (d.type === 'nav') openUrl(d.url);
    if (d.type === 'push') schedulePoll(50);
  });
}
function b64uToBytes(s) {
  s = String(s).replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '=';
  var bin = atob(s), out = new Uint8Array(bin.length);
  for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function checkPush() {
  if (!swReg || !('PushManager' in window) || !('Notification' in window)) { state.push = isIOS() && !isStandalone() ? 'ios' : 'no'; return Promise.resolve(); }
  if (Notification.permission === 'denied') { state.push = 'denied'; return Promise.resolve(); }
  return swReg.pushManager.getSubscription().then(function (s) {
    state.push = s ? 'on' : 'off';
    if (s && state.me && store.get('pushFor') !== state.me + '|' + s.endpoint) return sendSub(s);
  }).catch(function () { state.push = 'off'; });
}
function sendSub(s) {
  var j = s.toJSON();
  return call('subscribePush', { memberId: state.me, endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth, ua: navigator.userAgent.slice(0, 120) })
    .then(function () { store.set('pushFor', state.me + '|' + j.endpoint); });
}
function enablePush(btn) {
  if (!needMe()) return;
  if (!swReg || !('PushManager' in window)) { toast(state.push === 'ios' ? t('pushIOS') : t('pushNo'), true); return; }
  if (btn) busy(btn, true);
  Notification.requestPermission().then(function (p) {
    if (p !== 'granted') throw new Error('PUSH_DENIED');
    return swReg.pushManager.getSubscription();
  }).then(function (s) {
    return s || swReg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64uToBytes(state.vapidKey) });
  }).then(sendSub).then(function () {
    state.push = 'on'; render(); toast(t('pushOn'));
    return call('testPush', { memberId: state.me });
  }).catch(function (e) {
    if (btn) busy(btn, false);
    toast(errText(e && /PUSH_DENIED|INVALID_SUB/.test(e.message) ? e : new Error('INVALID_SUB')), true);
    checkPush().then(function () { if (state.view === 'me') render(); });
  });
}
function onMeChanged() { if (state.push === 'on') checkPush(); }

/* ---------- install ---------- */
var installEvt = null;
window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); installEvt = e; if (state.ready && !state.gate && !isTyping()) softRender(); });
window.addEventListener('appinstalled', function () { installEvt = null; store.set('installed', '1'); if (state.ready) softRender(); });
function canInstall() { return !isStandalone() && store.get('installed') !== '1'; }
function doInstall() {
  if (installEvt) { installEvt.prompt(); installEvt.userChoice.then(function () { installEvt = null; render(); }, function () {}); return; }
  openSheet(t('install'), el('div', null,
    el('div', { class: 'install-steps' }, el('div', { class: 'install-ic' }, el('img', { src: 'icons/icon-192.png', alt: '' })),
      el('p', { class: 'lead', text: isIOS() ? t('installIOS') : t('installAndroid') })),
    isIOS() ? el('p', { class: 'hint', text: t('pushIOS') }) : null,
    el('button', { class: 'btn', type: 'button', text: t('done'), onclick: closeSheet })));
}

/* =========================================================
   Home: bento dashboard
   ========================================================= */
var STATUSES = [['home', '🏠'], ['onway', '🚗'], ['school', '🎒'], ['work', '💼'], ['out', '🛍️'], ['ride', '🙋'], ['busy', '⛔'], ['sleep', '😴']];
function statusEmoji(s) { for (var i = 0; i < STATUSES.length; i++) if (STATUSES[i][0] === s) return STATUSES[i][1]; return '📍'; }
function statusOf(id) {
  var it = itemById('status:' + id);
  if (!it || !it.data || !it.data.at) return null;
  var fresh = Date.now() - Date.parse(it.data.at) < 12 * 3600000;
  return { status: it.data.status, text: it.data.text || '', at: it.data.at, fresh: fresh };
}
function greetText() {
  var h = new Date(Date.now() + 3 * 3600000).getUTCHours();
  var g = h >= 5 && h < 12 ? t('goodMorning') : h >= 12 && h < 17 ? t('goodAfternoon') : h >= 17 && h < 23 ? t('goodEvening') : t('goodNight');
  var m = state.me && memberById(state.me);
  return m ? g + (state.lang === 'ar' ? ' يا ' : ', ') + m.name : g;
}

function viewHub() {
  var kids = [greetWidget()];
  if (canInstall() && store.get('installDismissed') !== '1') kids.push(installWidget());
  var ride = rideAlerts();
  if (ride.length) kids.push(rideWidget(ride));
  kids.push(checkinWidget(), needsWidget(), upcomingWidget(), moneyWidget(), mealWidget(), shopWidget(), choresWidget(), goalsWidget(), chatWidget(), feedWidget());
  return el('div', { class: 'home' }, header(greetText(), false), el('div', { class: 'bento' }, kids));
}

function greetWidget() {
  var today = todayStr();
  var wx = state.wx, w = wx ? wxInfo(wx.code, wx.day) : null;
  var date = new Intl.DateTimeFormat(locale(), { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(today + 'T12:00:00Z'));
  var quick = [
    ['💸', t('aExpense'), function () { openEntry(); }],
    ['📍', t('aCheckin'), openCheckin],
    ['🛒', t('aList'), function () { go('plan/lists'); }],
    ['📅', t('aEvent'), function () { openEvent(null, { date: today }); }],
    ['🗳️', t('aPoll'), function () { openPoll(); }],
    ['🙏', t('aRequest'), function () { openRequest(); }]
  ];
  return widget('today', [2, 4, 3], [
    el('div', { class: 'today-top' },
      el('div', { class: 'today-date' }, el('div', { class: 'today-day', text: date }), el('div', { class: 'today-hijri', text: hijri(today) })),
      w ? el('div', { class: 'today-wx', title: t('weather') },
        el('span', { class: 'wx-e', text: w.e }),
        el('div', null, el('div', { class: 'wx-t num', text: fmtNum(Math.round(wx.temp), 0) + '°' }),
          el('div', { class: 'wx-s', text: w.text + (wx.hi != null ? ' · ' + fmtNum(Math.round(wx.hi), 0) + '° / ' + fmtNum(Math.round(wx.lo), 0) + '°' : '') }),
          el('div', { class: 'wx-s', text: t('riyadh') }))) : null),
    el('div', { class: 'quick' }, quick.map(function (q) {
      return el('button', { class: 'quick-btn', type: 'button', onclick: q[2] }, el('span', { class: 'e', text: q[0] }), el('span', { text: q[1] }));
    }))
  ]);
}

function installWidget() {
  return widget('install-w', [2, 4, 6], el('div', { class: 'install-row' },
    el('img', { src: 'icons/icon-192.png', alt: '', class: 'install-icon' }),
    el('div', { class: 'row-main' }, el('div', { class: 'row-title', text: t('install') }), el('div', { class: 'row-sub', text: isIOS() ? t('installIOS') : t('installAndroid') })),
    el('button', { class: 'btn small', type: 'button', text: t('installBtn'), onclick: doInstall }),
    el('button', { class: 'icon-btn', type: 'button', 'aria-label': t('close'), onclick: function () { store.set('installDismissed', '1'); render(); } }, icon('x'))));
}

function rideAlerts() {
  return activeMembers().filter(function (m) {
    var s = statusOf(m.id);
    return s && s.status === 'ride' && Date.now() - Date.parse(s.at) < 3 * 3600000 && m.id !== state.me;
  });
}
function rideWidget(list) {
  return widget('ride-w', [2, 4, 6], list.map(function (m) {
    var s = statusOf(m.id);
    return el('div', { class: 'ride-row' }, avatar(m.id),
      el('div', { class: 'row-main' }, el('div', { class: 'row-title', text: '🙋 ' + m.name + ' · ' + t('st_ride') }), el('div', { class: 'row-sub', text: (s.text ? s.text + ' · ' : '') + timeAgo(s.at) })),
      el('button', { class: 'btn small', type: 'button', text: t('pickUp'), onclick: function (ev) {
        if (!needMe()) return;
        var b = ev.currentTarget; busy(b, true);
        act('sendMessage', { thread: 'family', text: t('pickUpMsg', { x: m.name }) }).then(function (msg) { mergeMsgs([msg]); busy(b, false); toast(t('checkedIn')); }, function (err) { busy(b, false); toast(errText(err), true); });
      } }));
  }));
}

function checkinWidget() {
  var people = activeMembers();
  return widget('checkins', [2, 4, 3], [
    wHead('📍', t('whereEveryone'), state.me ? t('aCheckin') : null, openCheckin),
    el('div', { class: 'people' }, people.map(function (m) {
      var s = statusOf(m.id), mine = m.id === state.me;
      return el('button', { class: 'person' + (s && s.fresh ? '' : ' stale') + (mine ? ' mine' : ''), type: 'button', onclick: function () { if (mine) openCheckin(); else openPerson(m.id); } },
        el('span', { class: 'person-av' }, avatar(m.id), s ? el('span', { class: 'person-st', text: statusEmoji(s.status) }) : null),
        el('span', { class: 'person-name', text: m.name }),
        el('span', { class: 'person-line', text: s ? (s.status === 'custom' ? s.text || t('st_custom') : t('st_' + s.status)) : t('statusNone') }),
        s ? el('span', { class: 'person-ago', text: timeAgo(s.at) }) : null);
    })),
    state.me ? el('div', { class: 'chips st-chips' }, STATUSES.slice(0, 6).map(function (st) {
      var cur = statusOf(state.me);
      return el('button', { class: 'chip plain', type: 'button', 'aria-pressed': String(!!(cur && cur.fresh && cur.status === st[0])), onclick: function (ev) { quickCheckin(st[0], '', ev.currentTarget); } },
        el('span', { class: 'e', text: st[1] }), el('span', { text: t('st_' + st[0]) }));
    })) : null
  ]);
}
function quickCheckin(status, text, btn) {
  if (!needMe()) return Promise.resolve();
  if (btn) busy(btn, true);
  return act('checkIn', { status: status, text: text || '' }).then(function (it) {
    upsertItem(it); saveSnapSoon(); toast(t('checkedIn')); closeSheet(); softRender();
  }, function (err) { if (btn) busy(btn, false); toast(errText(err), true); });
}
function openCheckin() {
  if (!needMe()) return;
  var pick = (statusOf(state.me) || {}).status || '';
  var note = el('input', { class: 'input', id: 'ci-note', maxlength: '140', placeholder: t('checkinText'), autocomplete: 'off' });
  var grid = el('div', { class: 'st-grid' });
  function draw() {
    grid.replaceChildren.apply(grid, STATUSES.map(function (st) {
      return el('button', { class: 'cat-btn', type: 'button', 'aria-pressed': String(pick === st[0]), onclick: function () { pick = st[0]; draw(); } },
        el('span', { class: 'e', text: st[1] }), el('span', { text: t('st_' + st[0]) }));
    }));
  }
  draw();
  var btn = el('button', { class: 'btn', type: 'button', text: t('send'), onclick: function () {
    if (!pick && !note.value.trim()) { toast(t('err_EMPTY'), true); return; }
    quickCheckin(pick || 'custom', note.value.trim(), btn);
  } });
  openSheet(t('whereEveryone'), el('div', null, grid, field(t('checkinText'), note, 'ci-note'), btn));
}

/* ---------- what is waiting for me ---------- */
function needsList() {
  if (!state.me) return [];
  var out = [];
  items('request').forEach(function (it) { if (it.data.to === state.me && it.data.status === 'pending') out.push({ kind: 'request', it: it, at: it.createdAt }); });
  items('poll').forEach(function (it) { if (!it.data.closed && !(it.data.votes || {})[state.me]) out.push({ kind: 'poll', it: it, at: it.createdAt }); });
  var today = todayStr();
  items('chore').forEach(function (it) {
    var d = it.data, mem = d.members || [];
    if (mem.length && mem[(Number(d.turn) || 0) % mem.length] === state.me && d.next && d.next <= today) out.push({ kind: 'chore', it: it, at: d.next });
  });
  return out.sort(function (a, b) { return a.at < b.at ? 1 : -1; });
}
function needsMeCount() { return needsList().length; }
function needsWidget() {
  var list = needsList();
  return widget('needs', [2, 2, 2], [
    wHead('✨', t('needsYou'), list.length ? t('seeAll') : null, function () { go('talk/requests'); }),
    list.length ? el('div', { class: 'list' }, list.slice(0, 5).map(needRow)) : emptyLine(t('nothingForYou'))
  ]);
}
function needRow(n) {
  var it = n.it, d = it.data;
  if (n.kind === 'request') {
    return el('div', { class: 'need' }, avatar(d.from, 'sm'),
      el('div', { class: 'row-main' }, el('div', { class: 'row-title wrap2', text: requestLine(it, true) }), d.note ? el('div', { class: 'row-sub', text: d.note }) : el('div', { class: 'row-sub', text: timeAgo(it.createdAt) })),
      el('div', { class: 'need-act' },
        el('button', { class: 'mini good', type: 'button', 'aria-label': t('approve'), onclick: function () { openDecide(it, 'approved'); } }, icon('check')),
        el('button', { class: 'mini bad', type: 'button', 'aria-label': t('decline'), onclick: function () { openDecide(it, 'declined'); } }, icon('x'))));
  }
  if (n.kind === 'poll') {
    return el('button', { class: 'need row-btn', type: 'button', onclick: function () { go('talk/votes/' + it.id); } }, el('span', { class: 'cat-tile sm', text: '🗳️' }),
      el('div', { class: 'row-main' }, el('div', { class: 'row-title', text: d.question }), el('div', { class: 'row-sub', text: memberName(it.createdBy) + ' · ' + timeAgo(it.createdAt) })),
      el('span', { class: 'pill tint', text: t('vote') }));
  }
  return el('div', { class: 'need' }, el('span', { class: 'cat-tile sm', text: d.emoji || '🧹' }),
    el('div', { class: 'row-main' }, el('div', { class: 'row-title', text: d.title }), el('div', { class: 'row-sub', text: d.next < todayStr() ? t('overdue') : t('yourTurn') })),
    el('button', { class: 'btn small', type: 'button', text: t('done'), onclick: function (ev) { markChore(it, ev.currentTarget); } }));
}

function upcomingWidget() {
  var today = todayStr(), list = occurrences(today, dateOffset(today, 14)).slice(0, 5);
  return widget('upcoming', [2, 2, 2], [
    wHead('📅', t('upcoming'), t('calendar'), function () { go('plan/cal'); }),
    list.length ? el('div', { class: 'list' }, list.map(occRow)) : emptyLine(t('nothingUpcoming'))
  ]);
}

function moneyWidget() {
  var ym = todayStr().slice(0, 7), spent = sum(outs(ym)), budget = state.budgets.total || 0;
  var pct = budget ? Math.min(100, spent / budget * 100) : 0, over = budget && spent > budget;
  return widget('money-w tap', [1, 2, 2], el('button', { class: 'w-tap', type: 'button', onclick: function () { go('money'); } },
    wHead('💳', t('money')),
    el('div', { class: 'big num', dir: 'auto', text: money(spent, { whole: true }) }),
    el('div', { class: 'w-sub', text: t('spentIn', { m: monthName(ym) }) }),
    budget ? el('div', { class: 'bar' + (over ? ' over' : '') }, el('i', { style: 'width:' + pct.toFixed(1) + '%' })) : null,
    budget ? el('div', { class: 'w-sub num', dir: 'auto', text: over ? '−' + money(spent - budget, { whole: true }) : money(budget - spent, { whole: true }) + ' ' + (state.lang === 'ar' ? 'متبقي' : 'left') }) : null));
}

function mealWidget() {
  var today = todayStr(), lunch = mealFor(today, 'lunch'), dinner = mealFor(today, 'dinner');
  return widget('meal-w tap', [1, 2, 2], el('button', { class: 'w-tap', type: 'button', onclick: function () { go('plan/meals'); } },
    wHead('🍲', t('dinnerTonight')),
    dinner ? el('div', { class: 'big', text: dinner.data.dish }) : el('div', { class: 'w-sub', text: t('noMealPlanned') }),
    dinner && dinner.data.cook ? el('div', { class: 'w-sub', text: t('cook') + ': ' + memberName(dinner.data.cook) }) : null,
    lunch ? el('div', { class: 'w-sub', text: t('lunch') + ': ' + lunch.data.dish }) : null));
}

function shopWidget() {
  var open = listItems('shop').filter(function (x) { return !x.data.done; });
  var input = el('input', { class: 'input slim', placeholder: t('addItem'), maxlength: '80', 'aria-label': t('addItem'), autocomplete: 'off',
    onkeydown: function (e) { if (e.key === 'Enter' && input.value.trim()) { addListItem('shop', input.value.trim()).then(function () { input.value = ''; render(); }); } } });
  return widget('shop-w', [2, 2, 2], [
    wHead('🛒', t('shopping'), t('seeAll'), function () { go('plan/lists'); }),
    open.length ? el('div', { class: 'checklist' }, open.slice(0, 6).map(function (x) { return listRow(x, false); })) : emptyLine(t('listEmpty')),
    open.length > 6 ? el('div', { class: 'w-sub', text: '+' + fmtNum(open.length - 6, 0) }) : null,
    input
  ]);
}

function choresWidget() {
  var list = items('chore').slice().sort(function (a, b) { return (a.data.next || '') < (b.data.next || '') ? -1 : 1; });
  return widget('chores-w', [1, 2, 2], [
    wHead('🧹', t('chores'), null),
    list.length ? el('div', { class: 'mini-list' }, list.slice(0, 4).map(function (it) {
      var d = it.data, who = (d.members || [])[(Number(d.turn) || 0) % Math.max(1, (d.members || []).length)];
      return el('button', { class: 'mini-row', type: 'button', onclick: function () { go('plan/chores'); } },
        el('span', { class: 'e', text: d.emoji || '🧹' }), el('span', { class: 'mini-title', text: d.title }), who ? avatar(who, 'sm') : null);
    })) : emptyLine(t('noChores'))
  ]);
}

function goalsWidget() {
  var list = items('goal');
  return widget('goals-w', [1, 2, 2], [
    wHead('🎯', t('goals'), null),
    list.length ? el('div', { class: 'mini-list' }, list.slice(0, 3).map(function (it) {
      var g = goalNumbers(it);
      return el('button', { class: 'goal-mini', type: 'button', onclick: function () { go('plan/goals'); } },
        el('div', { class: 'mini-title', text: (it.data.emoji || '🎯') + ' ' + it.data.title }),
        el('div', { class: 'bar good' }, el('i', { style: 'width:' + g.pct.toFixed(1) + '%' })),
        el('div', { class: 'w-sub num', dir: 'auto', text: fmtNum(Math.round(g.pct), 0) + '%' }));
    })) : emptyLine(t('noGoals'))
  ]);
}

function chatWidget() {
  var msgs = state.msgs.filter(function (m) { return m.thread === 'family' && !m.deleted && (m.text || m.blob); }).slice(-3);
  var unread = unreadIn('family');
  return widget('chat-w tap', [2, 2, 4], el('button', { class: 'w-tap', type: 'button', onclick: function () { go('talk'); } },
    wHead('💬', t('latestChat'), unread ? t('newMessages', { n: fmtNum(unread, 0) }) : null),
    msgs.length ? el('div', { class: 'chat-peek' }, msgs.map(function (m) {
      return el('div', { class: 'peek' }, avatar(m.memberId, 'sm'), el('div', { class: 'peek-b' }, el('b', { text: memberName(m.memberId) }), el('span', { text: m.text || '📷 ' + t('photo') })), el('span', { class: 'row-time', text: timeAgo(m.createdAt) }));
    })) : emptyLine(t('chatEmpty'))));
}

function feedWidget() {
  // One line per event: a chat message that was both a mention and a plain alert shows once.
  var seen = {}, list = state.feed.filter(function (f) { var k = f.at.slice(0, 19) + '|' + f.body + '|' + f.title.replace(/^📣\s*/, ''); if (seen[k]) return false; seen[k] = 1; return true; }).slice(0, 6);
  return widget('feed-w', [2, 4, 2], [
    wHead('🔔', t('activityFeed'), list.length ? t('seeAll') : null, openFeed),
    list.length ? el('div', { class: 'list' }, list.map(feedRow)) : emptyLine(t('noFeed'))
  ]);
}

/* ---------- the + menu ---------- */
function openAdd() {
  function tile(e, label, fn) { return el('button', { class: 'add-tile', type: 'button', onclick: function () { closeSheet(); fn(); } }, el('span', { class: 'e', text: e }), el('span', { text: label })); }
  var today = todayStr();
  openSheet(t('addWhat'), el('div', null,
    el('div', { class: 'eyebrow', text: t('money') }),
    el('div', { class: 'add-grid' },
      tile('💸', t('aExpense'), function () { openEntry(); }),
      tile('💰', t('aIncome'), function () { openEntry(null, { type: 'in' }); }),
      tile('🔁', t('aTransfer'), function () { openEntry(null, { type: 'move' }); }),
      tile('🙏', t('aRequest'), function () { openRequest(); })),
    el('div', { class: 'eyebrow', text: t('plan') }),
    el('div', { class: 'add-grid' },
      tile('📅', t('aEvent'), function () { openEvent(null, { date: today }); }),
      tile('🧾', t('aBill'), function () { openEvent(null, { kind: 'bill', date: today, repeat: 'monthly' }); }),
      tile('🪪', t('aRenewal'), function () { openEvent(null, { kind: 'renewal', date: today }); }),
      tile('🛒', t('aList'), function () { go('plan/lists'); setTimeout(function () { var i = document.getElementById('list-add'); if (i) i.focus(); }, 120); }),
      tile('🧹', t('aChore'), function () { openChore(); }),
      tile('🍲', t('aMeal'), function () { openMeal(null, { date: today, slot: 'dinner' }); }),
      tile('🎯', t('aGoal'), function () { openGoal(); })),
    el('div', { class: 'eyebrow', text: t('talk') }),
    el('div', { class: 'add-grid' },
      tile('💬', t('aMessage'), function () { go('talk'); }),
      tile('🗳️', t('aPoll'), function () { openPoll(); }),
      tile('📍', t('aCheckin'), openCheckin))));
}

/* =========================================================
   Talk: family chat, discussion threads, requests, votes
   ========================================================= */
var chatUI = { root: null, thread: 'family', listEl: null, threadsEl: null, input: null, replyTo: '', drafts: {}, forceBottom: false,
  update: function () { drawMessages(); drawThreads(); drawTalkSeg(); },
  afterMount: function () { var go2 = function () { scrollBottom(); }; if (window.requestAnimationFrame) requestAnimationFrame(function () { requestAnimationFrame(go2); }); else setTimeout(go2, 30); } };
var REACTS = ['👍', '❤️', '😂', '😮', '😢', '🙏'];

function talkCounts() {
  var me = state.me;
  return {
    req: items('request').filter(function (r) { return r.data.to === me && r.data.status === 'pending'; }).length,
    vote: items('poll').filter(function (p) { return !p.data.closed && me && !(p.data.votes || {})[me]; }).length,
    chat: unreadTotal()
  };
}
var talkSegEl = null;
function drawTalkSeg() {
  if (!talkSegEl) return;
  var c = talkCounts(), mode = state.sub === 'requests' ? 'requests' : state.sub === 'votes' ? 'votes' : 'chat';
  function b(id, label, n) {
    return el('button', { type: 'button', role: 'tab', 'aria-pressed': String(mode === id), 'aria-selected': String(mode === id), onclick: function () { go(id === 'chat' ? 'talk' : 'talk/' + id); } },
      label, n ? el('b', { class: 'badge inline', text: String(n) }) : null);
  }
  talkSegEl.replaceChildren(b('chat', t('chat'), c.chat), b('requests', t('requests'), c.req), b('votes', t('votes'), c.vote));
}
function viewTalk() {
  talkSegEl = el('div', { class: 'seg talk-seg', role: 'tablist' });
  drawTalkSeg();
  var top = [header(t('talk'), false), talkSegEl];
  if (state.sub === 'requests') return el('div', { class: 'talk' }, top, viewRequests());
  if (state.sub === 'votes') return el('div', { class: 'talk' }, top, viewVotes());
  return el('div', { class: 'talk chat-view' }, top, viewChat(state.sub || 'family'));
}

/* ---------- threads ---------- */
function expenseById(id) { for (var i = 0; i < state.expenses.length; i++) if (state.expenses[i].id === id) return state.expenses[i]; return null; }
function msgById(id) { for (var i = 0; i < state.msgs.length; i++) if (state.msgs[i].id === id) return state.msgs[i]; return null; }
function threadInfo(th) {
  if (th === 'family') return { title: t('familyRoom'), emoji: '🏠' };
  var i = th.indexOf(':'), kind = th.slice(0, i), id = th.slice(i + 1), it = itemById(id);
  if (kind === 'exp') { var e = expenseById(id); return { title: e ? (e.place || catLabel(e.category)) + ' · ' + money(e.amount, { cur: e.currency }) : t('thread_exp'), emoji: e ? catEmoji(e.category) : '🧾', ref: { type: 'expense', id: id } }; }
  if (kind === 'req') return { title: it ? (it.data.title || requestLine(it)) : t('thread_req'), emoji: '🙏', ref: { type: 'request', id: id } };
  if (kind === 'poll') return { title: it ? it.data.question : t('thread_poll'), emoji: '🗳️', ref: { type: 'poll', id: id } };
  if (kind === 'evt') return { title: it ? it.data.title : t('thread_evt'), emoji: '📅', ref: { type: 'event', id: id } };
  if (kind === 'goal') return { title: it ? it.data.title : t('thread_goal'), emoji: '🎯', ref: { type: 'goal', id: id } };
  return { title: th, emoji: '💬' };
}
function threadCount(th) { return state.msgs.filter(function (m) { return m.thread === th && !m.deleted; }).length; }
function threadList() {
  var last = {};
  state.msgs.forEach(function (m) { if (m.thread !== 'family' && (!last[m.thread] || m.createdAt > last[m.thread])) last[m.thread] = m.createdAt; });
  var list = Object.keys(last).sort(function (a, b) { return last[a] < last[b] ? 1 : -1; });
  if (chatUI.thread !== 'family' && list.indexOf(chatUI.thread) < 0) list.unshift(chatUI.thread);
  return ['family'].concat(list);
}
function drawThreads() {
  if (!chatUI.threadsEl) return;
  var seen = seenMap();
  chatUI.threadsEl.replaceChildren.apply(chatUI.threadsEl, threadList().map(function (th) {
    var info = threadInfo(th), n = unreadIn(th, seen), on = th === chatUI.thread;
    var lastMsg = null; state.msgs.forEach(function (m) { if (m.thread === th && !m.deleted) lastMsg = m; });
    return el('button', { class: 'thread' + (on ? ' on' : ''), type: 'button', 'aria-current': on ? 'true' : null, onclick: function () { go(th === 'family' ? 'talk' : 'talk/' + encodeURIComponent(th)); } },
      el('span', { class: 'thread-e', text: info.emoji }),
      el('span', { class: 'thread-main' }, el('span', { class: 'thread-t', text: info.title }),
        lastMsg ? el('span', { class: 'thread-last', text: memberName(lastMsg.memberId) + ': ' + (lastMsg.text || '📷') }) : null),
      n ? el('b', { class: 'badge inline', text: String(n) }) : null);
  }));
}
function discussBtn(th) {
  var n = threadCount(th);
  return el('button', { class: 'chip plain discuss', type: 'button', onclick: function () { closeSheet(); go('talk/' + encodeURIComponent(th)); } },
    el('span', { class: 'e', text: '💬' }), el('span', { text: t('discuss') + (n ? ' · ' + fmtNum(n, 0) : '') }));
}

/* ---------- conversation ---------- */
function viewChat(th) {
  chatUI.thread = th;
  chatUI.threadsEl = el('nav', { class: 'threads', 'aria-label': t('threads') });
  chatUI.listEl = el('div', { class: 'msgs', role: 'log', 'aria-live': 'polite' });
  var info = threadInfo(th);
  var ctx = th !== 'family' ? el('div', { class: 'thread-head' },
    el('button', { class: 'chip plain', type: 'button', onclick: function () { go('talk'); } }, el('span', { class: 'flip', style: 'display:grid' }, icon('left')), el('span', { text: t('familyRoom') })),
    info.ref ? refCard(info.ref) : el('h2', { text: info.title })) : null;
  var conv = el('div', { class: 'conv' }, ctx, chatUI.listEl, composer());
  chatUI.root = el('div', { class: 'chat-layout' }, chatUI.threadsEl, conv);
  drawThreads(); drawMessages();
  return chatUI.root;
}
function dayHead(ds) {
  var today = todayStr();
  if (ds === today) return t('today');
  if (ds === dateOffset(today, -1)) return t('yesterday');
  return dayLabel(ds);
}
function isNearBottom() { return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 260; }
function scrollBottom() { window.scrollTo(0, document.documentElement.scrollHeight); }
function drawMessages() {
  if (!chatUI.listEl) return;
  var th = chatUI.thread, near = isNearBottom();
  var list = state.msgs.filter(function (m) { return m.thread === th; });
  var kids = [], lastDay = '', prev = null;
  if (!list.length) kids.push(el('div', { class: 'chat-empty' }, el('div', { class: 'e', text: '👋' }), el('p', { text: t('chatEmpty') })));
  list.forEach(function (m) {
    var day = riyadhDate(m.createdAt);
    if (day !== lastDay) { kids.push(el('div', { class: 'day-sep' }, el('span', { text: dayHead(day) }))); lastDay = day; prev = null; }
    var cont = !!(prev && prev.memberId === m.memberId && !prev.ref && !m.ref && Date.parse(m.createdAt) - Date.parse(prev.createdAt) < 5 * 60000);
    kids.push(msgEl(m, cont));
    prev = m;
  });
  chatUI.listEl.replaceChildren.apply(chatUI.listEl, kids);
  if (near || chatUI.forceBottom) { chatUI.forceBottom = false; scrollBottom(); }
  if (document.visibilityState === 'visible') { markSeen(th); renderTabbar(); updateBadge(); }
}
// Direction from the first strong letter, skipping @mentions, so "@سارة can you…" still reads left to right.
function textDir(s) {
  var plain = String(s).replace(/@\S+/g, ' '), m = plain.match(/[A-Za-z\u00C0-\u024F\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/);
  if (!m) return 'auto';
  return /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/.test(m[0]) ? 'rtl' : 'ltr';
}
function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
function richText(s) {
  var names = state.members.map(function (m) { return m.name; }).filter(Boolean).sort(function (a, b) { return b.length - a.length; }).map(escRe);
  var re = new RegExp('(https?:\\/\\/[^\\s<>"]+' + (names.length ? '|@(?:' + names.join('|') + ')' : '') + ')', 'g');
  var out = [], last = 0, m;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    var tok = m[0];
    if (tok.charAt(0) === '@') out.push(el('b', { class: 'mention' + (state.me && memberById(state.me) && tok.slice(1) === memberById(state.me).name ? ' me' : ''), text: tok }));
    else out.push(el('a', { href: tok, target: '_blank', rel: 'noopener noreferrer', text: tok.length > 48 ? tok.slice(0, 45) + '…' : tok }));
    last = re.lastIndex;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}
function msgEl(m, cont) {
  var mine = m.memberId === state.me;
  if (m.ref && !m.text && !m.blob) return el('div', { class: 'msg card-msg', id: 'm-' + m.id }, refCard(m.ref, m));
  var kids = [];
  if (!mine && !cont) kids.push(el('div', { class: 'msg-name', style: 'color:' + memberColor(m.memberId), text: memberName(m.memberId) }));
  if (m.replyTo) {
    var r = msgById(m.replyTo);
    if (r) kids.push(el('button', { class: 'quote', type: 'button', onclick: function (ev) { ev.stopPropagation(); jumpTo(r.id); } },
      el('b', { text: memberName(r.memberId) }), el('span', { text: r.deleted ? t('deletedMsg') : (r.text || '📷 ' + t('photo')) })));
  }
  if (m.deleted) kids.push(el('div', { class: 'msg-text deleted', text: t('deletedMsg') }));
  else {
    if (m.blob) kids.push(blobImg(m.blob, 'msg-photo'));
    if (m.text) kids.push(el('div', { class: 'msg-text', dir: textDir(m.text) }, richText(m.text)));
  }
  kids.push(el('span', { class: 'msg-time', text: (m.failed ? '⚠️ ' : '') + clockTime(m.createdAt) + (m.pending ? ' · …' : '') }));
  var wrap;
  var bubble = el('div', { class: 'bubble', tabindex: '0', onclick: function (ev) { if (ev.target.closest('a,.quote,img')) return; toggleActions(m, wrap); },
    onkeydown: function (ev) { if (ev.key === 'Enter') toggleActions(m, wrap); } }, kids);
  wrap = el('div', { class: 'msg' + (mine ? ' mine' : '') + (cont ? ' cont' : '') + (m.pending ? ' pending' : '') + (m.failed ? ' failed' : ''), id: 'm-' + m.id },
    !mine ? (cont ? el('span', { class: 'av-space' }) : avatar(m.memberId, 'sm')) : null,
    el('div', { class: 'msg-col' }, bubble, reactionsEl(m)));
  return wrap;
}
function reactionsEl(m) {
  var r = m.reactions || {}, keys = Object.keys(r).filter(function (k) { return r[k] && r[k].length; });
  if (!keys.length) return null;
  return el('div', { class: 'reacts' }, keys.map(function (k) {
    var on = r[k].indexOf(state.me) >= 0;
    return el('button', { class: 'react' + (on ? ' on' : ''), type: 'button', title: r[k].map(memberName).join(', '), onclick: function () { react(m, k); } }, k + ' ' + fmtNum(r[k].length, 0));
  }));
}
function jumpTo(id) {
  var n = document.getElementById('m-' + id);
  if (n) { n.scrollIntoView({ block: 'center', behavior: 'smooth' }); n.classList.add('flash'); setTimeout(function () { n.classList.remove('flash'); }, 1600); }
}
function toggleActions(m, wrap) {
  var open = chatUI.listEl.querySelector('.msg-actions');
  var same = open && open.getAttribute('data-for') === m.id;
  if (open) open.remove();
  if (same || m.deleted || m.pending) return;
  var mine = m.memberId === state.me;
  var bar = el('div', { class: 'msg-actions', 'data-for': m.id },
    m.failed ? null : el('div', { class: 'react-pick' }, REACTS.map(function (e) { return el('button', { type: 'button', text: e, 'aria-label': e, onclick: function () { bar.remove(); react(m, e); } }); })),
    el('div', { class: 'act-row' },
      m.failed ? el('button', { type: 'button', onclick: function () { bar.remove(); retrySend(m); } }, icon('send'), el('span', { text: t('send') })) : null,
      m.failed ? null : el('button', { type: 'button', onclick: function () { bar.remove(); startReply(m); } }, icon('reply'), el('span', { text: t('reply') })),
      m.text ? el('button', { type: 'button', onclick: function () { bar.remove(); copyText(m.text); } }, icon('copy'), el('span', { text: t('copy') })) : null,
      mine || m.failed ? el('button', { type: 'button', class: 'danger', onclick: function () { bar.remove(); removeMsg(m); } }, icon('trash'), el('span', { text: t('deleteMsg') })) : null));
  wrap.querySelector('.msg-col').appendChild(bar);
}
function copyText(s) {
  var done = function () { toast(t('copied')); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(done, function () {});
  else { var ta = el('textarea', { style: 'position:fixed;opacity:0' }); ta.value = s; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) { /* ignore */ } ta.remove(); }
}
function react(m, emoji) {
  if (!needMe() || String(m.id).indexOf('tmp-') === 0) return;
  var r = m.reactions = m.reactions || {}, list = (r[emoji] || []).slice(), i = list.indexOf(state.me);
  if (i >= 0) list.splice(i, 1); else list.push(state.me);
  if (list.length) r[emoji] = list; else delete r[emoji];
  drawMessages();
  call('reactMessage', { memberId: state.me, id: m.id, emoji: emoji }).then(function (res) { var cur = msgById(m.id); if (cur) cur.reactions = res.reactions; drawMessages(); }, function (err) { toast(errText(err), true); });
}
function removeMsg(m) {
  if (m.failed) { state.msgs = state.msgs.filter(function (x) { return x.id !== m.id; }); drawMessages(); return; }
  call('deleteMessage', { memberId: state.me, id: m.id }).then(function () { var cur = msgById(m.id) || m; cur.deleted = true; cur.text = ''; cur.blob = ''; drawMessages(); toast(t('deletedMsg')); }, function (err) { toast(errText(err), true); });
}
function startReply(m) {
  chatUI.replyTo = m.id; drawReply();
  if (chatUI.input) chatUI.input.focus();
}
var replyEl = null, mentionEl = null;
function drawReply() {
  if (!replyEl) return;
  var m = chatUI.replyTo ? msgById(chatUI.replyTo) : null;
  replyEl.hidden = !m;
  if (!m) { replyEl.replaceChildren(); return; }
  replyEl.replaceChildren(el('div', { class: 'quote static' }, el('b', { text: t('replyingTo', { x: memberName(m.memberId) }) }), el('span', { text: m.text || '📷 ' + t('photo') })),
    el('button', { class: 'icon-btn', type: 'button', 'aria-label': t('close'), onclick: function () { chatUI.replyTo = ''; drawReply(); } }, icon('x')));
}
function coarse() { return window.matchMedia && window.matchMedia('(pointer: coarse)').matches; }
function composer() {
  var th = chatUI.thread;
  var ta = el('textarea', { class: 'compose-in', rows: '1', maxlength: '2000', dir: 'auto', placeholder: t('saySomething'), 'aria-label': t('saySomething') });
  ta.value = chatUI.drafts[th] || '';
  chatUI.input = ta;
  replyEl = el('div', { class: 'reply-bar', hidden: true });
  mentionEl = el('div', { class: 'chips mention-bar', hidden: true });
  var fileIn = el('input', { type: 'file', accept: 'image/*', hidden: true, onchange: function () { var f = fileIn.files && fileIn.files[0]; fileIn.value = ''; if (f) sendPhoto(f); } });
  function size() { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 150) + 'px'; }
  function mentions() {
    var before = ta.value.slice(0, ta.selectionStart), mm = before.match(/@([^\s@]*)$/);
    if (!mm) { mentionEl.hidden = true; return; }
    var q = mm[1].toLowerCase();
    var list = activeMembers().filter(function (m) { return m.id !== state.me && m.name.toLowerCase().indexOf(q) === 0; });
    mentionEl.hidden = !list.length;
    mentionEl.replaceChildren.apply(mentionEl, list.map(function (m) {
      return el('button', { class: 'chip plain', type: 'button', onclick: function () {
        var start = before.length - mm[0].length;
        ta.value = ta.value.slice(0, start) + '@' + m.name + ' ' + ta.value.slice(ta.selectionStart);
        mentionEl.hidden = true; ta.focus(); size();
      } }, avatar(m.id, 'xs'), el('span', { text: m.name }));
    }));
  }
  ta.addEventListener('input', function () { chatUI.drafts[th] = ta.value; size(); mentions(); });
  ta.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && !coarse()) { e.preventDefault(); submit(); }
  });
  function submit() {
    var text = ta.value.trim();
    if (!text) return;
    ta.value = ''; chatUI.drafts[th] = ''; size(); mentionEl.hidden = true;
    sendChat(text, '');
  }
  setTimeout(size, 0);
  drawReply();
  return el('div', { class: 'composer' }, replyEl, mentionEl,
    el('div', { class: 'compose-row' },
      el('button', { class: 'round-btn', type: 'button', 'aria-label': t('sendPhoto'), onclick: function () { if (needMe()) fileIn.click(); } }, icon('image')),
      ta,
      el('button', { class: 'round-btn send', type: 'button', 'aria-label': t('send'), onclick: submit }, el('span', { class: 'flip', style: 'display:grid' }, icon('send')))),
    fileIn);
}
function sendChat(text, blob, localUrl) {
  if (!needMe()) return;
  var th = chatUI.thread;
  var tmp = { id: 'tmp-' + Date.now() + Math.random().toString(36).slice(2, 6), thread: th, memberId: state.me, text: text, blob: blob || '', replyTo: chatUI.replyTo || '',
    ref: null, reactions: {}, createdAt: nowIso(), updatedAt: '', deleted: false, pending: true };
  if (localUrl) { tmp.blob = 'local:' + tmp.id; blobMem[tmp.blob] = localUrl; }
  state.msgs.push(tmp);
  chatUI.replyTo = ''; drawReply(); chatUI.forceBottom = true; drawMessages();
  var payload = { thread: th, text: text, blob: blob || '', replyTo: tmp.replyTo, threadTitle: th === 'family' ? '' : threadInfo(th).title };
  tmp._payload = payload;
  return deliver(tmp);
}
function deliver(tmp) {
  return act('sendMessage', tmp._payload).then(function (msg) {
    state.msgs = state.msgs.filter(function (x) { return x.id !== tmp.id; });
    if (tmp.blob && blobMem[tmp.blob] && msg.blob) blobMem[msg.blob] = blobMem[tmp.blob];
    mergeMsgs([msg]); markSeen(tmp.thread); chatUI.forceBottom = true; drawMessages(); drawThreads(); saveSnapSoon();
  }, function (err) {
    tmp.pending = false; tmp.failed = true; drawMessages(); toast(errText(err), true);
  });
}
function retrySend(m) { m.failed = false; m.pending = true; drawMessages(); deliver(m); }
function sendPhoto(file) {
  var th = chatUI.thread;
  compressImage(file, 1280, 0.8).then(function (img) {
    var tmp = { id: 'tmp-' + Date.now(), thread: th, memberId: state.me, text: '', blob: 'local:up', replyTo: chatUI.replyTo || '', reactions: {}, createdAt: nowIso(), updatedAt: '', pending: true };
    blobMem['local:up'] = img.url;
    state.msgs.push(tmp); chatUI.forceBottom = true; drawMessages();
    return act('uploadBlob', { mime: img.mime, data: img.data }).then(function (r) {
      state.msgs = state.msgs.filter(function (x) { return x.id !== tmp.id; });
      blobMem[r.id] = img.url; cachePutBlob(r.id, img.url);
      chatUI.thread = th;
      return sendChat('', r.id);
    }, function (err) { state.msgs = state.msgs.filter(function (x) { return x.id !== tmp.id; }); drawMessages(); throw err; });
  }).catch(function (err) { toast(errText(err), true); });
}
// Phone photos are shrunk on the phone before upload: long side 1280 px, JPEG, under ~640 KB.
function compressImage(file, maxSide, quality) {
  return new Promise(function (resolve, reject) {
    var reader = new FileReader();
    reader.onerror = function () { reject(new Error('INVALID_PHOTO')); };
    reader.onload = function () {
      var img = new Image();
      img.onerror = function () { reject(new Error('INVALID_PHOTO')); };
      img.onload = function () {
        var scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
        var c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(img.naturalWidth * scale)); c.height = Math.max(1, Math.round(img.naturalHeight * scale));
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        var q = quality, url = c.toDataURL('image/jpeg', q);
        while (url.length > 860000 && q > 0.35) { q -= 0.1; url = c.toDataURL('image/jpeg', q); }
        if (url.length > 880000) { reject(new Error('INVALID_PHOTO')); return; }
        resolve({ url: url, mime: 'image/jpeg', data: url.slice(url.indexOf(',') + 1) });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

/* ---------- photos: memory, then the Cache API, then the server ---------- */
var blobMem = {}, blobWait = {};
function blobKey(id) { return location.origin + location.pathname.replace(/[^/]*$/, '') + '__blob/' + id; }
function cachePutBlob(id, url) {
  try { if (window.caches) caches.open('hub-blobs').then(function (c) { return c.put(blobKey(id), new Response(url)); }).catch(function () {}); } catch (e) { /* optional */ }
}
function cacheGetBlob(id) {
  try {
    if (!window.caches) return Promise.resolve(null);
    return caches.open('hub-blobs').then(function (c) { return c.match(blobKey(id)); }).then(function (r) { return r ? r.text() : null; }).catch(function () { return null; });
  } catch (e) { return Promise.resolve(null); }
}
function getBlobUrl(id) {
  if (blobMem[id]) return Promise.resolve(blobMem[id]);
  if (blobWait[id]) return blobWait[id];
  blobWait[id] = cacheGetBlob(id).then(function (v) {
    if (v) return v;
    return call('getBlob', { id: id }).then(function (b) { var u = 'data:' + b.mime + ';base64,' + b.data; cachePutBlob(id, u); return u; });
  }).then(function (u) { blobMem[id] = u; delete blobWait[id]; return u; }, function (e) { delete blobWait[id]; throw e; });
  return blobWait[id];
}
function blobImg(id, cls) {
  var img = el('img', { class: (cls || '') + ' loading', alt: t('photo'), onclick: function () { if (img.src) openLightbox(img.src); } });
  getBlobUrl(id).then(function (u) {
    var near = isNearBottom();
    img.src = u; img.classList.remove('loading');
    img.onload = function () { if (near && state.view === 'talk') scrollBottom(); };
  }, function () { img.classList.remove('loading'); img.classList.add('broken'); });
  return img;
}
function openLightbox(src) {
  var box = el('div', { class: 'lightbox', role: 'dialog', 'aria-label': t('photo'), onclick: function () { box.remove(); } }, el('img', { src: src, alt: t('photo') }),
    el('button', { class: 'icon-btn', type: 'button', 'aria-label': t('close') }, icon('x')));
  document.body.appendChild(box);
}

/* ---------- cards that live in chat and threads ---------- */
function refCard(ref) {
  if (ref.type === 'expense') {
    var e = expenseById(ref.id);
    return e ? el('div', { class: 'ref-card' }, entryRow(e)) : el('p', { class: 'w-empty', text: t('thread_exp') });
  }
  var it = itemById(ref.id);
  if (!it) return el('p', { class: 'w-empty', text: '—' });
  if (ref.type === 'poll') return pollCard(it, true);
  if (ref.type === 'request') return reqCard(it, true);
  if (ref.type === 'event') return el('div', { class: 'ref-card' }, occRow({ date: it.data.date, item: it, kind: it.data.kind || 'event', title: it.data.title, time: it.data.time }));
  if (ref.type === 'goal') return el('div', { class: 'ref-card' }, goalCard(it, true));
  return el('span');
}

/* ---------- requests ---------- */
state.reqTab = 'me';
function requestLine(it, forMe) {
  var d = it.data, amt = money(Number(d.amount) || 0, { whole: Number(d.amount) % 1 === 0 });
  if (forMe && d.to === state.me) return d.type === 'money' ? t('asksYou', { a: memberName(d.from), c: amt }) + (d.title ? ' · ' + d.title : '') : t('wantsYou', { a: memberName(d.from), c: d.title || '' });
  if (d.type === 'money') return t('asksFor', { a: memberName(d.from), b: memberName(d.to), c: amt });
  return t('wantsToBuy', { a: memberName(d.from), b: memberName(d.to), c: d.title || '' });
}
function viewRequests() {
  var all = items('request').slice().sort(function (a, b) { return a.createdAt < b.createdAt ? 1 : -1; });
  var tabs = {
    me: all.filter(function (r) { return r.data.to === state.me && r.data.status === 'pending'; }),
    mine: all.filter(function (r) { return r.data.from === state.me && (r.data.status === 'pending' || r.data.status === 'approved'); }),
    all: all.filter(function (r) { return r.data.status !== 'pending' && !(r.data.from === state.me && r.data.status === 'approved'); })
  };
  if (state.arg) { var hit = itemById(state.arg); if (hit) state.reqTab = tabs.me.indexOf(hit) >= 0 ? 'me' : tabs.mine.indexOf(hit) >= 0 ? 'mine' : 'all'; }
  var list = tabs[state.reqTab] || [];
  var view = el('div', { class: 'stack' },
    el('div', { class: 'row-between' },
      el('div', { class: 'chips' }, [['me', t('toMe')], ['mine', t('fromMe')], ['all', t('history')]].map(function (x) {
        return el('button', { class: 'chip plain', type: 'button', 'aria-pressed': String(state.reqTab === x[0]), onclick: function () { state.reqTab = x[0]; state.arg = ''; render(); } },
          el('span', { text: x[1] }), tabs[x[0]].length && x[0] !== 'all' ? el('b', { class: 'badge inline', text: String(tabs[x[0]].length) }) : null);
      })),
      el('button', { class: 'btn small', type: 'button', onclick: function () { openRequest(); } }, '+ ' + t('newRequest'))),
    list.length ? el('div', { class: 'card-grid' }, list.map(function (r) { return reqCard(r, false); })) : el('div', { class: 'card empty-card' }, el('div', { class: 'e', text: '🙏' }), el('p', { text: t('noRequests') })));
  flashArg();
  return view;
}
function flashArg() {
  var id = takeArg();
  if (!id) return;
  setTimeout(function () { var n = document.getElementById('i-' + id); if (n) { n.scrollIntoView({ block: 'center', behavior: 'smooth' }); n.classList.add('flash'); setTimeout(function () { n.classList.remove('flash'); }, 1800); } }, 120);
}
function reqCard(it, compact, bare) {
  var d = it.data, st = d.status || 'pending', toMe = d.to === state.me && !bare, fromMe = d.from === state.me && !bare;
  var acts = [];
  if (toMe && st === 'pending') acts.push(
    el('button', { class: 'btn small good', type: 'button', onclick: function () { openDecide(it, 'approved'); } }, t('approve')),
    el('button', { class: 'btn small secondary', type: 'button', onclick: function () { openDecide(it, 'declined'); } }, t('decline')));
  if (fromMe && d.type === 'purchase' && st === 'approved') acts.push(el('button', { class: 'btn small', type: 'button', onclick: function () { boughtIt(it); } }, '🧾 ' + t('boughtIt')));
  if (fromMe && st === 'pending' && !compact) acts.push(el('button', { class: 'link danger-link', type: 'button', text: t('cancelReq'), onclick: function (ev) {
    var b = ev.currentTarget; busy(b, true);
    deleteItem(it.id).then(function () { render(); }, function (err) { busy(b, false); toast(errText(err), true); });
  } }));
  if (!compact) acts.push(discussBtn('req:' + it.id));
  return el('div', { class: 'req-card' + (compact ? ' compact' : ' card'), id: 'i-' + it.id },
    el('div', { class: 'req-top' }, avatar(d.from, 'sm'), el('span', { class: 'req-arrow flip', text: '→' }), avatar(d.to, 'sm'),
      el('span', { class: 'req-type', text: d.type === 'money' ? '💸 ' + t('reqMoney') : '🛍️ ' + t('reqPurchase') }), pill(t('r_' + st), 'st-' + st)),
    Number(d.amount) ? el('div', { class: 'req-amt num', dir: 'auto', text: money(Number(d.amount)) }) : null,
    el('div', { class: 'req-title', text: d.title || requestLine(it) }),
    d.note ? el('div', { class: 'req-note', text: d.note }) : null,
    d.decisionNote ? el('div', { class: 'req-note', text: '↳ ' + memberName(d.decidedBy) + ': ' + d.decisionNote }) : null,
    el('div', { class: 'req-foot' }, el('span', { class: 'row-time', text: memberName(d.from) + ' → ' + memberName(d.to) + ' · ' + timeAgo(it.createdAt) }),
      acts.length ? el('div', { class: 'req-acts' }, acts) : null));
}
function openRequest(preset) {
  if (!needMe()) return;
  var d = Object.assign({ type: 'money', to: '', amount: '', title: '', note: '' }, preset || {});
  var who = d.to ? [d.to] : [];
  var typeSeg = el('div', { class: 'seg', role: 'group' });
  function drawType() {
    typeSeg.replaceChildren(
      el('button', { type: 'button', 'aria-pressed': String(d.type === 'money'), text: '💸 ' + t('reqMoney'), onclick: function () { d.type = 'money'; drawType(); } }),
      el('button', { type: 'button', 'aria-pressed': String(d.type === 'purchase'), text: '🛍️ ' + t('reqPurchase'), onclick: function () { d.type = 'purchase'; drawType(); } }));
  }
  drawType();
  var amt = el('input', { class: 'input', id: 'rq-amt', inputmode: 'decimal', autocomplete: 'off', placeholder: '0', value: d.amount ? String(d.amount) : '' });
  var what = el('input', { class: 'input', id: 'rq-title', maxlength: '120', placeholder: t('reqForPh'), value: d.title, autocomplete: 'off' });
  var note = el('input', { class: 'input', id: 'rq-note', maxlength: '300', placeholder: t('decisionNote'), value: d.note, autocomplete: 'off' });
  var errBox = el('div', { class: 'err', role: 'alert' });
  var btn = el('button', { class: 'btn', type: 'button', text: t('send'), onclick: function () {
    errBox.textContent = '';
    var amount = Number(normDigits(amt.value)) || 0;
    if (!who.length) { errBox.textContent = t('needWhoAsk'); return; }
    if (d.type === 'money' && !(amount > 0)) { errBox.textContent = t('needAmount'); amt.focus(); return; }
    if (d.type === 'purchase' && !what.value.trim()) { errBox.textContent = t('needTitle'); what.focus(); return; }
    busy(btn, true);
    saveItem('request', { type: d.type, to: who[0], amount: amount, title: what.value.trim(), note: note.value.trim() }).then(function () {
      closeSheet(); toast(t('checkedIn')); go('talk/requests'); state.reqTab = 'mine'; render();
    }, function (err) { busy(btn, false); errBox.textContent = errText(err); });
  } });
  openSheet(t('newRequest'), el('div', null, typeSeg,
    field(t('askWho'), whoPicker(who, { exclude: [state.me] })),
    field(t('reqFor'), what, 'rq-title'), field(t('amountOpt'), amt, 'rq-amt'), field(t('decisionNote'), note, 'rq-note'), errBox, btn));
}
function openDecide(it, decision) {
  if (!needMe()) return;
  var d = it.data;
  var note = el('input', { class: 'input', id: 'dc-note', maxlength: '300', placeholder: t('decisionNote'), autocomplete: 'off' });
  var errBox = el('div', { class: 'err', role: 'alert' });
  var willLog = decision === 'approved' && d.type === 'money' && Number(d.amount) > 0;
  var btn = el('button', { class: 'btn' + (decision === 'approved' ? ' good' : ' danger'), type: 'button', text: decision === 'approved' ? t('approve') : t('decline'), onclick: function () {
    busy(btn, true);
    act('decideRequest', { id: it.id, decision: decision, note: note.value.trim() }).then(function (r) {
      upsertItem(r.item);
      if (r.expense) { state.expenses.unshift(r.expense); toast(t('transferLogged')); } else toast(t('r_' + r.item.data.status));
      closeSheet(); saveSnapSoon(); render();
    }, function (err) { busy(btn, false); errBox.textContent = errText(err); if (/ALREADY_DECIDED|NOT_FOUND/.test(err.message)) refresh(true); });
  } });
  openSheet(decision === 'approved' ? t('approve') : t('decline'), el('div', null, reqCard(it, true, true),
    willLog ? el('p', { class: 'hint', text: t('willLog', { x: memberName(d.from) }) }) : null,
    field(t('decisionNote'), note, 'dc-note'), errBox, btn));
}
function boughtIt(it) {
  var d = it.data;
  openEntry(null, { type: 'out', amount: Number(d.amount) || '', note: d.title || '', memberId: state.me, onSaved: function (saved) {
    act('completeRequest', { id: it.id, expenseId: saved.id }).then(function (r) { upsertItem(r); render(); }, function (err) { toast(errText(err), true); });
  } });
}

/* ---------- votes ---------- */
function viewVotes() {
  var list = items('poll').slice().sort(function (a, b) {
    if (!!a.data.closed !== !!b.data.closed) return a.data.closed ? 1 : -1;
    return a.createdAt < b.createdAt ? 1 : -1;
  });
  var view = el('div', { class: 'stack' },
    el('div', { class: 'row-between' }, el('div', { class: 'chips' },
      el('button', { class: 'chip plain', type: 'button', onclick: function () { openPoll(dinnerPollPreset()); } }, el('span', { class: 'e', text: '🍽️' }), el('span', { text: t('pollDinner') }))),
      el('button', { class: 'btn small', type: 'button', onclick: function () { openPoll(); } }, '+ ' + t('newPoll'))),
    list.length ? el('div', { class: 'card-grid' }, list.map(function (p) { return pollCard(p, false); })) : el('div', { class: 'card empty-card' }, el('div', { class: 'e', text: '🗳️' }), el('p', { text: t('noPolls') })));
  flashArg();
  return view;
}
function closesLabel(iso) {
  var ds = riyadhDate(iso);
  return (ds === todayStr() ? '' : relDay(ds) + ' ') + clockTime(iso);
}
function pollCard(it, compact) {
  var d = it.data, votes = d.votes || {}, opts = d.options || [], n = opts.length;
  var counts = opts.map(function () { return 0; }), voters = opts.map(function () { return []; });
  Object.keys(votes).forEach(function (k) { (votes[k] || []).forEach(function (i) { if (i < n) { counts[i]++; voters[i].push(k); } }); });
  var total = Object.keys(votes).length, max = Math.max.apply(null, counts.concat([0]));
  var mine = votes[state.me] || [], closed = !!d.closed;
  var foot = [el('span', { class: 'row-time', text: t('votesCount', { n: fmtNum(total, 0) }) + (closed ? ' · ' + t('closed') : d.closes ? ' · ' + t('closesAt') + ' ' + closesLabel(d.closes) : '') })];
  if (!closed && it.createdBy === state.me) foot.push(el('button', { class: 'link', type: 'button', text: t('closeVote'), onclick: function (ev) {
    var b = ev.currentTarget; busy(b, true);
    act('closePoll', { id: it.id }).then(function (r) { upsertItem(r); softRender(); }, function (err) { busy(b, false); toast(errText(err), true); });
  } }));
  if (!compact) foot.push(discussBtn('poll:' + it.id));
  return el('div', { class: 'poll-card' + (compact ? ' compact' : ' card'), id: 'i-' + it.id },
    el('div', { class: 'poll-head' }, avatar(it.createdBy, 'sm'),
      el('div', { class: 'row-main' }, el('div', { class: 'poll-q', text: d.question }),
        el('div', { class: 'row-time', text: memberName(it.createdBy) + ' · ' + timeAgo(it.createdAt) + (d.multi ? ' · ' + t('multiChoice') : '') })),
      closed ? pill(t('closed'), '') : null),
    el('div', { class: 'opts' }, opts.map(function (o, i) {
      var pct = total ? counts[i] / total * 100 : 0, on = mine.indexOf(i) >= 0, win = closed && max > 0 && counts[i] === max;
      return el('button', { class: 'opt' + (on ? ' on' : '') + (win ? ' win' : ''), type: 'button', disabled: closed ? true : null, 'aria-pressed': String(on), onclick: function () { castVote(it, i); } },
        el('i', { class: 'opt-fill', style: 'width:' + pct.toFixed(1) + '%' }),
        el('span', { class: 'opt-check' }, on ? icon('check') : null),
        el('span', { class: 'opt-label', text: o }),
        el('span', { class: 'opt-voters' }, voters[i].slice(0, 4).map(function (id) { return avatar(id, 'xs'); })),
        el('span', { class: 'opt-n num', text: fmtNum(counts[i], 0) }));
    })),
    el('div', { class: 'poll-foot' }, foot));
}
function castVote(it, i) {
  if (!needMe() || it.data.closed) return;
  var d = it.data, mine = ((d.votes || {})[state.me] || []).slice();
  if (d.multi) { var k = mine.indexOf(i); if (k >= 0) mine.splice(k, 1); else mine.push(i); }
  else mine = mine[0] === i ? [] : [i];
  d.votes = d.votes || {};
  if (mine.length) d.votes[state.me] = mine; else delete d.votes[state.me];
  softRender();
  act('votePoll', { id: it.id, choices: mine }).then(function (r) { upsertItem(r); saveSnapSoon(); softRender(); }, function (err) { toast(errText(err), true); refresh(true); });
}
function dinnerPollPreset() {
  var dishes = usageOf(items('meal').map(function (m) { return m.data.dish; })).slice(0, 4);
  return { question: t('dinnerTonight') + '?', options: dishes.length >= 2 ? dishes : ['', ''], closes: tonightAt(18) };
}
function usageOf(list) {
  var c = {};
  list.forEach(function (x, i) { x = String(x || '').trim(); if (x) c[x] = (c[x] || 0) + 1 + i / 1000; });
  return Object.keys(c).sort(function (a, b) { return c[b] - c[a]; });
}
function tonightAt(h) {
  var ds = todayStr(), ms = Date.UTC(+ds.slice(0, 4), +ds.slice(5, 7) - 1, +ds.slice(8, 10), h, 0) - 3 * 3600000;
  if (ms < Date.now() + 15 * 60000) ms += 86400000;
  return new Date(ms).toISOString();
}
function openPoll(preset) {
  if (!needMe()) return;
  var d = Object.assign({ question: '', options: ['', ''], multi: false, closes: '' }, preset || {});
  var opts = d.options.slice();
  while (opts.length < 2) opts.push('');
  var q = el('input', { class: 'input', id: 'pl-q', maxlength: '200', placeholder: t('questionPh'), value: d.question, autocomplete: 'off' });
  var optBox = el('div', { class: 'opt-inputs' });
  function drawOpts() {
    optBox.replaceChildren.apply(optBox, opts.map(function (o, i) {
      return el('div', { class: 'name-row' },
        el('input', { class: 'input', value: o, maxlength: '120', placeholder: t('option', { n: fmtNum(i + 1, 0) }), 'aria-label': t('option', { n: i + 1 }), oninput: function (ev) { opts[i] = ev.target.value; } }),
        opts.length > 2 ? el('button', { class: 'icon-btn', type: 'button', 'aria-label': t('del'), onclick: function () { opts.splice(i, 1); drawOpts(); } }, icon('x')) : null);
    }));
  }
  drawOpts();
  var closeChoices = [['', t('noClose')], [new Date(Date.now() + 3600000).toISOString(), '1h'], [new Date(Date.now() + 3 * 3600000).toISOString(), '3h'], [tonightAt(21), t('tonight')], [tonightAt(36), t('tomorrow')]];
  if (d.closes && !closeChoices.some(function (c) { return c[0] === d.closes; })) closeChoices.splice(1, 0, [d.closes, clockTime(d.closes)]);
  var errBox = el('div', { class: 'err', role: 'alert' });
  var btn = el('button', { class: 'btn', type: 'button', text: t('send'), onclick: function () {
    errBox.textContent = '';
    var clean = opts.map(function (o) { return o.trim(); }).filter(Boolean);
    if (!q.value.trim()) { errBox.textContent = t('needTitle'); q.focus(); return; }
    if (clean.length < 2) { errBox.textContent = t('err_POLL_OPTIONS'); return; }
    busy(btn, true);
    saveItem('poll', { question: q.value.trim(), options: clean, multi: d.multi, closes: d.closes || '' }).then(function () {
      closeSheet(); refresh(true); go('talk/votes');
    }, function (err) { busy(btn, false); errBox.textContent = errText(err); });
  } });
  openSheet(t('newPoll'), el('div', null,
    field(t('question'), q, 'pl-q'),
    field(t('options'), el('div', null, optBox, el('button', { class: 'btn secondary small', type: 'button', text: t('addOption'), onclick: function () { if (opts.length < 10) { opts.push(''); drawOpts(); optBox.lastChild.querySelector('input').focus(); } } }))),
    el('div', { class: 'settings-row' }, el('span', { text: t('multiChoice') }), toggleSwitch(d.multi, function (v) { d.multi = v; }, t('multiChoice'))),
    field(t('closesAt'), chipRow(closeChoices, d.closes || '', function (v) { d.closes = v; })),
    errBox, btn));
}

/* =========================================================
   Plan: calendar, bills, renewals, lists, chores, meals, goals
   ========================================================= */
var PLAN_TABS = [['cal', '📅', 'calendar'], ['lists', '🛒', 'lists'], ['chores', '🧹', 'chores'], ['meals', '🍲', 'meals'], ['goals', '🎯', 'goals']];
state.calMonth = todayStr().slice(0, 7); state.calDay = todayStr(); state.listTab = 'shop';
function viewPlan() {
  var sub = PLAN_TABS.some(function (p) { return p[0] === state.sub; }) ? state.sub : 'cal';
  var tabs = el('div', { class: 'chips plan-tabs', role: 'tablist' }, PLAN_TABS.map(function (p) {
    return el('button', { class: 'chip plain', type: 'button', role: 'tab', 'aria-pressed': String(sub === p[0]), 'aria-selected': String(sub === p[0]), onclick: function () { go('plan/' + p[0]); } },
      el('span', { class: 'e', text: p[1] }), el('span', { text: t(p[2]) }));
  }));
  var body = sub === 'lists' ? viewLists() : sub === 'chores' ? viewChores() : sub === 'meals' ? viewMeals() : sub === 'goals' ? viewGoals() : viewCalendar();
  var argId = sub === 'cal' ? takeArg() : '';
  if (argId) { var it = itemById(argId); if (it) setTimeout(function () { openEvent(it); }, 60); }
  return el('div', { class: 'plan' }, header(t('plan'), false), tabs, body);
}

/* ---------- recurring dates (same rules as the server's reminders) ---------- */
function occursOn(d, day) {
  if (!d.date || day < d.date) return false;
  if (d.until && day > d.until) return false;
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
function occurrences(from, to) {
  var days = [];
  for (var d = from; d <= to && days.length < 400; d = dateOffset(d, 1)) days.push(d);
  var out = [];
  items('event').forEach(function (it) {
    var x = it.data || {};
    if (!x.date) return;
    days.forEach(function (day) { if (occursOn(x, day)) out.push({ date: day, time: x.time || '', title: x.title || '', kind: x.kind || 'event', item: it }); });
  });
  activeMembers().forEach(function (m) {
    if (!m.birthday) return;
    days.forEach(function (day) { if (day.slice(5) === m.birthday.slice(5)) out.push({ date: day, time: '', title: t('birthdayOf', { x: m.name }), kind: 'birthday', member: m }); });
  });
  return out.sort(function (a, b) { return a.date !== b.date ? (a.date < b.date ? -1 : 1) : (a.time || '99') < (b.time || '99') ? -1 : 1; });
}
var KIND_EMOJI = { event: '📅', bill: '🧾', renewal: '🪪', birthday: '🎂' };
function monthShort(ds) { return new Intl.DateTimeFormat(locale(), { month: 'short', timeZone: 'UTC' }).format(new Date(ds + 'T00:00:00Z')); }
function daysFromToday(ds) { return Math.round((Date.parse(ds + 'T00:00:00Z') - Date.parse(todayStr() + 'T00:00:00Z')) / 86400000); }
function occRow(o) {
  var d = o.item ? o.item.data : {};
  var sub = [relDay(o.date), o.time ? hmLabel(o.time) : null, Number(d.amount) ? money(Number(d.amount)) : null,
    d.person ? memberName(d.person) : d.who && d.who.length ? d.who.map(memberName).join(state.lang === 'ar' ? '، ' : ', ') : null].filter(Boolean);
  var left = daysFromToday(o.date);
  return el('button', { class: 'row-btn occ', type: 'button', onclick: function () { if (o.item) openEvent(o.item); else if (o.member) openPerson(o.member.id); } },
    el('span', { class: 'date-chip k-' + o.kind }, el('b', { class: 'num', text: fmtNum(+o.date.slice(8), 0) }), el('span', { text: monthShort(o.date) })),
    el('div', { class: 'row-main' }, el('div', { class: 'row-title', text: (KIND_EMOJI[o.kind] || '📅') + ' ' + o.title }), el('div', { class: 'row-sub', text: sub.join(' · ') })),
    o.kind === 'renewal' && left >= 0 ? pill(left === 0 ? t('today') : t('inDays', { n: fmtNum(left, 0) }), left <= 30 ? 'warn' : '') : null);
}

/* ---------- calendar ---------- */
function viewCalendar() {
  var ym = state.calMonth, first = ym + '-01', dow = new Date(first + 'T00:00:00Z').getUTCDay();
  var start = dateOffset(first, -dow), end = dateOffset(start, 41), today = todayStr();
  var byDay = {};
  occurrences(start, end).forEach(function (o) { (byDay[o.date] = byDay[o.date] || []).push(o); });
  var heads = [];
  for (var i = 0; i < 7; i++) heads.push(el('span', { class: 'cal-wd', text: new Intl.DateTimeFormat(locale(), { weekday: 'short', timeZone: 'UTC' }).format(new Date(Date.UTC(2023, 0, 1 + i))) }));
  var cells = [];
  for (var k = 0; k < 42; k++) {
    (function (day) {
      var list = byDay[day] || [];
      cells.push(el('button', { class: 'cal-day' + (day.slice(0, 7) !== ym ? ' out' : '') + (day === today ? ' today' : '') + (day === state.calDay ? ' sel' : ''), type: 'button',
        'aria-label': dayLabel(day) + (list.length ? ' · ' + list.length : ''), 'aria-pressed': String(day === state.calDay),
        onclick: function () { state.calDay = day; if (day.slice(0, 7) !== state.calMonth) state.calMonth = day.slice(0, 7); render(); } },
        el('span', { class: 'cal-n num', text: fmtNum(+day.slice(8), 0) }),
        el('span', { class: 'dots' }, list.slice(0, 3).map(function (o) { return el('i', { class: 'k-' + o.kind }); }))));
    })(dateOffset(start, k));
  }
  var dayList = byDay[state.calDay] || occurrences(state.calDay, state.calDay);
  var calCard = el('section', { class: 'card cal-card' },
    el('div', { class: 'cal-head' },
      el('button', { class: 'icon-btn', type: 'button', 'aria-label': monthName(shiftMonth(ym, -1), true), onclick: function () { state.calMonth = shiftMonth(ym, -1); render(); } }, el('span', { class: 'flip', style: 'display:grid' }, icon('left'))),
      el('h2', { text: monthName(ym, true) }),
      el('button', { class: 'icon-btn', type: 'button', 'aria-label': monthName(shiftMonth(ym, 1), true), onclick: function () { state.calMonth = shiftMonth(ym, 1); render(); } }, el('span', { class: 'flip', style: 'display:grid' }, icon('right'))),
      ym !== today.slice(0, 7) || state.calDay !== today ? el('button', { class: 'chip plain', type: 'button', onclick: function () { state.calMonth = today.slice(0, 7); state.calDay = today; render(); } }, el('span', { text: t('today') })) : null),
    el('div', { class: 'cal-grid' }, heads, cells),
    el('div', { class: 'cal-legend' }, ['event', 'bill', 'renewal', 'birthday'].map(function (kd) { return el('span', null, el('i', { class: 'k-' + kd }), kd === 'birthday' ? '🎂' : t('k_' + kd)); })));
  var dayCard = el('section', { class: 'card' },
    el('div', { class: 'card-head' }, el('h2', { text: relDay(state.calDay) + (state.calDay === today ? '' : '') }),
      el('button', { class: 'link', type: 'button', text: t('addToDay'), onclick: function () { openEvent(null, { date: state.calDay }); } })),
    el('div', { class: 'hint', style: 'margin:-4px 2px 8px', text: dayLabel(state.calDay) + ' · ' + hijri(state.calDay) }),
    dayList.length ? el('div', { class: 'list' }, dayList.map(occRow)) : emptyLine(t('noEvents')));
  var soon = occurrences(today, dateOffset(today, 45));
  var upCard = el('section', { class: 'card' }, el('h2', { text: t('upcoming') }),
    soon.length ? el('div', { class: 'list' }, soon.slice(0, 14).map(occRow)) : emptyLine(t('nothingUpcoming')));
  var renewals = items('event').filter(function (it) { return it.data.kind === 'renewal'; }).sort(function (a, b) { return a.data.date < b.data.date ? -1 : 1; });
  var renCard = renewals.length ? el('section', { class: 'card' }, el('h2', { text: '🪪 ' + t('k_renewal') }),
    el('div', { class: 'list' }, renewals.map(function (it) { return occRow({ date: it.data.date, time: '', title: it.data.title, kind: 'renewal', item: it }); }))) : null;
  return el('div', { class: 'grid' }, el('div', { class: 'col stack' }, calCard, dayCard), el('div', { class: 'col stack' }, upCard, renCard));
}

/* ---------- event, bill and renewal editor ---------- */
var BILL_CATS = ['electricity', 'internet', 'water_bill', 'mobile', 'home', 'car_ins', 'health_ins', 'debt'];
var DOCS = [['iqama', '🪪', 'gov'], ['passport', '🛂', 'gov'], ['istimara', '🚗', 'car_reg'], ['license', '🚘', 'gov'], ['insurance', '🩺', 'health_ins'], ['other', '📄', 'gov']];
var REMIND_OPTS = { event: [0, 10, 30, 60, 1440], bill: [0, 1440, 10080], renewal: [0, 1440, 10080, 43200] };
function catSelect(value, onChange) {
  var sel = el('select', { class: 'select input', onchange: function (ev) { onChange(ev.target.value); } });
  GROUPS.forEach(function (g) {
    var og = el('optgroup', { label: g[1] + ' ' + groupLabel(g[0]) });
    g[4].forEach(function (c) { og.appendChild(el('option', { value: c[0], selected: c[0] === value ? true : null, text: c[1] + ' ' + (state.lang === 'ar' ? c[3] : c[2]) })); });
    sel.appendChild(og);
  });
  return sel;
}
function openEvent(existing, preset) {
  if (!needMe()) return;
  var d = existing ? JSON.parse(JSON.stringify(existing.data)) : Object.assign({ kind: 'event', title: '', date: todayStr(), time: '', repeat: 'none', until: '', who: [],
    amount: '', category: 'electricity', payer: state.me, forId: FAMILY, method: 'transfer', autoLog: false, doc: '', person: '' }, preset || {});
  d.who = d.who || [];
  if (!d.payer) d.payer = state.me;
  var remindTouched = !!existing && Array.isArray(d.remind);
  function defaultRemind() { return d.kind === 'renewal' ? [43200, 10080, 1440] : d.kind === 'bill' ? [1440, 0] : d.time ? [30] : [0]; }
  if (!Array.isArray(d.remind)) d.remind = defaultRemind();
  if (!existing && preset && preset.kind === 'bill' && !preset.repeat) d.repeat = 'monthly';
  var body = el('div');
  var errBox = el('div', { class: 'err', role: 'alert' });
  var delArmed = false;
  function draw() {
    var titleIn = el('input', { class: 'input', id: 'ev-title', maxlength: '120', value: d.title, placeholder: t('titlePh'), autocomplete: 'off', oninput: function (ev) { d.title = ev.target.value; } });
    var kindSeg = el('div', { class: 'seg', role: 'group' }, ['event', 'bill', 'renewal'].map(function (k) {
      return el('button', { type: 'button', 'aria-pressed': String(d.kind === k), text: KIND_EMOJI[k] + ' ' + t('k_' + k), onclick: function () {
        d.kind = k; if (!remindTouched) d.remind = defaultRemind(); if (k === 'bill' && d.repeat === 'none') d.repeat = 'monthly'; if (k === 'renewal') d.repeat = 'none'; draw();
      } });
    }));
    var quick = null;
    if (d.kind === 'bill') quick = el('div', { class: 'chips wrap' }, BILL_CATS.filter(function (c) { return CAT[c]; }).map(function (c) {
      return el('button', { class: 'chip plain', type: 'button', 'aria-pressed': String(d.category === c), onclick: function () { d.category = c; if (!d.title || isCatTitle(d.title)) d.title = catLabel(c); draw(); } },
        el('span', { class: 'e', text: catEmoji(c) }), el('span', { text: catLabel(c) }));
    }));
    if (d.kind === 'renewal') quick = el('div', { class: 'chips wrap' }, DOCS.map(function (x) {
      return el('button', { class: 'chip plain', type: 'button', 'aria-pressed': String(d.doc === x[0]), onclick: function () { d.doc = x[0]; d.category = x[2]; retitle(); draw(); } },
        el('span', { class: 'e', text: x[1] }), el('span', { text: t('doc_' + x[0]) }));
    }));
    var dateIn = el('input', { class: 'input', id: 'ev-date', type: 'date', value: d.date, oninput: function (ev) { d.date = ev.target.value; } });
    var timeIn = el('input', { class: 'input', id: 'ev-time', type: 'time', value: d.time || '', disabled: d.time ? null : true, oninput: function (ev) { d.time = ev.target.value; if (!remindTouched) d.remind = defaultRemind(); } });
    var allDay = toggleSwitch(!d.time, function (v) { d.time = v ? '' : '09:00'; if (!remindTouched) d.remind = defaultRemind(); draw(); }, t('allDay'));
    var repeatSel = el('select', { class: 'select input', id: 'ev-rep', onchange: function (ev) { d.repeat = ev.target.value; } },
      ['none', 'daily', 'weekly', 'monthly', 'yearly'].map(function (r) { return el('option', { value: r, selected: d.repeat === r ? true : null, text: t('rp_' + r) }); }));
    var remindRow = chipRow(REMIND_OPTS[d.kind].map(function (m) { return [m, t('rm_' + m)]; }), d.remind, function (v) { d.remind = v; remindTouched = true; }, true);
    var kids = [kindSeg, field(t('title'), titleIn, 'ev-title'), quick,
      el('div', { class: 'two' }, field(d.kind === 'renewal' ? t('expires') : t('date'), dateIn, 'ev-date'),
        d.kind === 'renewal' ? null : field(t('time'), el('div', { class: 'time-row' }, timeIn, el('label', { class: 'mini-lbl' }, allDay, el('span', { text: t('allDay') }))), 'ev-time')),
      d.kind === 'renewal' ? null : field(t('repeat'), repeatSel, 'ev-rep'),
      field(t('remind'), remindRow)];
    if (d.kind === 'bill') {
      var amt = el('input', { class: 'input', id: 'ev-amt', inputmode: 'decimal', autocomplete: 'off', placeholder: '0', value: d.amount ? String(d.amount) : '', oninput: function (ev) { d.amount = ev.target.value; } });
      var payer = [d.payer].filter(Boolean);
      kids.push(field(t('amount'), amt, 'ev-amt'), field(t('category'), catSelect(d.category, function (v) { d.category = v; })),
        field(t('payer'), whoPicker(payer, { onChange: function () { d.payer = payer[0] || state.me; } })),
        el('div', { class: 'settings-row' }, el('span', { text: t('autoLog') }), toggleSwitch(d.autoLog, function (v) { d.autoLog = v; }, t('autoLog'))));
    }
    if (d.kind === 'renewal') {
      var person = [d.person].filter(Boolean);
      kids.push(field(t('person'), whoPicker(person, { allowNone: true, onChange: function () { d.person = person[0] || ''; retitle(); var ti = document.getElementById('ev-title'); if (ti) ti.value = d.title; } })));
    }
    kids.push(field(t('who'), whoPicker(d.who, { multi: true, includeEveryone: true })));
    var save = el('button', { class: 'btn', type: 'button', text: existing ? t('saveChanges') : t('save'), onclick: function () {
      errBox.textContent = '';
      d.title = (d.title || '').trim();
      if (!d.title) { errBox.textContent = t('needTitle'); titleIn.focus(); return; }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d.date || '')) { errBox.textContent = t('date'); return; }
      var data = { kind: d.kind, title: d.title, date: d.date, time: d.kind === 'renewal' ? '' : d.time || '', repeat: d.kind === 'renewal' ? 'none' : d.repeat, until: d.until || '',
        remind: d.remind.map(Number), who: d.who.slice() };
      if (d.kind === 'bill') {
        data.amount = Number(normDigits(String(d.amount || ''))) || 0; data.category = d.category; data.payer = d.payer; data.forId = d.forId || FAMILY; data.method = d.method || 'transfer'; data.autoLog = !!d.autoLog;
        if (data.autoLog && !(data.amount > 0)) { errBox.textContent = t('needAmount'); return; }
      }
      if (d.kind === 'renewal') { data.doc = d.doc || 'other'; data.person = d.person || ''; data.category = d.category; }
      busy(save, true);
      saveItem('event', data, existing && existing.id).then(function () { closeSheet(); toast(t('saved')); render(); }, function (err) { busy(save, false); errBox.textContent = errText(err); });
    } });
    var extra = [];
    if (existing) {
      extra.push(discussBtn('evt:' + existing.id));
      var del = el('button', { class: 'btn danger', type: 'button', text: t('del'), onclick: function () {
        if (!delArmed) { delArmed = true; del.textContent = t('delConfirm'); return; }
        busy(del, true);
        deleteItem(existing.id).then(function () { closeSheet(); toast(t('deleted')); render(); }, function (err) { busy(del, false); errBox.textContent = errText(err); });
      } });
      extra.push(del);
    }
    body.replaceChildren(el('div', null, kids), errBox, save, el('div', { class: 'sheet-extra' }, extra));
  }
  function isCatTitle(s) { return BILL_CATS.some(function (c) { return CAT[c] && catLabel(c) === s; }); }
  function retitle() {
    var docName = d.doc ? t('doc_' + d.doc) : '';
    var auto = !d.title || DOCS.some(function (x) { return d.title.indexOf(t('doc_' + x[0])) === 0; });
    if (auto && docName) d.title = docName + (d.person && memberById(d.person) ? ' · ' + memberById(d.person).name : '');
  }
  draw();
  openSheet(existing ? t('editEvent') : d.kind === 'bill' ? t('aBill') : d.kind === 'renewal' ? t('aRenewal') : t('newEvent'), body);
}

/* ---------- lists ---------- */
function listItems(list) {
  return items('list').filter(function (it) { return (it.data.list || 'shop') === list; })
    .sort(function (a, b) { return a.createdAt < b.createdAt ? -1 : 1; });
}
function addListItem(list, text) {
  if (!needMe()) return Promise.reject(new Error('NO_ME'));
  var m = String(text).match(/^(\d+)\s*[x×]?\s+(.+)$/);
  return saveItem('list', { text: m ? m[2] : text, qty: m ? Number(m[1]) : 0, list: list }).catch(function (err) { toast(errText(err), true); throw err; });
}
function toggleItem(it) {
  if (!needMe()) return;
  var done = !it.data.done;
  it.data.done = done; it.data.doneBy = done ? state.me : '';
  softRender();
  act('toggleList', { id: it.id, done: done }).then(function (r) { upsertItem(r); saveSnapSoon(); }, function (err) { toast(errText(err), true); refresh(true); });
}
function listRow(it, full) {
  var d = it.data;
  return el('div', { class: 'check-row' + (d.done ? ' done' : '') },
    el('button', { class: 'check', type: 'button', role: 'checkbox', 'aria-checked': String(!!d.done), 'aria-label': d.text, onclick: function () { toggleItem(it); } }, d.done ? icon('check') : null),
    el('span', { class: 'check-text', dir: 'auto' }, d.qty ? el('b', { class: 'qty num', text: fmtNum(d.qty, 0) + '×' }) : null, d.text),
    d.done && d.doneBy ? avatar(d.doneBy, 'xs') : full ? el('span', { class: 'row-time', text: memberName(it.createdBy) }) : null,
    full ? el('button', { class: 'icon-btn sm-x', type: 'button', 'aria-label': t('del'), onclick: function (ev) {
      var b = ev.currentTarget; busy(b, true);
      deleteItem(it.id).then(function () { render(); }, function (err) { busy(b, false); toast(errText(err), true); });
    } }, icon('x')) : null);
}
function viewLists() {
  var list = state.listTab, all = listItems(list);
  var open = all.filter(function (x) { return !x.data.done; }), done = all.filter(function (x) { return x.data.done; });
  var openNames = open.map(function (x) { return x.data.text.toLowerCase(); });
  var past = usageOf(items('list').filter(function (x) { return (x.data.list || 'shop') === list; }).map(function (x) { return x.data.text; }))
    .filter(function (s) { return openNames.indexOf(s.toLowerCase()) < 0; }).slice(0, 14);
  var input = el('input', { class: 'input', id: 'list-add', placeholder: t('addItem'), maxlength: '80', autocomplete: 'off', 'aria-label': t('addItem'),
    onkeydown: function (e) { if (e.key === 'Enter') add(); } });
  function add() {
    var v = input.value.trim(); if (!v) return;
    input.value = '';
    addListItem(list, v).then(function () { render(); var i = document.getElementById('list-add'); if (i) i.focus(); }, function () {});
  }
  var acts = [];
  if (done.length) acts.push(el('button', { class: 'btn secondary small', type: 'button', text: t('clearDone'), onclick: function (ev) { clearDone(done, ev.currentTarget); } }));
  if (done.length && list === 'shop') acts.push(el('button', { class: 'btn small', type: 'button', text: '🧾 ' + t('logAsExpense'), onclick: function () {
    openEntry(null, { type: 'out', category: 'groceries', forId: FAMILY, memberId: state.me, note: done.map(function (x) { return x.data.text; }).join(state.lang === 'ar' ? '، ' : ', ').slice(0, 200),
      onSaved: function () { clearDone(done); } });
  } }));
  return el('div', { class: 'grid' },
    el('div', { class: 'col stack' }, el('section', { class: 'card' },
      el('div', { class: 'seg', role: 'group', style: 'margin-bottom:12px' },
        el('button', { type: 'button', 'aria-pressed': String(list === 'shop'), text: '🛒 ' + t('shopping'), onclick: function () { state.listTab = 'shop'; render(); } }),
        el('button', { type: 'button', 'aria-pressed': String(list === 'todo'), text: '✅ ' + t('todo'), onclick: function () { state.listTab = 'todo'; render(); } })),
      el('div', { class: 'add-row' }, input, el('button', { class: 'round-btn send', type: 'button', 'aria-label': t('addItem'), onclick: add }, icon('plus'))),
      past.length ? el('div', { class: 'chips wrap quick-items' }, past.map(function (s) {
        return el('button', { class: 'chip soft plain', type: 'button', onclick: function () { addListItem(list, s).then(function () { render(); }, function () {}); } }, el('span', { text: '+ ' + s }));
      })) : null,
      open.length ? el('div', { class: 'checklist' }, open.map(function (x) { return listRow(x, true); })) : emptyLine(t('listEmpty')))),
    el('div', { class: 'col stack' }, done.length ? el('section', { class: 'card' },
      el('div', { class: 'card-head' }, el('h2', { text: t('done') + ' · ' + fmtNum(done.length, 0) })),
      el('div', { class: 'checklist' }, done.map(function (x) { return listRow(x, true); })),
      el('div', { class: 'row-actions' }, acts)) : null));
}
function clearDone(done, btn) {
  if (btn) busy(btn, true);
  act('clearList', { ids: done.map(function (x) { return x.id; }) }).then(function (r) {
    (r.removed || []).forEach(dropItem); saveSnapSoon(); render();
  }, function (err) { if (btn) busy(btn, false); toast(errText(err), true); });
}

/* ---------- chores ---------- */
var CHORE_EMOJI = ['🧹', '🍽️', '🗑️', '🧺', '🛏️', '🪴', '🚗', '🧽', '🛒', '🐈', '🍳', '🧴'];
function choreTurn(d) { var m = d.members || []; return m.length ? m[(Number(d.turn) || 0) % m.length] : ''; }
function markChore(it, btn) {
  if (!needMe()) return;
  if (btn) busy(btn, true);
  act('choreDone', { id: it.id }).then(function (r) { upsertItem(r); saveSnapSoon(); toast('✓ ' + (r.data.title || '')); render(); }, function (err) { if (btn) busy(btn, false); toast(errText(err), true); });
}
function viewChores() {
  var list = items('chore').slice().sort(function (a, b) { return (a.data.next || '') < (b.data.next || '') ? -1 : 1; });
  var today = todayStr();
  return el('div', { class: 'stack' },
    el('div', { class: 'row-between' }, el('span'), el('button', { class: 'btn small', type: 'button', onclick: function () { openChore(); } }, '+ ' + t('newChore'))),
    list.length ? el('div', { class: 'card-grid' }, list.map(function (it) {
      var d = it.data, who = choreTurn(d), left = d.next ? daysFromToday(d.next) : 0;
      return el('section', { class: 'card chore-card' + (who === state.me ? ' mine' : '') },
        el('div', { class: 'chore-top' }, el('span', { class: 'chore-e', text: d.emoji || '🧹' }),
          el('button', { class: 'row-main plain-btn', type: 'button', onclick: function () { openChore(it); } }, el('div', { class: 'row-title', text: d.title }), el('div', { class: 'row-sub', text: t('ev_' + (d.every || 7)) })),
          pill(d.next && d.next < today ? t('overdue') : relDay(d.next || today), d.next && d.next < today ? 'bad' : left === 0 ? 'warn' : '')),
        el('div', { class: 'turns' }, (d.members || []).map(function (id) { return el('span', { class: 'turn' + (id === who ? ' on' : '') }, avatar(id, 'sm')); })),
        el('div', { class: 'chore-foot' },
          el('span', { class: 'row-time', text: who ? (who === state.me ? t('yourTurn') : t('nextUp', { x: memberName(who) })) + (d.lastDone ? ' · ' + t('doneBy', { x: memberName(d.lastDone.by) }) + ' ' + timeAgo(d.lastDone.at) : '') : '' }),
          el('button', { class: 'btn small' + (who === state.me ? '' : ' secondary'), type: 'button', text: '✓ ' + t('done'), onclick: function (ev) { markChore(it, ev.currentTarget); } })));
    })) : el('div', { class: 'card empty-card' }, el('div', { class: 'e', text: '🧹' }), el('p', { text: t('noChores') })));
}
function openChore(existing) {
  if (!needMe()) return;
  var d = existing ? JSON.parse(JSON.stringify(existing.data)) : { title: '', emoji: '🧹', members: [], every: 7, next: todayStr() };
  d.members = d.members || [];
  var title = el('input', { class: 'input', id: 'ch-t', maxlength: '80', value: d.title, placeholder: t('choreTitlePh'), autocomplete: 'off' });
  var start = el('input', { class: 'input', id: 'ch-d', type: 'date', value: d.next || todayStr() });
  var errBox = el('div', { class: 'err', role: 'alert' });
  var delArmed = false;
  var save = el('button', { class: 'btn', type: 'button', text: existing ? t('saveChanges') : t('save'), onclick: function () {
    errBox.textContent = '';
    if (!title.value.trim()) { errBox.textContent = t('needTitle'); title.focus(); return; }
    if (!d.members.length) { errBox.textContent = t('needWho'); return; }
    busy(save, true);
    saveItem('chore', { title: title.value.trim(), emoji: d.emoji, members: d.members.slice(), every: Number(d.every) || 7, next: start.value || todayStr() }, existing && existing.id)
      .then(function () { closeSheet(); toast(t('saved')); render(); }, function (err) { busy(save, false); errBox.textContent = errText(err); });
  } });
  var del = existing ? el('button', { class: 'btn danger', type: 'button', text: t('del'), onclick: function () {
    if (!delArmed) { delArmed = true; del.textContent = t('delConfirm'); return; }
    busy(del, true); deleteItem(existing.id).then(function () { closeSheet(); render(); }, function (err) { busy(del, false); errBox.textContent = errText(err); });
  } }) : null;
  openSheet(existing ? t('editEvent') : t('newChore'), el('div', null,
    field(t('choreTitle'), title, 'ch-t'),
    field(t('emoji'), chipRow(CHORE_EMOJI.map(function (e) { return [e, e]; }), d.emoji, function (v) { d.emoji = v; })),
    field(t('takeTurns'), whoPicker(d.members, { multi: true })),
    el('div', { class: 'two' }, field(t('every'), el('select', { class: 'select input', id: 'ch-e', onchange: function (ev) { d.every = Number(ev.target.value); } },
      [1, 2, 7, 14, 30].map(function (n) { return el('option', { value: String(n), selected: Number(d.every) === n ? true : null, text: t('ev_' + n) }); })), 'ch-e'),
      field(t('startOn'), start, 'ch-d')),
    errBox, save, del ? el('div', { class: 'sheet-extra' }, del) : null));
}

/* ---------- meals ---------- */
function mealFor(date, slot) {
  return items('meal').filter(function (m) { return m.data.date === date && m.data.slot === slot; }).sort(function (a, b) { return a.updatedAt < b.updatedAt ? 1 : -1; })[0] || null;
}
function viewMeals() {
  var today = todayStr(), days = [];
  for (var i = 0; i < 7; i++) days.push(dateOffset(today, i));
  function slot(day, s) {
    var m = mealFor(day, s);
    return el('button', { class: 'meal-slot' + (m ? ' set' : ''), type: 'button', onclick: function () { openMeal(m, { date: day, slot: s }); } },
      el('span', { class: 'meal-k', text: (s === 'lunch' ? '🥗 ' : '🍲 ') + t(s) }),
      el('span', { class: 'meal-d', text: m ? m.data.dish : '+' }),
      m && m.data.cook ? el('span', { class: 'meal-c' }, avatar(m.data.cook, 'xs'), memberName(m.data.cook)) : null);
  }
  return el('div', { class: 'stack' },
    el('div', { class: 'row-between' }, el('h2', { class: 'sec-title', text: t('weekMeals') }),
      el('button', { class: 'btn small secondary', type: 'button', onclick: function () { openPoll(dinnerPollPreset()); } }, '🗳️ ' + t('pollDinner'))),
    el('div', { class: 'card-grid meals' }, days.map(function (day) {
      return el('section', { class: 'card meal-day' + (day === today ? ' today' : '') },
        el('div', { class: 'meal-head' }, el('b', { text: relDay(day) }), el('span', { class: 'row-time', text: dayLabel(day) })),
        slot(day, 'lunch'), slot(day, 'dinner'));
    })));
}
function openMeal(existing, preset) {
  if (!needMe()) return;
  var d = existing ? JSON.parse(JSON.stringify(existing.data)) : Object.assign({ date: todayStr(), slot: 'dinner', dish: '', cook: '', ingredients: [] }, preset || {});
  var cook = [d.cook].filter(Boolean);
  var dish = el('input', { class: 'input', id: 'ml-d', maxlength: '80', value: d.dish, placeholder: t('dishPh'), autocomplete: 'off' });
  var ing = el('input', { class: 'input', id: 'ml-i', maxlength: '300', value: (d.ingredients || []).join(state.lang === 'ar' ? '، ' : ', '), placeholder: t('ingredientsPh'), autocomplete: 'off' });
  var addToList = !existing;
  var past = usageOf(items('meal').map(function (m) { return m.data.dish; })).slice(0, 12);
  var errBox = el('div', { class: 'err', role: 'alert' });
  var delArmed = false;
  var save = el('button', { class: 'btn', type: 'button', text: t('save'), onclick: function () {
    errBox.textContent = '';
    if (!dish.value.trim()) { errBox.textContent = t('needTitle'); dish.focus(); return; }
    var list = ing.value.split(/[,،\n]/).map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 30);
    busy(save, true);
    saveItem('meal', { date: d.date, slot: d.slot, dish: dish.value.trim(), cook: cook[0] || '', ingredients: list }, existing && existing.id).then(function () {
      if (!addToList || !list.length) return null;
      var open = listItems('shop').filter(function (x) { return !x.data.done; }).map(function (x) { return x.data.text.toLowerCase(); });
      var todo = list.filter(function (s) { return open.indexOf(s.toLowerCase()) < 0; });
      return todo.reduce(function (p, s) { return p.then(function () { return saveItem('list', { text: s, qty: 0, list: 'shop' }); }); }, Promise.resolve()).then(function () { toast(t('addedToList')); });
    }).then(function () { closeSheet(); render(); }, function (err) { busy(save, false); errBox.textContent = errText(err); });
  } });
  var del = existing ? el('button', { class: 'btn danger', type: 'button', text: t('del'), onclick: function () {
    if (!delArmed) { delArmed = true; del.textContent = t('delConfirm'); return; }
    busy(del, true); deleteItem(existing.id).then(function () { closeSheet(); render(); }, function (err) { busy(del, false); errBox.textContent = errText(err); });
  } }) : null;
  openSheet((d.slot === 'lunch' ? '🥗 ' + t('lunch') : '🍲 ' + t('dinner')) + ' · ' + relDay(d.date), el('div', null,
    field(t('dish'), el('div', null, dish, past.length ? el('div', { class: 'chips wrap', style: 'margin-top:8px' }, past.map(function (p) {
      return el('button', { class: 'chip soft plain', type: 'button', onclick: function () { dish.value = p; var prev = items('meal').filter(function (m) { return m.data.dish === p && (m.data.ingredients || []).length; })[0]; if (prev && !ing.value.trim()) ing.value = prev.data.ingredients.join(state.lang === 'ar' ? '، ' : ', '); } }, el('span', { text: p }));
    })) : null), 'ml-d'),
    field(t('cook'), whoPicker(cook, { allowNone: true })),
    field(t('ingredients'), ing, 'ml-i'),
    el('div', { class: 'settings-row' }, el('span', { text: t('addIngredients') }), toggleSwitch(addToList, function (v) { addToList = v; }, t('addIngredients'))),
    errBox, save, del ? el('div', { class: 'sheet-extra' }, del) : null));
}

/* ---------- goals ---------- */
var GOAL_EMOJI = ['🎯', '✈️', '🛋️', '🚗', '🎓', '🕋', '🏖️', '💍', '📱', '🎁', '🏠', '💻'];
function goalNumbers(it) {
  var saved = (it.data.contribs || []).reduce(function (s, c) { return s + Number(c.amount || 0); }, 0), target = Number(it.data.target) || 0;
  return { saved: saved, target: target, pct: target ? Math.max(0, Math.min(100, saved / target * 100)) : 0 };
}
function goalCard(it, compact) {
  var d = it.data, g = goalNumbers(it), byMem = {};
  (d.contribs || []).forEach(function (c) { byMem[c.by] = (byMem[c.by] || 0) + Number(c.amount || 0); });
  var people = Object.keys(byMem).filter(function (k) { return byMem[k] > 0; }).sort(function (a, b) { return byMem[b] - byMem[a]; });
  var reached = g.target && g.saved >= g.target;
  return el('div', { class: 'goal-card' + (compact ? '' : ' card') + (reached ? ' reached' : ''), id: 'i-' + it.id },
    el('div', { class: 'goal-top' }, el('span', { class: 'chore-e', text: d.emoji || '🎯' }),
      el('button', { class: 'row-main plain-btn', type: 'button', onclick: function () { if (!compact) openGoal(it); } }, el('div', { class: 'row-title', text: d.title }),
        el('div', { class: 'row-sub', text: d.deadline ? t('deadline').replace(/\s*\(.*\)/, '') + ' ' + dayLabel(d.deadline) : memberName(it.createdBy) })),
      reached ? pill(t('reached'), 'good') : el('span', { class: 'goal-pct num', text: fmtNum(Math.round(g.pct), 0) + '%' })),
    el('div', { class: 'bar good thick' }, el('i', { style: 'width:' + g.pct.toFixed(1) + '%' })),
    el('div', { class: 'goal-nums num', dir: 'auto', text: t('savedOf', { a: money(g.saved, { whole: true }), b: money(g.target, { whole: true }) }) }),
    people.length ? el('div', { class: 'goal-people' }, people.slice(0, 7).map(function (id) { return el('span', { class: 'gp', title: memberName(id) + ': ' + money(byMem[id]) }, avatar(id, 'xs'), el('span', { class: 'num', text: money(byMem[id], { whole: true }) })); })) : null,
    compact ? null : el('div', { class: 'row-actions' }, el('button', { class: 'btn small', type: 'button', text: '+ ' + t('addMoney'), onclick: function () { openGoalAdd(it); } }), discussBtn('goal:' + it.id)));
}
function viewGoals() {
  var list = items('goal');
  return el('div', { class: 'stack' },
    el('div', { class: 'row-between' }, el('span'), el('button', { class: 'btn small', type: 'button', onclick: function () { openGoal(); } }, '+ ' + t('newGoal'))),
    list.length ? el('div', { class: 'card-grid' }, list.map(function (it) { return goalCard(it, false); })) : el('div', { class: 'card empty-card' }, el('div', { class: 'e', text: '🎯' }), el('p', { text: t('noGoals') })));
}
function openGoal(existing) {
  if (!needMe()) return;
  var d = existing ? JSON.parse(JSON.stringify(existing.data)) : { title: '', emoji: '🎯', target: '', deadline: '' };
  var title = el('input', { class: 'input', id: 'gl-t', maxlength: '80', value: d.title, placeholder: t('goalTitlePh'), autocomplete: 'off' });
  var target = el('input', { class: 'input', id: 'gl-a', inputmode: 'decimal', value: d.target ? String(d.target) : '', placeholder: '0', autocomplete: 'off' });
  var dl = el('input', { class: 'input', id: 'gl-d', type: 'date', value: d.deadline || '' });
  var errBox = el('div', { class: 'err', role: 'alert' });
  var delArmed = false;
  var save = el('button', { class: 'btn', type: 'button', text: existing ? t('saveChanges') : t('save'), onclick: function () {
    errBox.textContent = '';
    var amount = Number(normDigits(target.value)) || 0;
    if (!title.value.trim()) { errBox.textContent = t('needTitle'); title.focus(); return; }
    if (!(amount > 0)) { errBox.textContent = t('needAmount'); target.focus(); return; }
    busy(save, true);
    saveItem('goal', { title: title.value.trim(), emoji: d.emoji, target: amount, deadline: dl.value || '' }, existing && existing.id)
      .then(function () { closeSheet(); toast(t('saved')); render(); }, function (err) { busy(save, false); errBox.textContent = errText(err); });
  } });
  var del = existing ? el('button', { class: 'btn danger', type: 'button', text: t('del'), onclick: function () {
    if (!delArmed) { delArmed = true; del.textContent = t('delConfirm'); return; }
    busy(del, true); deleteItem(existing.id).then(function () { closeSheet(); render(); }, function (err) { busy(del, false); errBox.textContent = errText(err); });
  } }) : null;
  openSheet(existing ? t('editEvent') : t('newGoal'), el('div', null,
    field(t('goalTitle'), title, 'gl-t'),
    field(t('emoji'), chipRow(GOAL_EMOJI.map(function (e) { return [e, e]; }), d.emoji, function (v) { d.emoji = v; })),
    el('div', { class: 'two' }, field(t('target'), target, 'gl-a'), field(t('deadline'), dl, 'gl-d')),
    errBox, save, del ? el('div', { class: 'sheet-extra' }, del) : null));
}
function openGoalAdd(it) {
  if (!needMe()) return;
  var amt = el('input', { class: 'input', id: 'ga-a', inputmode: 'decimal', placeholder: '0', autocomplete: 'off' });
  var note = el('input', { class: 'input', id: 'ga-n', maxlength: '120', placeholder: t('decisionNote'), autocomplete: 'off' });
  var errBox = el('div', { class: 'err', role: 'alert' });
  var save = el('button', { class: 'btn', type: 'button', text: t('addMoney'), onclick: function () {
    var a = Number(normDigits(amt.value)) || 0;
    if (!(a > 0)) { errBox.textContent = t('needAmount'); amt.focus(); return; }
    busy(save, true);
    act('goalAdd', { id: it.id, amount: a, note: note.value.trim() }).then(function (r) { upsertItem(r); saveSnapSoon(); closeSheet(); toast(t('saved')); render(); }, function (err) { busy(save, false); errBox.textContent = errText(err); });
  } });
  openSheet((it.data.emoji || '🎯') + ' ' + it.data.title, el('div', null, goalCard(it, true), field(t('amount'), amt, 'ga-a'), field(t('decisionNote'), note, 'ga-n'), errBox, save));
  setTimeout(function () { amt.focus(); }, 80);
}

/* =========================================================
   Money wrapper, Me page, expense extras (receipt photo, discussion)
   ========================================================= */
function viewMoney() {
  var sub = state.sub === 'activity' || state.sub === 'budgets' ? state.sub : 'overview';
  var v = sub === 'activity' ? viewActivity() : sub === 'budgets' ? viewBudgets() : viewHome();
  var seg = el('div', { class: 'seg money-seg', role: 'tablist' }, [['overview', t('overview')], ['activity', t('activity')], ['budgets', t('budgets')]].map(function (x) {
    return el('button', { type: 'button', role: 'tab', 'aria-pressed': String(sub === x[0]), 'aria-selected': String(sub === x[0]), text: x[1], onclick: function () { go(x[0] === 'overview' ? 'money' : 'money/' + x[0]); } });
  }));
  var top = v.querySelector('.top');
  if (top && top.parentNode === v) v.insertBefore(seg, top.nextSibling); else v.insertBefore(seg, v.firstChild);
  return v;
}

var PREFS = ['chat', 'requests', 'votes', 'plan', 'chores', 'checkins', 'lists', 'money'];
function currentPrefs() {
  var it = itemById('prefs:' + state.me), p = (it && it.data) || {}, out = {};
  PREFS.forEach(function (k) { out[k] = p[k] === undefined ? k !== 'lists' : !!p[k]; });
  return out;
}
var prefsTimer = null;
function savePrefs(p) {
  clearTimeout(prefsTimer);
  prefsTimer = setTimeout(function () {
    call('savePrefs', { memberId: state.me, prefs: p }).then(function (it) { upsertItem(it); saveSnapSoon(); }, function (err) { toast(errText(err), true); });
  }, 500);
}
function notifCard() {
  var st = state.push;
  var line = st === 'on' ? t('pushOn') : st === 'ios' ? t('pushIOS') : st === 'denied' ? t('pushDenied') : st === 'no' ? t('pushNo') : t('pushOff');
  var btn = null;
  if (st === 'on') btn = el('button', { class: 'btn secondary small', type: 'button', text: t('testPush'), onclick: function (ev) {
    var b = ev.currentTarget; busy(b, true);
    call('testPush', { memberId: state.me }).then(function (r) { busy(b, false); toast(r && r.sent ? t('testSent') : r && r.busy ? t('testBusy') : t('testNone'), !(r && r.sent)); },
      function (err) { busy(b, false); toast(errText(err), true); });
  } });
  else if (st === 'off') btn = el('button', { class: 'btn small', type: 'button', text: t('enablePush'), onclick: function (ev) { enablePush(ev.currentTarget); } });
  else if (st === 'ios') btn = el('button', { class: 'btn small', type: 'button', text: t('install'), onclick: doInstall });
  var prefs = currentPrefs();
  return el('section', { class: 'card', id: 'notif-card' }, el('h2', { text: '🔔 ' + t('pushTitle') }),
    el('div', { class: 'push-status st-' + st }, el('i'), el('span', { text: line })),
    btn,
    state.me ? el('div', { class: 'prefs' }, PREFS.map(function (k) {
      return el('div', { class: 'settings-row' }, el('span', { text: t('pref_' + k) }), toggleSwitch(prefs[k], function (v) { prefs[k] = v; savePrefs(prefs); }, t('pref_' + k)));
    })) : null);
}
function installCard() {
  if (isStandalone() || store.get('installed') === '1') return el('section', { class: 'card' }, el('h2', { text: '📲 ' + t('install') }), el('div', { class: 'push-status st-on' }, el('i'), el('span', { text: t('installed') })));
  return el('section', { class: 'card' }, el('h2', { text: '📲 ' + t('install') }),
    el('div', { class: 'install-row' }, el('img', { src: 'icons/icon-192.png', alt: '', class: 'install-icon' }),
      el('p', { class: 'muted', style: 'margin:0', text: isIOS() ? t('installIOS') : t('installAndroid') })),
    el('button', { class: 'btn small', type: 'button', style: 'margin-top:12px', text: t('installBtn'), onclick: doInstall }));
}
function bgCard() {
  var mode = store.get('bg') || 'auto', now = currentScene();
  function set(v) { store.set('bg', v); var w = document.querySelector('.wall'); if (w) w.removeAttribute('data-src'); applyBg(); render(); }
  return el('section', { class: 'card' }, el('h2', { text: '🏞️ ' + t('background') }),
    el('div', { class: 'seg', role: 'group' },
      el('button', { type: 'button', 'aria-pressed': String(mode === 'auto'), text: t('bgAuto'), onclick: function () { set('auto'); } }),
      el('button', { type: 'button', 'aria-pressed': String(mode !== 'auto'), text: t('bgPlain'), onclick: function () { set('plain'); } })),
    mode === 'auto' ? el('div', { class: 'scene-grid' }, SCENES.day.concat(SCENES.eve).map(function (s) {
      return el('span', { class: 'scene-thumb' + (s === now ? ' on' : ''), title: s.replace(/-/g, ' '), style: 'background-image:url("bg/' + s + '-w.webp")' });
    })) : null,
    el('p', { class: 'hint', text: t('bgHint') }));
}
function viewMe() {
  var v = viewSettingsBase();
  var cols = v.querySelectorAll('.grid > .col');
  if (cols[0]) { var anchor = cols[0].children[state.me && memberById(state.me) ? 2 : 1]; cols[0].insertBefore(notifCard(), anchor || null); }
  if (cols[1]) { cols[1].insertBefore(bgCard(), cols[1].firstChild); cols[1].insertBefore(installCard(), cols[1].firstChild); }
  if (state.push === 'off' && swReg) checkPush();
  return v;
}

/* ---------- expense extras ---------- */
function entryBadges(e) {
  var n = threadCount('exp:' + e.id);
  if (!e.photo && !n) return null;
  return el('span', { class: 'entry-badges' }, e.photo ? el('span', { text: '📎' }) : null, n ? el('span', { text: '💬' + fmtNum(n, 0) }) : null);
}
function receiptField(e) {
  var box = el('div', { class: 'field' });
  var fileIn = el('input', { type: 'file', accept: 'image/*', hidden: true, onchange: function () {
    var f = fileIn.files && fileIn.files[0]; fileIn.value = '';
    if (!f) return;
    box.replaceChildren(el('div', { class: 'lbl', text: t('receipt') }), el('div', { class: 'hint', text: t('uploading') }));
    compressImage(f, 1600, 0.8).then(function (img) {
      return call('uploadBlob', { memberId: state.me || e.memberId, mime: img.mime, data: img.data }).then(function (r) { blobMem[r.id] = img.url; cachePutBlob(r.id, img.url); e.photo = r.id; draw(); });
    }).catch(function (err) { toast(errText(err), true); draw(); });
  } });
  function draw() {
    box.replaceChildren(el('div', { class: 'lbl', text: t('receipt') }),
      e.photo ? el('div', { class: 'receipt' }, blobImg(e.photo, 'receipt-img'),
        el('button', { class: 'btn secondary small', type: 'button', text: t('removePhoto'), onclick: function () { e.photo = ''; draw(); } }))
        : el('button', { class: 'btn secondary small', type: 'button', onclick: function () { fileIn.click(); } }, '📎 ' + t('addReceipt')),
      fileIn);
  }
  draw();
  return box;
}

boot();
})();
