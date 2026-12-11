// AuraMetrics site: language switcher (EN default), support e-mail and the
// «Contact us for teams» mail link.
// English text lives in index.html; other languages in i18n.js.
(function () {
  "use strict";

  var LANGS = ["en", "de", "fr", "es", "ar", "ja", "uk", "ru"];
  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  var buttons = Array.prototype.slice.call(document.querySelectorAll("[data-lang]"));

  // English originals, read once from the page.
  var en = { "meta.title": document.title, "mail.subject": "AuraMetrics for teams" };
  nodes.forEach(function (n) { en[n.getAttribute("data-i18n")] = n.innerHTML.trim(); });

  // The support address is defined once, in index.html (#support-email).
  var emailEl = document.getElementById("support-email");
  var email = emailEl ? emailEl.textContent.trim() : "";
  var emailHtml = '<a href="mailto:' + email + '">' + email + "</a>";

  function pick(lang) {
    var dict = (window.AM_I18N && window.AM_I18N[lang]) || {};
    return function (key) { return dict[key] || en[key]; };
  }

  function apply(lang) {
    if (LANGS.indexOf(lang) < 0) lang = "en";
    var t = pick(lang);
    nodes.forEach(function (n) {
      n.innerHTML = t(n.getAttribute("data-i18n")).split("{email}").join(emailHtml);
    });
    document.title = t("meta.title");
    Array.prototype.forEach.call(document.querySelectorAll(".js-email"), function (a) {
      a.href = "mailto:" + email;
      a.textContent = email;
    });
    var teams = document.getElementById("teams-cta");
    if (teams && email) {
      teams.href = "mailto:" + email + "?subject=" + encodeURIComponent(t("mail.subject"));
    }
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    var url = new URL(window.location.href);
    if (lang === "en") url.searchParams.delete("lang"); else url.searchParams.set("lang", lang);
    window.history.replaceState(null, "", url);
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () { apply(b.getAttribute("data-lang")); });
  });

  // English by default; a shared link may carry ?lang=de etc.
  apply(new URL(window.location.href).searchParams.get("lang") || "en");
})();
