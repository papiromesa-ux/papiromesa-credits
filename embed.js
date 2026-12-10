/* ============================================================
   PAPIROMESA · embed.js
   Da altura automática a los <iframe data-pm-credits>.
   Uso:
     <iframe data-pm-credits src=".../web/"></iframe>
     <script src=".../embed.js" defer></script>
   (el script se incluye UNA sola vez por página)
   ============================================================ */
(function () {
  "use strict";

  var HEIGHT_FALLBACK = 760;
  var tokens = new WeakMap();

  function randomToken() {
    return "pm-" + Math.random().toString(36).slice(2, 10) +
           Date.now().toString(36).slice(-4);
  }

  function prepare(frame) {
    if (frame.dataset.pmReady === "1") return;
    frame.dataset.pmReady = "1";

    /* Estilos que el snippet no necesita repetir */
    frame.style.width = "100%";
    frame.style.border = "0";
    frame.style.display = "block";
    frame.style.background = "transparent";
    frame.style.overflow = "hidden";

    if (!frame.style.height) {
      frame.style.height =
        (frame.getAttribute("height") || HEIGHT_FALLBACK) + "px";
    }

    frame.setAttribute("scrolling", "no");

    /* Token único: evita que dos paneles se confundan entre sí */
    var token = randomToken();
    tokens.set(frame, token);

    try {
      var url = new URL(frame.getAttribute("src"), window.location.href);
      url.searchParams.set("pm", token);
      frame.src = url.href;
    } catch (e) {
      /* src inválido: se deja como está */
    }
  }

  function init() {
    var frames = document.querySelectorAll("iframe[data-pm-credits]");
    for (var i = 0; i < frames.length; i++) prepare(frames[i]);
  }

  window.addEventListener("message", function (event) {
    var data = event.data;
    if (!data || data.type !== "papiromesa:credits") return;
    if (typeof data.height !== "number") return;

    var frames = document.querySelectorAll("iframe[data-pm-credits]");
    for (var i = 0; i < frames.length; i++) {
      var frame = frames[i];
      if (event.source !== frame.contentWindow) continue;
      if (tokens.get(frame) !== data.token) continue;

      var height = Math.max(1, Math.ceil(data.height));
      frame.style.height = height + "px";
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  /* Reintentar por si se añaden iframes después */
  window.PMCredits = { refresh: init };
})();
