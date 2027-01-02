/*! © 2026 Vikrant Kalyan Jadhav — क्रांतिकारकांचे गाव कवठे (krantikarakanchegavkavathe.in). All rights reserved / सर्व हक्क राखीव.
    Copying, reuse or republishing without written permission is not allowed. See LICENSE. */
/* =========================================================
   SITE CONFIGURATION — edit these values for your village
   ========================================================= */
const CONFIG = {
  villageName:   { mr: "कवठे", en: "Kavathe" },
  taluka:        { mr: "वाई", en: "Wai" },
  district:      { mr: "सातारा", en: "Satara" },
  state:         { mr: "महाराष्ट्र", en: "Maharashtra" },
  pincode: "415516",               // Kavathe sub post office (PIN directories; confirm on indiapost.gov.in)

  // Website owner — shown in the footer copyright line
  owner:         { mr: "विक्रांत कल्याण जाधव", en: "Vikrant Kalyan Jadhav" },
  copyrightSince: 2026,

  // Name of the village deity (ग्रामदैवत); its photo is images/village-god.jpg
  villageGod:    { mr: "श्री काळभैरवनाथ व माता जोगेश्वरी", en: "Shri Kalbhairavnath and Mata Jogeshwari" },

  // Admin WhatsApp number (with country code, no + or spaces). Used for
  // "Post an Ad", "Send News" and "Complaint" forms.
  adminWhatsApp: "919970541908",   // TODO: replace with real number
  adminEmail:    "vikrant.jadhav20@gmail.com", // TODO: replace

  // Exact village location (from Google Maps): used for the map and the live weather.
  // The map uses these numbers, not the name, because several villages are called Kavathe.
  // Now: Kavathe Primary Health Centre on OpenStreetMap. TODO: move to the village centre (Gram Panchayat / temple).
  lat: 17.9432163,
  lon: 73.9759442,

  // Visitor counter (free, no sign-up): abacus.jasoncameron.dev. Each browser is counted once.
  // Counts only on the live site; local previews use a separate test counter.
  visitCounter: { namespace: "kavathe-wai", key: "visitors", liveHost: ["kavathe-wai.krantikarakanchegav.workers.dev", "krantikarakanchegavkavathe.in", "www.krantikarakanchegavkavathe.in"] },

  // GitHub repository the Admin panel (admin.html) saves content and photos to.
  repo: { owner: "VikrantJadhav007", name: "kavathe-wai", branch: "main" },

  // Public address of the website (Cloudflare Pages). Used by the tools (sitemap, phone-notification links).
  // To move to your own domain later: node tools/set-domain.js apalekavathe.in
  siteUrl: "https://krantikarakanchegavkavathe.in/",

  // Optional: Firebase Realtime Database config for LIVE shared chat.
  // Leave null to use the local (this-device-only) demo chat.
  // Create a free project at console.firebase.google.com → Realtime Database,
  // then paste the web config object here.
  firebase: null
  /* example:
  firebase: {
    apiKey: "...",
    authDomain: "your-project.firebaseapp.com",
    databaseURL: "https://your-project-default-rtdb.firebaseio.com",
    projectId: "your-project"
  }
  */
};
