/* ===== PHC shared script: language switcher, header/footer, navigation, reveal animations ===== */
(function () {
  var COMMON = {
    en: {
      "nav.label": "Navigate between sections",
      "nav.home": "Home",
      "logo.alt": "Primary Healthcare Centres logo",
      "hero.sub": "Physiotherapy Services",
      "lbl.cover": "Cover",
      "lbl.end": "Closing",
      "ft.contact": "Physiotherapy Services | Publications Team",
      "video.fallback": "Your browser does not support video playback.",
      "chip.rep3": "Repetitions: 3 times",
      "chip.hold30": "Hold: 30 seconds",
      "chip.time30": "Time: 30 seconds",
      "ft.msg":
        "Dear Patient, your health matters to us; therefore, if symptoms persist without improvement, we recommend visiting a doctor for reassurance.",
      "ft.msg2": "Wishing you continued health and wellness.",
    },
    hi: {
      "nav.label": "अनुभागों के बीच नेविगेट करें",
      "nav.home": "होम",
      "logo.alt": "प्राथमिक स्वास्थ्य देखभाल केंद्र का लोगो",
      "hero.sub": "फिजियोथेरेपी सेवाएँ",
      "lbl.cover": "मुखपृष्ठ",
      "lbl.end": "समापन",
      "ft.contact": "फिजियोथेरेपी सेवाएँ | प्रकाशन टीम",
      "video.fallback": "आपका ब्राउज़र वीडियो चलाने का समर्थन नहीं करता।",
      "chip.rep3": "दोहराव: 3 बार",
      "chip.hold30": "रुकना: 30 सेकंड",
      "chip.time30": "समय: 30 सेकंड",
      "ft.msg":
        "प्रिय मरीज़, आपका स्वास्थ्य हमारे लिए महत्वपूर्ण है; इसलिए यदि लक्षण बिना किसी सुधार के बने रहते हैं, तो हम तसल्ली के लिए डॉक्टर से परामर्श लेने की सलाह देते हैं।",
      "ft.msg2": "हम आपके निरंतर स्वास्थ्य और कुशलता की कामना करते हैं।",
    },
    ur: {
      "nav.label": "حصوں کے درمیان نیویگیٹ کریں",
      "nav.home": "ہوم",
      "logo.alt": "بنیادی صحت کی دیکھ بھال کے مراکز کا لوگو",
      "hero.sub": "فزیوتھراپی خدمات",
      "lbl.cover": "سرورق",
      "lbl.end": "اختتام",
      "ft.msg":
        "عزیز مریض، آپ کی صحت ہمارے لیے اہم ہے؛ لہٰذا اگر علامات بغیر کسی بہتری کے برقرار رہیں، تو ہم اطمینان کے لیے ڈاکٹر سے رجوع کرنے کا مشورہ دیتے ہیں۔",
      "ft.msg2": " آپ کی دائمی صحت اور تندرستی کے لیے نیک تمنائیں۔",
      "ft.contact": "فزیوتھراپی خدمات | اشاعتی ٹیم",
      "video.fallback": "آپ کا براؤزر ویڈیو چلانے کی سہولت فراہم نہیں کرتا۔",
      "chip.rep3": "تکرار: 3 مرتبہ",
      "chip.hold30": "رکنا: 30 سیکنڈ",
      "chip.time30": "وقت: 30 سیکنڈ",
    },
  };
  var P = window.PAGE_T || {},
    T = {};
  ["en", "hi", "ur"].forEach(function (l) {
    T[l] = Object.assign({}, COMMON[l], P[l] || {});
  });
  var DIR = { ar: "rtl", en: "ltr", hi: "ltr", ur: "rtl" };
  var LOGO =
    "https://raw.githubusercontent.com/physiotherapyphc-prog/home/refs/heads/main/assets/primary-logo-white.png";

  /* ---------- home button: the site root is one level above /assets/ ---------- */
  var SCRIPT = document.currentScript ? document.currentScript.src : "";
  var HOME = SCRIPT ? new URL("../index.html", SCRIPT) : null;
  var IS_HOME =
    !HOME ||
    location.pathname.replace(/index\.html$/, "") ===
      HOME.pathname.replace(/index\.html$/, "");
  var homeHTML = IS_HOME
    ? ""
    : '<a class="home" id="home" href="#" title="الرئيسية">' +
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5M5.5 10v9.5H10v-6h4v6h4.5V10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '<span data-i18n="nav.home">الرئيسية</span></a>';

  /* ---------- global variables ---------- */
  var chrome =
    '<div class="bar" aria-hidden="true"><i id="progress"></i></div>' +
    homeHTML +
    '<div class="lang" role="group" aria-label="اللغة / Language">' +
    '<button type="button" data-lang="ar" lang="ar">العربية</button>' +
    '<button type="button" data-lang="en" lang="en">English</button>' +
    '<button type="button" data-lang="hi" lang="hi">हिन्दी</button>' +
    '<button type="button" data-lang="ur" lang="ur">اردو</button></div>' +
    '<nav class="dots" id="dots" aria-label="التنقل بين الأقسام"></nav>';
  document.body.insertAdjacentHTML("afterbegin", chrome);

  function heroHTML(title, key) {
    return (
      '<section class="slide hero" data-label="الغلاف" data-i18n-label="lbl.cover"><div class="inner">' +
      '<div class="logo-slot"><img src="' +
      LOGO +
      '" alt="شعار مراكز الرعاية الصحية الأولية" data-i18n-alt="logo.alt"></div>' +
      '<h1 data-i18n="' +
      key +
      '">' +
      title +
      "</h1>" +
      '<p data-i18n="hero.sub">خدمات العلاج الطبيعي</p></div><div class="scroll-hint" aria-hidden="true"></div></section>'
    );
  }
  var footerHTML =
    '<section class="slide footer" data-label="الختام" data-i18n-label="lbl.end"><div class="inner">' +
    '<div class="logo-slot rv" style="--i:0"><img src="' +
    LOGO +
    '" alt="شعار مراكز الرعاية الصحية الأولية" data-i18n-alt="logo.alt"></div>' +
    '<p class="rv" style="--i:1" data-i18n="ft.msg">عزيزي المراجع، صحتك تهمنا؛ لذا في حال استمرار الأعراض دون تحسن، نوصي بزيارة الطبيب للاطمئنان.</p>' +
    '<p class="rv" style="--i:2" data-i18n="ft.msg2">تمنياتنا لكم بدوام الصحـة و العافيــة</p>' +
    '<p class="contact rv" style="--i:3" data-i18n="ft.contact">خدمات العلاج الطبيعي | فريق الإصدارات</p></div></section>';

  [].slice.call(document.querySelectorAll("[data-phc]")).forEach(function (el) {
    var box = document.createElement("div");
    box.innerHTML =
      el.dataset.phc === "hero"
        ? heroHTML(el.innerHTML.trim(), el.dataset.titleKey || "hero.title")
        : footerHTML;
    el.replaceWith(box.firstElementChild);
  });

  /* ---------- languages funcion---------- */
  var slides = [].slice.call(document.querySelectorAll(".slide"));
  var dots = document.getElementById("dots");
  var bar = document.getElementById("progress");
  var langBtns = [].slice.call(document.querySelectorAll(".lang button"));
  var texts = [].slice.call(document.querySelectorAll("[data-i18n]"));
  var alts = [].slice.call(document.querySelectorAll("[data-i18n-alt]"));
  var arTitle = document.title,
    arNav = dots.getAttribute("aria-label");

  texts.forEach(function (n) {
    n._ar = n.innerHTML;
  });
  alts.forEach(function (n) {
    n._ar = n.getAttribute("alt");
  });
  slides.forEach(function (s) {
    s._ar = s.dataset.label;
  });

  function tr(lang, key, fb) {
    var d = T[lang];
    return d && d[key] != null ? d[key] : fb;
  }
  function labelOf(s, i, lang) {
    return tr(lang, s.dataset.i18nLabel, s._ar) || "#" + (i + 1);
  }

  slides.forEach(function (s) {
    var b = document.createElement("button");
    b.onclick = function () {
      s.scrollIntoView({ behavior: "smooth" });
    };
    dots.appendChild(b);
  });
  var btns = [].slice.call(dots.children);

  function current() {
    var c = 0,
      m = 1e9;
    slides.forEach(function (s, i) {
      var d = Math.abs(s.getBoundingClientRect().top);
      if (d < m) {
        m = d;
        c = i;
      }
    });
    return c;
  }

  /* ---------- remember the scroll position (back button / home button) ---------- */
  function norm(p) {
    return p.replace(/index\.html$/, "");
  }
  var POS_KEY = "phc-pos:" + norm(location.pathname);
  var navType = "";
  try {
    navType = performance.getEntriesByType("navigation")[0].type;
  } catch (e) {}
  var wantRestore = navType === "back_forward";
  try {
    if (sessionStorage.getItem("phc-restore") === norm(location.pathname))
      wantRestore = true;
    sessionStorage.removeItem("phc-restore");
  } catch (e) {}
  var saved = null;
  try {
    saved = JSON.parse(sessionStorage.getItem(POS_KEY) || "null");
  } catch (e) {}
  var ready = false,
    saveT;
  function savePos() {
    if (!ready) return;
    try {
      var i = current();
      sessionStorage.setItem(
        POS_KEY,
        JSON.stringify({ i: i, off: -slides[i].getBoundingClientRect().top })
      );
    } catch (e) {}
  }
  addEventListener(
    "scroll",
    function () {
      clearTimeout(saveT);
      saveT = setTimeout(savePos, 150);
    },
    { passive: true }
  );
  addEventListener("pagehide", savePos);

  /* ---------- scroll stability ----------
     Snap points and smooth scrolling are paused while web fonts and translated text
     change the page height, otherwise the browser re-snaps to the 2nd section. */
  var root = document.documentElement;
  var touched = 0;
  ["wheel", "touchstart", "keydown", "pointerdown"].forEach(function (ev) {
    addEventListener(
      ev,
      function () {
        touched = Date.now();
      },
      { passive: true }
    );
  });
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  function settle(fn) {
    root.classList.add("phc-init");
    var finished = false,
      tries = 0;
    function finish() {
      if (finished) return;
      finished = true;
      fn();
      root.classList.remove("phc-init");
    }
    function check() {
      if (finished) return;
      void document.body.offsetHeight; /* force layout so the fonts for the visible text start loading */
      (document.fonts && document.fonts.ready
        ? document.fonts.ready
        : Promise.resolve()
      ).then(function () {
        setTimeout(function () {
          if (finished) return;
          /* more fonts started loading in the meantime: wait for them too */
          if (document.fonts && document.fonts.status === "loading" && tries++ < 8)
            return check();
          finish();
        }, 200);
      });
    }
    check();
    setTimeout(finish, 2500); /* safety net */
  }
  function holdPosition(i) {
    var t0 = Date.now();
    root.classList.add("phc-init");
    slides[i].scrollIntoView();
    settle(function () {
      if (touched <= t0) slides[i].scrollIntoView();
    });
  }

  function setLang(lang, user) {
    if (!DIR[lang]) lang = "ar";
    var keep = user ? current() : -1,
      html = document.documentElement;
    html.lang = lang;
    html.dir = DIR[lang];
    document.title = tr(lang, "doc.title", arTitle);
    dots.setAttribute("aria-label", tr(lang, "nav.label", arNav));
    texts.forEach(function (n) {
      n.innerHTML = tr(lang, n.dataset.i18n, n._ar);
    });
    alts.forEach(function (n) {
      n.setAttribute("alt", tr(lang, n.dataset.i18nAlt, n._ar));
    });
    slides.forEach(function (s, i) {
      var l = labelOf(s, i, lang);
      s.dataset.label = l;
      btns[i].setAttribute("aria-label", l);
      btns[i].title = l;
    });
    langBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === lang);
    });
    try {
      localStorage.setItem("phc-lang", lang);
    } catch (e) {}
    try {
      var u = new URL(location.href);
      u.searchParams.set("lang", lang);
      history.replaceState(null, "", u);
    } catch (e) {}
    var homeEl = document.getElementById("home");
    if (homeEl && HOME) {
      homeEl.title = tr(lang, "nav.home", "الرئيسية");
      homeEl.href = HOME.href.split("?")[0] + "?lang=" + lang;
      homeEl.onclick = function () {
        try {
          sessionStorage.setItem("phc-restore", norm(HOME.pathname));
        } catch (e) {}
      };
    }
    if (keep > -1) holdPosition(keep);
  }
  langBtns.forEach(function (b) {
    b.onclick = function () {
      setLang(b.dataset.lang, true);
    };
  });

  /* save languages between pages */
  var start = "ar";
  try {
    start =
      new URLSearchParams(location.search).get("lang") ||
      localStorage.getItem("phc-lang") ||
      "ar";
  } catch (e) {}
  setLang(start, false);
  (function () {
    var t0 = Date.now();
    var idx = -1,
      off = 0;
    if (wantRestore && saved && saved.i >= 0 && saved.i < slides.length) {
      idx = saved.i;
      off = saved.off || 0;
    }
    function targetY() {
      return idx > -1
        ? Math.max(0, slides[idx].getBoundingClientRect().top + window.scrollY + off)
        : 0;
    }
    var locking = true;
    if (idx > -1) {
      root.classList.add("phc-restoring"); /* hidden until the saved spot is in place */
      setTimeout(function () {
        root.classList.remove("phc-restoring");
      }, 1500);
    }
    root.classList.add("phc-init");
    window.scrollTo(0, targetY());
    /* undo any jump caused by fonts or snapping while the page loads */
    addEventListener(
      "scroll",
      function () {
        if (locking && touched <= t0 && Math.abs(window.scrollY - targetY()) > 2)
          window.scrollTo(0, targetY());
      },
      { passive: true }
    );
    settle(function () {
      if (touched <= t0) window.scrollTo(0, targetY());
      locking = false;
      root.classList.remove("phc-restoring");
      ready = true;
    });
  })();

  /* ---------- animations and video ---------- */
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        var on =
          e.isIntersecting &&
          (e.intersectionRatio >= 0.45 ||
            e.intersectionRect.height >= innerHeight * 0.5);
        var i = slides.indexOf(e.target),
          v = e.target.querySelector("video");
        if (on) {
          e.target.classList.add("in");
          btns.forEach(function (b, k) {
            b.classList.toggle("on", k === i);
          });
          if (v) v.play().catch(function () {});
        } else if (!e.isIntersecting) {
          e.target.classList.remove("in");
          if (v) v.pause();
        }
      });
    },
    { threshold: [0, 0.1, 0.2, 0.3, 0.45, 0.6, 0.8, 1] }
  );
  slides.forEach(function (s) {
    io.observe(s);
  });

  function prog() {
    var h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
  }
  addEventListener("scroll", prog, { passive: true });
  prog();

  addEventListener("keydown", function (e) {
    if (e.target.closest && e.target.closest("button, video, a, input")) return;
    var k = e.key,
      i = current();
    if (k === "ArrowDown" || k === "PageDown" || k === " ") {
      e.preventDefault();
      slides[Math.min(i + 1, slides.length - 1)].scrollIntoView({
        behavior: "smooth",
      });
    }
    if (k === "ArrowUp" || k === "PageUp") {
      e.preventDefault();
      slides[Math.max(i - 1, 0)].scrollIntoView({ behavior: "smooth" });
    }
  });
})();
