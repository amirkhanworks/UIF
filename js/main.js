/* United India Fabrics: language toggle + WhatsApp links */
(function () {
  "use strict";

  var PHONE = "919028665550";
  var GREETING = {
    en: "Hello United India Fabrics, I would like to know more about your grey fabric.",
    ur: "السلام علیکم یونائیٹڈ انڈیا فیبرکس، میں آپ کے گرے کپڑے کے بارے میں مزید جاننا چاہتا ہوں۔"
  };

  // Urdu copy (English lives in the HTML). Please have a fluent reader check this.
  var UR = {
    "skip": "مواد پر جائیں",
    "nav.about": "ہمارے بارے میں",
    "nav.fabrics": "کپڑے",
    "nav.contact": "رابطہ",
    "hero.title": "گرے کپڑا، مالیگاؤں میں بُنا ہوا",
    "hero.line": "2019 سے کاٹن، پی سی اور پالئیسٹر گرے کپڑے کے پاور لوم مینوفیکچرر۔",
    "cta.wa": "واٹس ایپ پر بات کریں",
    "cta.fabrics": "ہمارے کپڑے دیکھیں",
    "cta.details": "تفصیل پوچھیں",
    "about.eyebrow": "ہمارے بارے میں",
    "about.title": "مالیگاؤں کا ایک بُنائی گھرانہ",
    "about.p1": "مالیگاؤں ہندوستان کے بڑے پاور لوم مراکز میں سے ایک ہے، جہاں بُنائی شہر اور اس کے خاندانوں کی پہچان ہے۔",
    "about.p2": "یونائیٹڈ انڈیا فیبرکس کی بنیاد 2019 میں اسی روایت کو آگے بڑھانے کے لیے رکھی گئی: پورے ہندوستان کے تاجروں اور پروسیسرز کے لیے بھروسے مند گرے کپڑا۔",
    "about.founder": "بانی کی کہانی جلد آ رہی ہے۔",
    "fact.est": "قیام",
    "fact.types": "کپڑوں کی اقسام",
    "fact.place": "مالیگاؤں",
    "fact.district": "ناسک، مہاراشٹر",
    "grey.eyebrow": "بنیادی بات",
    "grey.title": "گرے کپڑا کیا ہے؟",
    "grey.line": "گرے (یا گریج) کپڑا وہ کپڑا ہے جو سیدھا لوم سے اترتا ہے، بلیچ، رنگائی، چھپائی یا فنشنگ سے پہلے۔",
    "step.1": "دھاگا",
    "step.2": "پاور لوم بُنائی",
    "step.3": "گرے کپڑا",
    "step.4": "پروسیسنگ",
    "step.5": "تیار کپڑا",
    "step.tag": "ہمارا کام",
    "fab.eyebrow": "ہمارے کپڑے",
    "fab.title": "ہم کیا بُنتے ہیں",
    "fab.cotton": "کاٹن",
    "fab.cotton.d": "قدرتی اور ہوادار۔ رنگ اور چھپائی اچھی طرح قبول کرتا ہے۔",
    "fab.pc": "پی سی (پولی کاٹن)",
    "fab.pc.d": "پالئیسٹر اور کاٹن کا امتزاج: کاٹن کا آرام، پالئیسٹر کی مضبوطی۔",
    "fab.poly": "پالئیسٹر",
    "fab.poly.d": "مضبوط، پائیدار اور سلوٹ سے محفوظ۔",
    "fab.note": "چوڑائی، کاؤنٹ اور بناوٹ کی تفصیل درخواست پر دی جاتی ہے۔",
    "why.eyebrow": "ہم کیوں",
    "why.title": "خریدار ہمارے ساتھ کیوں کام کرتے ہیں",
    "why.1": "براہِ راست مینوفیکچرر سے",
    "why.1.d": "آپ لوم چلانے والوں سے سیدھے بات کرتے ہیں۔ کوئی بیچ کا آدمی نہیں، کوئی اضافی منافع نہیں۔",
    "why.2": "تین کپڑے، ایک ذریعہ",
    "why.2.d": "کاٹن، پی سی اور پالئیسٹر گرے کپڑا ایک ہی بھروسے مند سپلائر سے۔",
    "why.3": "مالیگاؤں کی جڑیں",
    "why.3.d": "2019 سے ہندوستان کے مشہور پاور لوم شہر میں بُنائی۔",
    "contact.title": "آئیے کپڑے کی بات کریں",
    "contact.line": "معیار، مقدار اور قیمت کے لیے ہمیں واٹس ایپ پر پیغام بھیجیں۔",
    "contact.map": "گوگل میپس میں کھولیں",
    "footer": "© 2026 یونائیٹڈ انڈیا فیبرکس · مالیگاؤں، مہاراشٹر · آپ کے لیے پُرعزم"
  };

  var root = document.documentElement;
  var nodes = document.querySelectorAll("[data-i18n]");
  var EN = {};
  nodes.forEach(function (el) {
    var k = el.getAttribute("data-i18n");
    if (!(k in EN)) EN[k] = el.textContent;
  });

  function waHref(lang) {
    return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(GREETING[lang]);
  }

  // The full Urdu font is large, so load it only when Urdu is used.
  function loadUrduFont() {
    if (document.getElementById("urdu-font")) return;
    var subset = document.getElementById("urdu-font-subset");
    if (subset) subset.remove();
    var l = document.createElement("link");
    l.id = "urdu-font";
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;600&display=swap";
    document.head.appendChild(l);
  }

  function apply(lang) {
    if (lang === "ur") loadUrduFont();
    var dict = lang === "ur" ? UR : EN;
    nodes.forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (dict[k] != null) el.textContent = dict[k];
    });
    root.lang = lang;
    root.dir = lang === "ur" ? "rtl" : "ltr";
    document.querySelectorAll(".js-wa").forEach(function (a) { a.href = waHref(lang); });
    var fab = document.querySelector(".fab");
    if (fab) fab.setAttribute("aria-label", lang === "ur" ? UR["cta.wa"] : EN["cta.wa"]);
    var toggle = document.getElementById("langToggle");
    if (toggle) toggle.setAttribute("aria-pressed", lang === "ur" ? "true" : "false");
  }

  var saved = "en";
  try { saved = localStorage.getItem("uif-lang") === "ur" ? "ur" : "en"; } catch (e) {}
  apply(saved);

  // Hide the floating WhatsApp button while the hero's WhatsApp button is visible
  var fabBtn = document.querySelector(".fab");
  var heroCta = document.querySelector(".hero .btn--wa");
  if (fabBtn && heroCta && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      fabBtn.classList.toggle("is-hidden", entries[0].isIntersecting);
    }).observe(heroCta);
  }

  document.getElementById("langToggle").addEventListener("click", function () {
    var next = root.lang === "ur" ? "en" : "ur";
    apply(next);
    try { localStorage.setItem("uif-lang", next); } catch (e) {}
  });
})();
