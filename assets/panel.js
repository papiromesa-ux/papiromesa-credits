/* ============================================================
   PAPIROMESA · panel.js
   - Año dinámico en los créditos.
   - Avisa al padre de su altura real para que el <iframe>
     se ajuste solo (ver embed.js).
   ============================================================ */
(function () {
  "use strict";

  /* Año */
  var year = String(new Date().getFullYear());
  var years = document.querySelectorAll("[data-year]");
  for (var i = 0; i < years.length; i++) {
    years[i].textContent = year;
  }

  /* Altura para el embed */
  var token = null;
  try {
    token = new URLSearchParams(window.location.search).get("pm");
  } catch (e) {
    token = null;
  }

  var lastHeight = 0;

  function measure() {
    var height = Math.ceil(document.body.getBoundingClientRect().height);
    if (height < 1 || height === lastHeight) return;
    lastHeight = height;

    try {
      window.parent.postMessage(
        { type: "papiromesa:credits", token: token, height: height },
        "*"
      );
    } catch (e) {
      /* sin padre accesible: no pasa nada */
    }
  }

  if ("ResizeObserver" in window) {
    new ResizeObserver(measure).observe(document.body);
  } else {
    window.addEventListener("resize", measure, { passive: true });
  }

  window.addEventListener("load", measure);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(measure);
  }

  measure();
})();
