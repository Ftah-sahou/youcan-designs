
(function () {
  var CLIENTS = {
    
    // New client
    "youma54.youcan.store": "hocine1"
  };

  var host = (window.location.hostname || "").toLowerCase();
  var design = CLIENTS[host];

  if (!design) return;

  var base =
    "https://cdn.jsdelivr.net/gh/Ftah-sahou/youcan-designs@main/" +
    design + "/";

  var link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = base + "style.css";

  var ctrl = document.getElementById("custom-colors-controller");

  if (ctrl && ctrl.parentNode) {
    ctrl.parentNode.insertBefore(link, ctrl);
  } else {
    (document.head || document.documentElement).appendChild(link);
  }

  window.__hocineOk = design;

  var script = document.createElement("script");
  script.src = base + "script.js";
  script.async = true;

  (document.head || document.documentElement).appendChild(script);
})();
