
(function () {
  var CLIENTS = {
    "zahwastore.youcan.store": "hocine1",
    "zaidishoop.youcan.store": "hocine2",
    "kartistore.youcan.store": "hocine3",
    "taghaossa.youcan.store": "hocine4",
    "daaykalestore.youcan.store": "hocine4",
    "nbeauty1.youcan.store": "hocine4",
    "riadboutique.store": "hocine4",
    "zerodix1.youcan.store": "hocine3",

    // New client
    "youma54.youcan.store": "hocine4"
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
