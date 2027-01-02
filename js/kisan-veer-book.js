/*! © 2026 Vikrant Kalyan Jadhav — क्रांतिकारकांचे गाव कवठे. All rights reserved / सर्व हक्क राखीव. */
/* kisan-veer.html: reads the biography inside the page (pdf.js, Apache-2.0, loaded only when the book is opened).
   The close button, the phone's Back button and Esc close only the book; the page below stays where it was. */
(function () {
  var FILE = "pdf/kisan-veer-jeevandarshan.pdf", KEY = "kvBookPage", lib = null, cur = null;
  var mr = function () { return document.documentElement.lang !== "en"; };
  var w = function (m, e) { return mr() ? m : e; };
  var num = function (n) { return mr() ? String(n).replace(/\d/g, function (d) { return "०१२३४५६७८९"[d]; }) : String(n); };
  var page = function () { return CONFIG.siteUrl.replace(/\/?$/, "/") + "kisan-veer"; };

  function share() {
    var title = w("क्रांतीवीर किसन वीर: जीवन दर्शन", "Krantiveer Kisan Veer: Jeevan Darshan");
    var text = "📖 " + title + "\n" + w("संपूर्ण पुस्तक इथे वाचा:", "Read the whole book here:"), url = page() + (mr() ? "" : "?lang=en") + "#pustak";
    var wa = function () { window.open("https://wa.me/?text=" + encodeURIComponent(text + "\n" + url), "_blank", "noopener"); };
    if (navigator.share) navigator.share({ title: title, text: text, url: url }).catch(function (e) { if (e && e.name !== "AbortError") wa(); });
    else wa();
  }

  function close(fromBack) {
    if (!cur) return;
    var c = cur; cur = null;
    if (c.io) c.io.disconnect();
    try { if (c.task) c.task.destroy(); } catch (e) {}
    removeEventListener("resize", c.resize);
    c.el.remove(); document.body.classList.remove("kvb-open");
    document.querySelectorAll("body > header, body > main, body > footer").forEach(function (x) { x.inert = false; });
    if (c.from) c.from.focus({ preventScroll: true });
    if (!fromBack && history.state && history.state.kvBook) history.back();
  }

  async function open(from) {
    if (cur) return;
    if (window.speechSynthesis && document.querySelector('#kvSpeak[aria-pressed="true"]')) document.querySelector("#kvSpeak").click();
    var el = document.createElement("div"), c = cur = { el: el, from: from, resize: function () {} };
    el.className = "kvb"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", w("पुस्तक", "Book"));
    el.innerHTML = '<div class="kvb-bar"><button type="button" class="kvb-x">✕ ' + w("बंद करा", "Close") + '</button><span></span>' +
      '<a class="kvb-b" download href="' + FILE + '">' + w("डाउनलोड", "Download") + '</a><button type="button" class="kvb-b kvb-s">' + w("शेअर", "Share") + '</button></div>' +
      '<div class="kvb-body" tabindex="0"><p class="kvb-msg" role="status">' + w("पुस्तक उघडत आहे…", "Opening the book…") + '</p></div>' +
      '<div class="kvb-foot" hidden><output></output><input type="range" min="1" value="1" aria-label="' + w("पान निवडा", "Choose a page") + '"><button type="button" class="kvb-b kvb-z" aria-pressed="false">' + w("अक्षर मोठे", "Larger text") + '</button></div>';
    document.body.appendChild(el); document.body.classList.add("kvb-open");
    document.querySelectorAll("body > header, body > main, body > footer").forEach(function (x) { x.inert = true; });
    history.pushState({ kvBook: 1 }, "");
    var $ = function (s) { return el.querySelector(s); }, body = $(".kvb-body"), msg = $(".kvb-msg"), out = $("output"), range = $("input");
    $(".kvb-x").onclick = function () { close(); }; $(".kvb-s").onclick = share; saveLink($("a")); $(".kvb-x").focus();

    try {
      if (!lib) {
        var src = new URL("js/vendor/pdfjs/pdf.min.js", document.baseURI).href;
        try { lib = await import(src); } catch (e) { lib = await import(src + "?r=" + Date.now()); }
        lib.GlobalWorkerOptions.workerSrc = new URL("js/vendor/pdfjs/pdf.worker.min.js", document.baseURI).href;
      }
      if (cur !== c) return;
      c.task = lib.getDocument({ url: new URL(FILE, document.baseURI).href, isEvalSupported: false });
      c.task.onProgress = function (p) { if (p.total && msg.isConnected) msg.textContent = w("पुस्तक उघडत आहे… ", "Opening the book… ") + num(Math.min(100, Math.round(100 * p.loaded / p.total))) + "%"; };
      var doc = await c.task.promise; if (cur !== c) return;
      var v1 = (await doc.getPage(1)).getViewport({ scale: 1 }), total = doc.numPages, pages = [], now = 1, timer;
      if (cur !== c) return;
      body.textContent = "";
      for (var n = 1; n <= total; n++) { var d = document.createElement("div"); d.className = "kvb-p"; d.dataset.n = n; d.style.aspectRatio = v1.width + " / " + v1.height; body.appendChild(d); pages.push(d); }

      // only pages near the screen keep a picture, so a phone does not run out of memory on a long book
      var drop = function (d) { if (d.job) { d.job.cancel(); d.job = null; } if (d.firstChild) { d.firstChild.width = 0; d.textContent = ""; } d.at = 0; };
      var draw = async function (d) {
        var width = d.clientWidth; if (d.at === width) return; drop(d); d.at = width;
        try {
          var p = await doc.getPage(+d.dataset.n); if (cur !== c || d.at !== width) return;
          var s = width * Math.min(2, devicePixelRatio || 1) / p.getViewport({ scale: 1 }).width, v = p.getViewport({ scale: s }), cv = document.createElement("canvas");
          cv.width = Math.floor(v.width); cv.height = Math.floor(v.height);
          d.job = p.render({ canvasContext: cv.getContext("2d"), viewport: v, canvas: cv }); await d.job.promise;
          if (d.at !== width) { cv.width = 0; return; }
          d.job = null; d.replaceChildren(cv);
        } catch (e) { if (d.at === width) d.at = 0; }
      };
      c.io = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.near = e.isIntersecting; if (e.isIntersecting) draw(e.target); else drop(e.target); }); }, { root: body, rootMargin: "1200px 0px" });
      var show = function (n) { now = n; out.textContent = num(n) + " / " + num(total); range.value = n; range.setAttribute("aria-valuetext", out.textContent); };
      var go = function (n) { body.scrollTop = pages[n - 1].offsetTop - 8; show(n); };
      var where = function () { var mid = body.scrollTop + body.clientHeight / 2, lo = 0, hi = total - 1; while (lo < hi) { var m = (lo + hi + 1) >> 1; if (pages[m].offsetTop <= mid) lo = m; else hi = m - 1; } return lo + 1; };
      range.max = total; $(".kvb-foot").hidden = false;
      var old = 1; try { old = +localStorage.getItem(KEY) || 1; } catch (e) {}
      go(Math.min(total, Math.max(1, old)));
      pages.forEach(function (d) { c.io.observe(d); });
      body.onscroll = function () { var n = where(); if (n !== now) show(n); clearTimeout(timer); timer = setTimeout(function () { try { localStorage.setItem(KEY, now); } catch (e) {} }, 300); };
      range.oninput = function () { go(+range.value); };
      var again = function (n) { go(n); pages.forEach(function (d) { if (d.near) draw(d); }); };
      $(".kvb-z").onclick = function () { var n = now, on = body.classList.toggle("big"); this.setAttribute("aria-pressed", on); again(n); body.scrollLeft = on ? (body.scrollWidth - body.clientWidth) / 2 : 0; };
      var width0 = body.clientWidth;
      c.resize = function () { if (body.clientWidth === width0) return; width0 = body.clientWidth; again(now); };
      addEventListener("resize", c.resize);
      body.focus({ preventScroll: true });
    } catch (e) {
      if (cur !== c) return;
      console.warn("book", e && e.message);
      body.innerHTML = '<p class="kvb-msg" role="alert">' + w("पुस्तक उघडता आले नाही. इंटरनेट तपासा, पुस्तक बंद करून पुन्हा उघडा किंवा डाउनलोड करा.", "The book could not be opened. Check your internet, close the book and open it again, or download it.") + "</p>";
    }
  }

  // iPhone app: a plain PDF link would fill the app with no way back, so it opens in the sheet that has a Done button
  function saveLink(a) { if (navigator.standalone) { a.removeAttribute("download"); a.target = "_blank"; a.rel = "noopener"; } }

  addEventListener("popstate", function () { close(true); });
  addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-kvb=read]").forEach(function (b) { b.onclick = function () { open(b); }; });
    document.querySelector("[data-kvb=share]").onclick = share;
    saveLink(document.querySelector("[data-kvb=save]"));
  });
})();
