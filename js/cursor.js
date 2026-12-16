/* Shared custom cursor for interior pages — the small turning diamond.
   The homepage runs its own copy inside main.js; this is the standalone
   version for About, the galleries and the work credit pages. The diamond
   markup lives in each page and its styles live in css/styles.css. */
(function () {
  "use strict";
  var FINE = window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!FINE) return;
  var cursor = document.getElementById("cursor");
  if (!cursor) return;
  var label = cursor.querySelector(".cursor__label");
  document.body.classList.add("cursor-on");

  var x = window.innerWidth / 2, y = window.innerHeight / 2, cx = x, cy = y;
  window.addEventListener("mousemove", function (e) { x = e.clientX; y = e.clientY; });
  (function loop() {
    cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
    cursor.style.transform = "translate(" + cx + "px," + cy + "px) translate(-50%,-50%)";
    requestAnimationFrame(loop);
  })();

  function setState(type) {
    cursor.classList.remove("is-hover", "is-media");
    if (type === "hover") cursor.classList.add("is-hover");
    else if (type === "view" || type === "play") {
      cursor.classList.add("is-media");
      if (label) label.textContent = type === "play" ? "Play" : "View";
    }
  }

  // Photo enlarge buttons read as "View"; everything else interactive is "hover".
  var VIEW = ".pg-fig__btn";
  var targets = document.querySelectorAll("a[href], button, [data-cursor]");
  [].forEach.call(targets, function (el) {
    var type = el.getAttribute("data-cursor");
    if (!type) type = (el.matches && el.matches(VIEW)) ? "view" : "hover";
    el.addEventListener("mouseenter", function () { setState(type); });
    el.addEventListener("mouseleave", function () { setState(null); });
  });
})();
