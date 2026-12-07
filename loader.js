
/*
 * Central Loader - SAHOU-AL / YouCan Designs
 * Loads the selected design from the personal GitHub repository.
 */

(function () {
  "use strict";

  /* 1. STORE DOMAINS AND DESIGNS */
  var CLIENTS = {
    "youma54.youcan.store": "hocine4"

    // Add other stores when needed:
    // "https://youma54.youcan.store/": "hocine4",
    // "example2.youcan.store": "hocine2",
    // "example3.youcan.store": "hocine3"
  };

  /* 2. DETECT STORE */
  var host = (window.location.hostname || "").toLowerCase();

  var design =
    CLIENTS[host] ||
    CLIENTS[host.replace(/^www\./, "")];

  if (!design) return;

  /* 3. PERSONAL GITHUB CDN */
  var base =
    "https://cdn.jsdelivr.net/gh/Ftah-sahou/youcan-designs@main/" +
    design + "/";

  /* 4. LOAD CSS */
  var link = document.createElement("link");

  link.rel = "stylesheet";
  link.href = base + "style.css";
  link.setAttribute("data-youcan-design", design);

  /* 5. PRESERVE CUSTOM COLOR CONTROLLER ORDER */
  var ctrl = document.getElementById(
    "custom-colors-controller"
  );

  if (ctrl && ctrl.parentNode) {
    ctrl.parentNode.insertBefore(link, ctrl);
  } else {
    (document.head || document.documentElement)
      .appendChild(link);
  }

  window.__hocineOk = design;

  /* 6. LOAD JAVASCRIPT AFTER CSS */
  link.onload = function () {
    var script = document.createElement("script");

    script.src = base + "script.js";
    script.async = true;
    script.setAttribute("data-youcan-design", design);

    script.onload = function () {
      console.info(
        "[YouCan Designs] Loaded successfully:",
        design
      );
    };

    script.onerror = function () {
      console.error(
        "[YouCan Designs] JavaScript failed:",
        script.src
      );
    };

    (document.head || document.documentElement)
      .appendChild(script);
  };

  /* 7. CSS ERROR HANDLING */
  link.onerror = function () {
    console.error(
      "[YouCan Designs] CSS failed:",
      link.href
    );
  };

})();
