# Shafie Hub

A private family hub that installs to the Home Screen on iPhone and Android: shared money tracking, a family chat with discussion threads, a calendar with reminders, bills and renewals, requests and votes, shopping lists, chores, meals, goals, check-ins and push notifications.

- **This repo** is the app's page (GitHub Pages). It holds no family data and no address for it.
- **The data** lives in a Google Sheet behind a Google Apps Script web app (`backend/Code.gs`). Each phone learns where it is from the family link (`?k=…`) and keeps it.
- **Push notifications** are standard Web Push (VAPID, RFC 8291 encryption) sent by the Apps Script itself; the keys stay in Script Properties.

## Updating

1. Change the files here (or rebuild them), commit, and Pages publishes in about a minute.
2. Backend changes: paste `backend/Code.gs` into the Apps Script editor, save, then Deploy → Manage deployments → edit → New version, so the family link stays the same.
3. First install only: run `setupHub` once from the editor (sheets, push keys, 5-minute reminder trigger).
