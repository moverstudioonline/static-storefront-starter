// static-storefront-starter — minimal JS, no framework.
//
// Two jobs only:
// 1. Point category links at the hidden shop URL from config.example.js.
//    The hrefs in the HTML already carry the placeholder address, so the
//    pages work with JavaScript disabled too.
// 2. Keep the decorative layer inert: aria-hidden, out of the tab order,
//    never intercepting clicks (pointer-events: none lives in the CSS).
(function () {
  "use strict";

  var config = window.STOREFRONT_CONFIG || {};
  var shopUrl = config.shopUrl || "https://example.com/shop/";

  document.querySelectorAll("[data-shop-link]").forEach(function (link) {
    var path = link.getAttribute("data-shop-link") || "";
    link.href = shopUrl.replace(/\/?$/, "/") + path.replace(/^\//, "");
  });

  document.querySelectorAll(".decor").forEach(function (el) {
    el.setAttribute("aria-hidden", "true");
    el.setAttribute("tabindex", "-1");
    if ("inert" in el) {
      el.inert = true;
    }
  });

  var year = document.querySelector("[data-year]");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();
