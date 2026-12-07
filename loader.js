
(function () {
  "use strict";

  var CLIENTS = {
    "youma54.youcan.store": "hocine4"
  };

  var host = window.location.hostname.toLowerCase();
  var design = CLIENTS[host];

  if (!design) return;

  var base =
    "https://cdn.jsdelivr.net/gh/Ftah-sahou/youcan-designs@main/" +
    design + "/";

  var link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = base + "style.css";
  document.head.appendChild(link);

  var script = document.createElement("script");
  script.src = base + "script.js";
  script.async = true;
  document.head.appendChild(script);

  window.__hocineOk = design;
})();
