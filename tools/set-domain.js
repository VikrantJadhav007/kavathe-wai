#!/usr/bin/env node
/*
  Moves the website to a new address in every file that mentions it (meta tags, sitemap, robots.txt,
  install steps, notification links, licence/readme), and lets the visitor counter count on it.
    node tools/set-domain.js apalekavathe.in          (own domain, after adding it in Cloudflare Pages)
    node tools/set-domain.js kavathe-wai-abc.pages.dev (if Cloudflare gave the project another name)
    node tools/set-domain.js kavathe-wai.NAME.workers.dev (a Cloudflare Worker address)
  It also bumps CACHE in sw.js so phones fetch the new files. Then: commit and push.
*/
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const host = String(process.argv[2] || "").trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(host)) { console.error("Usage: node tools/set-domain.js <domain>   e.g. apalekavathe.in"); process.exit(1); }

const cfgFile = path.join(ROOT, "js/config.js");
let cfg = fs.readFileSync(cfgFile, "utf8");
const old = ((cfg.match(/siteUrl:\s*"https:\/\/([^/"]+)\/?"/) || [])[1] || "").toLowerCase();
if (!old) { console.error("CONFIG.siteUrl not found in js/config.js"); process.exit(1); }
if (old === host) { console.log("Already " + host); process.exit(0); }

// the visitor counter must count on both addresses while people still use the old one
cfg = cfg.replace(/liveHost:\s*\[([^\]]*)\]/, (m, list) => {
  const hosts = list.split(",").map(s => s.trim().replace(/^"|"$/g, "")).filter(Boolean);
  for (const h of [host, host.startsWith("www.") || /\.(pages|workers)\.dev$/.test(host) ? "" : "www." + host]) if (h && !hosts.includes(h)) hosts.push(h);
  return "liveHost: [" + hosts.map(h => `"${h}"`).join(", ") + "]";
});
fs.writeFileSync(cfgFile, cfg);

const files = ["index.html", "admin.html", "privacy.html", "kisan-veer.html", "robots.txt", "sitemap.xml", "README.md", "LICENSE", "sw.js", "manifest.json"]
  .concat(fs.readdirSync(path.join(ROOT, "js")).filter(f => f.endsWith(".js")).map(f => "js/" + f))
  .concat(fs.readdirSync(path.join(ROOT, "css")).filter(f => f.endsWith(".css")).map(f => "css/" + f))
  .concat(fs.readdirSync(path.join(ROOT, "tools")).filter(f => f.endsWith(".js")).map(f => "tools/" + f));
let n = 0;
for (const f of files) {
  const p = path.join(ROOT, f); if (!fs.existsSync(p)) continue;
  const s = fs.readFileSync(p, "utf8");
  // keep the old host in liveHost (config) and in this script's own examples
  if (f === "tools/set-domain.js") continue;
  let out = s;
  if (f === "js/config.js") {
    // everywhere except the liveHost list (it keeps the old address too)
    const m = s.match(/liveHost:\s*\[[^\]]*\]/), i = m ? m.index : s.length, j = m ? i + m[0].length : s.length;
    out = (s.slice(0, i).split(old).join(host) + s.slice(i, j) + s.slice(j).split(old).join(host))
      .replace(/siteUrl:\s*"https:\/\/[^"]+"/, `siteUrl: "https://${host}/"`);
  } else out = s.split(old).join(host);
  if (f === "sw.js") out = out.replace(/(CACHE\s*=\s*"[a-z-]*v)(\d+)"/, (m, a, v) => `${a}${+v + 1}"`);
  if (out !== s) { fs.writeFileSync(p, out); n++; console.log("updated " + f); }
}
console.log(`\n${old} → ${host} in ${n} files (sw.js CACHE bumped). Now commit and push.`);
