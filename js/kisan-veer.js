/*! © 2026 Vikrant Kalyan Jadhav — क्रांतिकारकांचे गाव कवठे. All rights reserved / सर्व हक्क राखीव. */
/* kisan-veer.html: language (shared with the main site), listen, share, quiz. Loaded in <head>, so the saved language and colours apply before the first paint. */
(function () {
  var root = document.documentElement;
  function get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var q = new URLSearchParams(location.search).get("lang");
  var lang = q === "en" || q === "mr" ? q : get("lang") === "en" ? "en" : "mr";
  root.lang = lang;
  root.dataset.theme = get("theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

  document.addEventListener("DOMContentLoaded", function () {
    var $ = function (s) { return document.querySelector(s); }, synth = window.speechSynthesis;
    var page = CONFIG.siteUrl.replace(/\/?$/, "/") + "kisan-veer";
    var speak = $("#kvSpeak"), label = speak.innerHTML, right = 0, done = 0;

    function links() {
      $("#kvShare").href = "https://wa.me/?text=" + encodeURIComponent(lang === "mr"
        ? "🇮🇳 *क्रांतिवीर किसन वीर: जीवनदर्शन*\n\nयेरवड्याची भिंत ज्यांना अडवू शकली नाही, ते कवठ्याचे आबासाहेब.\n\n" + page
        : "🇮🇳 *Kisan Veer: a life*\n\nThe freedom fighter of Kavathe whom the walls of Yerawada could not hold.\n\n" + page + "?lang=en");
      $("#kvSend").href = "https://wa.me/" + CONFIG.adminWhatsApp + "?text=" + encodeURIComponent(lang === "mr"
        ? "किसन वीर (आबासाहेब) यांच्याविषयी माहिती / आठवण / फोटो:\n\nमाझे नाव:\nमाहिती:"
        : "About Kisan Veer (Abasaheb):\n\nMy name:\nInformation:");
    }
    function stop() { if (synth) synth.cancel(); speak.innerHTML = label; speak.setAttribute("aria-pressed", "false"); }
    function score() {
      if (done < 5) return;
      var n = lang === "mr" ? "०१२३४५"[right] : right;
      $("#kvScore").textContent = lang === "mr" ? "५ पैकी " + n + " बरोबर. " + (right === 5 ? "शाब्बास!" : "वर वाचा आणि पुन्हा प्रयत्न करा.")
        : n + " out of 5. " + (right === 5 ? "Well done!" : "Read the story above and try again.");
    }
    links();

    $("#kvLang").onclick = function () { lang = lang === "mr" ? "en" : "mr"; set("lang", lang); root.lang = lang; stop(); links(); score(); };

    if (!synth) speak.hidden = true;
    speak.onclick = function () {
      if (speak.getAttribute("aria-pressed") === "true") return stop();
      var c = lang === "mr" ? ".m" : ".e", want = lang === "mr" ? "mr-IN" : "en-IN", voices = synth.getVoices();
      var voice = voices.find(function (v) { return v.lang === want; }) || (lang === "mr" && voices.find(function (v) { return v.lang === "hi-IN"; }));
      var parts = [].slice.call(document.querySelectorAll(".kv-intro " + c + ", #kvLife h3 " + c + ", #kvLife p" + c)).map(function (x) { return x.textContent; });
      synth.cancel();
      // one piece per paragraph: some phones stop in the middle of a long text
      parts.forEach(function (p, i) {
        var u = new SpeechSynthesisUtterance(p); u.lang = want; u.rate = .95; if (voice) u.voice = voice;
        if (i === parts.length - 1) u.onend = stop;
        synth.speak(u);
      });
      speak.textContent = lang === "mr" ? "थांबवा" : "Stop"; speak.setAttribute("aria-pressed", "true");
    };
    addEventListener("pagehide", function () { if (synth) synth.cancel(); });

    document.querySelectorAll("#kvQuiz li").forEach(function (li) {
      var b = li.querySelectorAll("button"), a = +li.dataset.a;
      b.forEach(function (x, i) {
        x.onclick = function () {
          b.forEach(function (y) { y.disabled = true; });
          b[a].className = "ok"; if (i !== a) x.className = "no"; else right++;
          done++; score();
        };
      });
    });
  });
})();
