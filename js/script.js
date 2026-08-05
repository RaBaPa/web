/* ==========================================================================
   RABAPA — script.js
   Dvě jednoduché věci:
   1) Přepínání jazyka CS/EN (a jeho zapamatování pro příště).
   2) Otevírání/zavírání mobilního menu.
   Vše je psáno bez frameworků — čistý JavaScript, žádné závislosti,
   žádné externí knihovny = menší plocha pro chyby a bezpečnostní rizika.
   ========================================================================== */

(function () {
  "use strict";

  var STORAGE_KEY = "rabapa-lang";
  var DEFAULT_LANG = "en";

  function getSavedLang() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      // Pokud je localStorage nedostupný (např. striktní nastavení
      // soukromí v prohlížeči), web pořád funguje, jen si nezapamatuje
      // volbu jazyka mezi návštěvami.
      return null;
    }
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* tiše ignorovat */
    }
  }

  function applyLang(lang) {
    var dict = window.TRANSLATIONS && window.TRANSLATIONS[lang];
    if (!dict) return;

    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    // Meta tagy pro SEO (title, description) se aktualizují zvlášť,
    // protože nejsou "viditelný" text v DOMu.
    if (dict["meta.home.title"] && document.body.dataset.page === "home") {
      document.title = dict["meta.home.title"];
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute("content", dict["meta.home.description"]);
    }

    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      var isActive = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  function initLangSwitch() {
    var lang = getSavedLang() || DEFAULT_LANG;
    applyLang(lang);

    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var newLang = btn.getAttribute("data-lang");
        saveLang(newLang);
        applyLang(newLang);
      });
    });
  }

  function initMobileNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".main-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  function initYear() {
    var yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLangSwitch();
    initMobileNav();
    initYear();
  });
})();
