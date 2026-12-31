# क्रांतिकारकांचे गाव कवठे — Kavathe Village Website (कवठे, ता. वाई, जि. सातारा)

A bilingual (Marathi / English), mobile-first village website for **Kavathe (Kawathe), Tal. Wai, Dist. Satara**, built from the same code as *आपले खानापूर* as a **separate copy** (the Khanapur site and its repository are not touched). Plain HTML/CSS/JS: no build step.

- **Hosting:** Cloudflare Workers, static assets only (free) → https://kavathe-wai.krantikarakanchegav.workers.dev/ (until an own domain is added)
- **Repository:** `VikrantJadhav007/kavathe-wai` (the Admin panel saves here; Cloudflare republishes every push)

## 🚀 Go live — step by step (one time)
1. **GitHub:** create an **empty** repository `kavathe-wai` (Public; *no* README, licence or .gitignore). Then in this folder:
   ```
   git remote add origin https://github.com/VikrantJadhav007/kavathe-wai.git
   git push -u origin main
   ```
2. **Cloudflare (done this way):** dash.cloudflare.com → *Workers & Pages* → *Create* → *Import a repository* → `kavathe-wai`. This makes a **Worker** named `kavathe-wai` that serves the files as static assets (settings in `wrangler.jsonc`; deploy command `npx wrangler deploy`). Every push to `main` publishes again (Workers Builds).
   - Address: https://kavathe-wai.krantikarakanchegav.workers.dev/ (Worker name + the account's workers.dev subdomain).
   - Another address later (own domain, a Pages project, or a new workers.dev subdomain): `node tools/set-domain.js <new address>`, then commit and push.
3. **Admin login:** https://kavathe-wai.krantikarakanchegav.workers.dev/admin.html → ⭐ Super Admin login with a GitHub fine-grained token for **kavathe-wai only** (Contents: Read and write). Do not reuse the Khanapur token.
4. **Own domain (optional, later):** buy it (e.g. `apalekavathe.in`) and add it to Cloudflare (*Add a domain*; the registrar then uses Cloudflare's nameservers) → Worker `kavathe-wai` → *Settings* → *Domains & Routes* → *Add* → *Custom domain* → then `node tools/set-domain.js apalekavathe.in` (it also bumps `CACHE` in `sw.js`), commit and push.
5. **Chat, SOS phone alerts, 🔔 notifications (optional):** create a **new** free Firebase project (e.g. `kavathe-chat`; never reuse the Khanapur project) and follow Admin → 💬 गप्पा and Admin → 🚨 SOS → ⚙️ सेटअप. The service-account JSON goes into the **kavathe-wai** repository secret `FIREBASE_SERVICE_ACCOUNT`.

**Cloudflare notes:** `wrangler.jsonc` makes a wrong address show `404.html` with a real 404 status, and `.assetsignore` keeps `.github`, the README and config files off the website. Cloudflare opens `x.html` as `/x` (307 redirect), e.g. `/privacy`, `/admin`: both kinds of link work. `sw.js` never keeps such redirected answers, so the installed app keeps opening. A Cloudflare **Pages** project would also serve these files as they are (Framework None, no build command, output directory `/`; address `kavathe-wai.pages.dev`).

## ✅ Before telling the village — fill in
| What | Where |
|---|---|
| Gram Daivat name + photo, village gajar | `js/config.js` → `villageGod`; photo `images/village-god.jpg` (then point the centre hero photo in `index.html` to it); the gajar line (e.g. "🚩 … चांगभलं! 🚩") goes where the comment in the `index.html` hero says |
| Map pin | `js/config.js` → `lat`, `lon` (now: Kavathe Primary Health Centre on OpenStreetMap; move it to the Gram Panchayat / temple) |
| Admin WhatsApp number & e-mail | `js/config.js` → `adminWhatsApp`, `adminEmail` (complaints / news / ads arrive here) |
| Gram Panchayat & office-bearers | Admin → संपर्क (the roles are ready; a role shows once a name is filled in) |
| Village history, traditions, groups (Haripath, bhajani mandal, school…) | Admin → इतिहास, उपक्रम |
| News, photos, events, notices | Admin |
| Share picture | `images/og-banner.jpg` (WhatsApp preview; made from `tools/og-banner.html`): redo it after the Gram Daivat photo is in |

## What came from Khanapur — and what did not
- **Kept (useful for every village):** government schemes (🎯 माझ्यासाठी योजना, pensions), health tips, farming guides and the monthly farming calendar, education / career / technology guides, money tips, Satara-district tourism, quiz, दिनविशेष, festival list (the panchang is calculated for Kavathe's location), emergency numbers, useful links, WhatsApp channels.
- **Not copied:** Khanapur news, ads, people (birthdays, pride, talent), Gram Panchayat names, history, photos, aarti audio, PDF booklets, the launch (लोकार्पण) screen, admins, SOS contact list, complaint-report key, Firebase settings, visitor counts (Kavathe has its own counter `kavathe-wai`).
- **Village facts used** (Census 2011, village code 563095, via census2011.co.in and villageinfo.in; please confirm): population 4,051 (2,013 men, 2,038 women), 915 households, literacy 87.92 %, area 1,161 ha, net sown area 759 ha; PIN 415516 (PIN directories).

## ⚙️ Automatic jobs (GitHub Actions in this repository)
| Workflow | What | Needs |
|---|---|---|
| `mandi.yml` | Wai & Satara APMC rates → `data/mandi.json` | nothing |
| `tech.yml` | technology headlines + `sitemap.xml`, 4 times a day | nothing |
| `webp.yml` | light WebP copies of new photos (also Admin uploads) | nothing |
| `sos.yml`, `sos-test.yml`, `notify.yml` | phone alerts / notifications | Firebase (step 5); without it they only log a warning |
| `firebase-rules.yml` | updates the Firebase rules (run by hand) | Firebase |

Every commit (Admin saves and the bots) makes Cloudflare publish again (Workers Builds, 1–2 minutes). The free plan has **3,000 build minutes a month**, one build at a time; the bots make roughly 4–6 commits a day, which leaves plenty for Admin saves. Visits to the website's files (static assets) are free and unlimited.

## Daily updates — Admin panel (`/admin.html`)
Content is edited **without code** at **https://kavathe-wai.krantikarakanchegav.workers.dev/admin.html** (also linked as "🔐 Admin" in the footer). Works on mobile.

- Every tab of the website has an admin tab: news & tributes, power/water notices & water schedule, jobs, agriculture, education & library, history & village stats, Haripath / Bhajani Mandal / school / cricket / Sainik Sanghatna, birthdays, talent, thoughts/riddles/proverbs/jokes, quiz, events & poll, photo gallery, business ads & village market, emergency fund (with a one-click "record donation"), Panchayat / emergency numbers / links, and About.
- Add, edit, delete and reorder entries; pick photos straight from the phone (resized automatically to max 1280 px and uploaded to `images/uploads/`). Filling Marathi only is fine — the English page falls back to Marathi.
- **💾 Save** writes `data/content.json` (plus any new photos) to this repository as one commit; Cloudflare republishes in 1–2 minutes. Expired notices, tributes, market ads and jobs are marked and can be cleared with one click.

**Login (one time per device):** each admin uses their own GitHub **fine-grained token**:
GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token →
Repository access: *Only select repositories* → `kavathe-wai` → Repository permissions → **Contents: Read and write** (nothing else) → Generate → paste it on the admin login page.
The token stays only in that browser (untick "remember" on shared phones and log out when done). Never share a token on WhatsApp or anywhere else.

**Admins and audit history:** the repository owner is the **Super Admin** and logs in with their own GitHub token (⭐ Super Admin लॉगिन). Up to 5 more admins log in with an **admin name and password** that the Super Admin creates in **👥 Admins**, a tab only the Super Admin sees. Those admins need no GitHub account.

- **How their saves work:** the Super Admin makes a separate fine-grained token with only *Contents: Read and write* on this repository. For each admin, that token is encrypted with their password (PBKDF2-SHA256, 310,000 rounds, AES-256-GCM) and stored in `data/admins.json`. Only the encrypted copy is stored, never the token or the password.
- **Passwords** are 12 random characters made by the portal and shown once, with copy and WhatsApp buttons. A forgotten password gets a new one with 🔑.
- **Removing or switching off an admin:** they still know their old password, and the old encrypted copy stays in git history. So make a new token, press **♻️ टोकन बदला** (this gives everyone new passwords), then delete the old token on GitHub.
- **Attribution:** saves by these admins are commits under the Super Admin's account that end with `Admin: <name> (key:<admin name>)`.

**📜 बदल इतिहास**, also Super Admin only, lists every change: who made it, when, and the before → after values. It can be filtered by admin.

**For developers:** `js/data.js` holds the default content; `data/content.json` overrides the sections listed in `js/content-keys.js`. Because the Admin panel commits to `main`, always `git pull --rebase` before pushing code changes. `node tools/export-content.js --force` rebuilds content.json from data.js (this discards Admin edits). `admin.html?demo` opens the editor read-only with the local content for testing.

## Features
- Own look, different from the Khanapur site (`css/kavathe.css`, loaded after `css/style.css`): Kavathe as a village of revolutionaries, like a wood-block poster of the 1942 march. Indigo night, rising sun, saffron news line, green footer, block-print icons (`images/icons.svg`), portraits as commemorative stamps
- Hero banner: "क्रांतिकारकांचे गाव कवठे" over an original drawing (`images/morcha-sky.svg`, `images/morcha.svg`) with waving flags (`js/flags.js`). The flags carry the charkha, as in 1942; the Ashoka Chakra came on 22 July 1947
- "स्वातंत्र्याची गाथा": names of freedom fighters from Admin → अभिमान → "आमचे जवान व स्वातंत्र्यसैनिक", status "स्वातंत्र्यसैनिक"; empty places of honour until names are added
- One-tap Marathi ⇄ English switch (the choice is remembered)
- Scrolling news ticker, daily updates with category filters
- WhatsApp share, native share and 🔊 read-aloud on every news/job card
- Jobs with live deadline countdowns
- Agriculture news, market-rate table, links to government schemes
- Live 5-day weather (Open-Meteo, no API key needed) with an automatic farming tip
- Education news, scholarship info, links to study material
- History timeline, events with an "add to calendar" button, a question-of-the-day poll
- Photo gallery with lightbox; ads with Call/WhatsApp buttons
- "Post an ad", "send news" and "complaint" forms that open WhatsApp to the admin, so no server is needed
- Village chat
- Emergency numbers (tap to call), Gram Panchayat contacts, map
- Site search (press `/`), dark mode, font-size controls, mobile bottom nav
- Installable as a phone app (PWA) that works offline
- Opens instantly on repeat visits, even on a weak signal: `sw.js` serves the page, code and photos from the phone, and the last content is kept on the phone until the fresh copy arrives. **Bump `CACHE` in `sw.js` on every deploy that changes `index.html`, `css/`, `js/` or `images/`**, or phones keep the old files. Admin edits (`data/*.json`) need no bump.

## Live chat for everyone (optional)
Out of the box, chat messages and poll votes are saved **only on the device that sent them**. To make them shared and live:
1. Create a free project at https://console.firebase.google.com and add a **Realtime Database**.
2. Paste the web-app config into `firebase:` in `js/config.js`.
3. Set database rules so that people can only add data, not delete it.

This also turns on the visitor counter and shared poll results.

## Live market rates (बाजारभाव)
The rates table shows real daily APMC rates for **Wai** and **Satara**. Visitors can switch between them with the tabs. The rates come from the Maharashtra State Agricultural Marketing Board (MSAMB, www.msamb.com), where the market committees upload them each day.
- `tools/update-mandi.js` fetches the rates and saves them to `data/mandi.json`. It needs Node.js 18 or newer and no API key.
- To update by hand, run `node tools/update-mandi.js` and then upload `data/mandi.json`.
- To update automatically, host the site on GitHub. `.github/workflows/mandi.yml` runs the script every hour from 3:47 PM to 11:47 PM IST (and at 7:47 AM), so the same day's rates appear as soon as the market uploads them. It commits only when the rates change. GitHub sometimes starts scheduled jobs late, which is why it runs several times.

### Technology news (तंत्रज्ञान tab)
- `tools/update-tech.js` reads public RSS feeds (ABP Majha, The Hindu, Indian Express, ET Tech, Business Standard, Mint) and saves headlines, links and sources to `data/tech-news.json`. No API key.
- `.github/workflows/tech.yml` runs it 4 times a day. Feeds are listed at the top of the script.
- Blogs, trends, cyber-safety tips, apps, courses and tech words are edited in the Admin panel (💻 तंत्रज्ञान).
- To add markets, edit the `MARKETS` list at the top of the script. For example: Karad 105, Phaltan 106, Lonand 069, Vaduj 169.
- If `data/mandi.json` is missing, the sample rates in `MANDI` (`js/data.js`) are shown and labelled "नमुना दर".
- When the site is opened straight from disk (file://), the browser blocks reading the JSON, so you will see the sample rates. Use a web server or the hosted site to see the real ones.

## SOS emergency alerts (🚨 SOS)
Only logged-in admins can send an SOS. Visitors can only turn alerts on or off for their own phone. Admin → 🚨 SOS:
- **Send:** pick the type (fire, flood, leopard, missing person…), write what happened and the place, and press **🚨 SOS पाठवा**. This commits `data/sos.json`.
- **Phones:** `.github/workflows/sos.yml` runs `tools/send-sos.js`, which sends a notification (sound + vibration, stays on screen) to every phone that pressed **🔔 सूचना चालू करा** on the website. It also writes the alert to Firebase `/sos`, so open pages show it at once. It takes about a minute. iPhones get alerts only from the installed app (iOS 16.4+).
- **Website:** a full-screen red alert with a siren (phones play sound only after a tap, so the siren button pulses until pressed) and a red bar at the top until the alert ends or expires (6 hours by default).
- **WhatsApp:** websites cannot send WhatsApp messages or start WhatsApp calls by themselves. The admin page gives a one-tap **send to WhatsApp groups** button, and for every person on the SOS contact list a 💬 button (message ready, just press Send) and a 📞 phone-call button.
- **Contact list:** stored in `data/sos-contacts.json` encrypted with an SOS password (PBKDF2 + AES-256-GCM in the browser). Without the password the file is unreadable, so it is safe in the public repository. If the password is lost, the list cannot be recovered. Add only people who agreed; the website's **📲 WhatsApp SOS यादीत नाव नोंदवा** link lets villagers ask to join.
- **End:** **✅ SOS बंद करा** sends an "all clear" notification and removes the alert from the website.
- **Villagers report, the admin confirms:** anyone can press **🆘 आपत्कालीन माहिती कळवा**: it is under the SOS card on the home page and under the emergency numbers, and `/#report` opens it directly (handy for a QR-code poster). The form shows 112/108/101/100 first, then asks for the type, what happened, the place (with an optional GPS map link), name and mobile. It sends the report from the villager's own phone by WhatsApp, SMS (works without internet) or a call, only to the SOS contact number (Admin → 🚨 SOS → ⚙️ सेटअप; if empty, `adminWhatsApp` in `js/config.js`), never to the village. The WhatsApp message ends with an `admin.html#sosr=…` link that opens 🚨 SOS with the form filled in and a button to call the reporter. The admin calls back to check, then presses SOS. Nothing is stored online, and the link does nothing without an admin login.

One-time setup for phone notifications (free; steps also shown in Admin → 🚨 SOS → ⚙️ SOS सेटअप):
1. In the Firebase project used for chat, add a **Web app** and paste its `firebaseConfig` into the admin page. Then generate a **Web Push certificate** (Cloud Messaging tab) and paste the key. Both are public by design.
2. Project settings → Service accounts → **Generate new private key**. Add the whole JSON file as the GitHub repository secret `FIREBASE_SERVICE_ACCOUNT`, then delete the downloaded file. Keep it secret: never commit it or share it.
3. Paste the updated `tools/firebase-chat-rules.json` into Realtime Database → Rules. `/sos` is read-only for visitors, and phones can register their own notification ID but cannot read anyone else's.
4. Press **🧪 चाचणी सूचना पाठवा** in the admin page. It sends a test only to that admin's own phone (`data/sos-test.json`, `.github/workflows/sos-test.yml`).

Without step 2 the website alert and WhatsApp tools still work; only the phone notifications are skipped (the workflow logs a warning).

### Village news notifications (🔔, separate from SOS)
Villagers can press **🔔 सूचना चालू करा** (under the SOS card on the home page) to get ordinary village updates on their phone. It uses the same Firebase set-up as SOS alerts, but the phone IDs are kept separately under `/newsTokens`, so turning one on or off does not affect the other.
- **Send:** Admin → **🔔 सूचना**: write a title and message (or fill it from the latest news, power/water notice or next event) and press **🔔 सूचना पाठवा**. This commits `data/notify.json`; `.github/workflows/notify.yml` runs `node tools/send-sos.js notify`, which sends it and reports the number of phones in Firebase `/notify`. The link in a notification always opens this website.
- **One-time setup:** the Firebase rules need two new sections (`newsTokens`, `notify`), already in `tools/firebase-chat-rules.json`. Either paste that file into Realtime Database → Rules, or run GitHub → Actions → **Firebase rules** → Run workflow (it uses the `FIREBASE_SERVICE_ACCOUNT` secret, logs the old rules as a backup, and stops without changing anything if the live rules have sections the file does not). Until then the 🔔 card stays hidden on the website.

### Section views (📈)
Each section of the home page is counted once per browser per day when it fills the screen for 1.5 seconds (anonymous, on the same free abacus counter as the visitor count: keys `s-YYYYMM-<section>`; local previews use `-test` keys). Admin → **📈 आकडेवारी** shows the counts for the last three months.

## Visitor counter
The 👁️ count in the top bar and footer shows unique visitors. Each browser or phone is counted once, and open pages refresh the number every minute. It uses the free abacus.jasoncameron.dev counter (`visitCounter` in `js/config.js`). Only visits to the live site count; local previews use a separate `visitors-test` counter. The counter resets if the site gets no visits for about 6 months.

## Village Emergency Fund (ग्राम आपत्कालीन निधी)
UPI payments cannot be read automatically, so the amount on the site is updated by hand after you check each payment:
1. When a donor sends their payment screenshot on WhatsApp, check that the money reached the UPI account.
2. In `js/data.js` → `FUND`, increase `collected` by the amount, add 1 to `donors`, and set `updated` to today's date.
3. Optional: add the donor to `recent` (only with their permission), or set a `goal` to show a progress bar.
4. Commit and push. The site updates in about a minute.
Until the village trust's account is ready, `qr` and `upi` in `FUND` are empty and the site shows "गाव ट्रस्टचा QR कोड लवकरच दिसेल". To go live, upload the trust's QR and fill in `qr`, `upi` and `payee` (Admin → गाव आपत्कालीन निधी).

## Entertainment & Talent (मनोरंजन व कलागुण)
- **Publishing villagers' work:** people send it with the "तुमची कला पाठवा" button, which opens WhatsApp to the admin. After checking it, add an entry to `TALENT` in `js/data.js`. The comment above `TALENT` lists the fields: poem, blog, art, video or activity. Put pictures in `images/talent/`. For a video, give only its YouTube ID.
- **Children's work:** publish it only with a parent's permission.
- **Sample entries:** the two entries marked `sample: true` are demos. Remove them once real work arrives.
- **Likes:** like counts are shared across all visitors, using the same free counter as the visitor count.
- **Daily fun:** the thought, riddle, proverb and joke change each day, from `FUN` in `js/data.js`. Quiz questions are in `QUIZ`. Add more items to any of these lists.

## Birthday wishes corner (वाढदिवस शुभेच्छा)
- **Adding a birthday:** people request it with the "वाढदिवस नोंदवा" button, which opens WhatsApp to the admin. Add each one to `BIRTHDAYS` in `js/data.js` with `date: "MM-DD"`. Photos are optional; put them in `images/birthdays/`.
- **What visitors see:** on the day, the person's card appears with confetti and in the news ticker. Visitors can send wishes on WhatsApp, and the "💐 N people sent wishes" count is shared across visitors. Birthdays in the next 7 days are listed as upcoming.
- **Privacy:** only the day and month are shown. Add a birthday only with the person's or family's consent.

## Water & power notices, tributes and village market
All three are edited in `js/data.js`. The comment above each list explains its fields.
- **`NOTICES.water`:** the regular water supply times for each area. Today's times appear in the notice strip at the top of the home page and in the "पाणीपुरवठा व वीज" card in the Contact section.
- **`NOTICES.alerts`:** one-off power, water or other notices. Each shows from the day before its date until its end date, in the top strip, the ticker and the Contact card. Old notices drop off automatically.
- **`TRIBUTES`:** add only at the family's request. Each shows at the top of Village News for 30 days, with rites, date, time and place. Visitors can tap "श्रद्धांजली अर्पण करा" (a shared count) or share on WhatsApp.
- **`BAZAR`:** free buy, sell and rent ads from villagers, which hide automatically after 30 days. Ads can be in Marathi only.
- **How requests arrive:** villagers send notices, tributes and ads through WhatsApp forms that come to the admin number.

## Image credits
- `images/shivaji-maharaj.jpg`: portrait of Chhatrapati Shivaji Maharaj, c. 1680s, British Museum. Public domain, via Wikimedia Commons (`Shivaji_British_Museum.jpg`). Cropped for the site.
- `images/sambhaji-maharaj.jpg`: late-17th-century painting, British Library. Public domain, via Wikimedia Commons.

## Licence

Copyright (c) 2026 Vikrant Kalyan Jadhav. **All rights reserved.** This repository is public only for hosting; it is not open source. No part of the code or content may be copied, reused or republished without written permission. See [LICENSE](LICENSE).
