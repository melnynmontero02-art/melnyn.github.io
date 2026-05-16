(function () {
  "use strict";

  /* ================================================================
     SCROLL-FRAME ENGINE — Ashly Cake's
     121 frames del brownie girando, scrub controlado por scroll
     Patrón: contenedor alto → canvas sticky → scroll mapea a frame
  ================================================================ */

  var TOTAL_FRAMES = 121;
  var FRAMES_DIR   = "frames/";
  var FRAME_PREFIX = "frame_";
  var FRAME_PAD    = 4;
  var FRAME_EXT    = ".webp";
  var PX_PER_FRAME = 14;        // px de scroll por frame → más alto = más lento
  var SCENE_ID     = "hero-scene";
  var CANVAS_ID    = "hero-canvas";

  var images      = new Array(TOTAL_FRAMES);
  var loadedCount = 0;
  var currentFrame = -1;
  var raf         = null;
  var canvas, ctx;

  /* --- rutas --- */
  function frameSrc(i) {
    var n = String(i + 1);
    while (n.length < FRAME_PAD) n = "0" + n;
    return FRAMES_DIR + FRAME_PREFIX + n + FRAME_EXT;
  }

  /* --- dimensiones DPR-aware --- */
  function sizeCanvas(natW, natH) {
    var dpr = window.devicePixelRatio || 1;
    var vw  = window.innerWidth;
    var vh  = window.innerHeight;

    /* fill viewport manteniendo ratio del frame */
    var ratio = natW / natH;
    var drawW, drawH;
    if (vw / vh > ratio) { drawW = vw; drawH = vw / ratio; }
    else                  { drawH = vh; drawW = vh * ratio; }

    canvas.width  = drawW * dpr;
    canvas.height = drawH * dpr;
    canvas.style.width  = drawW + "px";
    canvas.style.height = drawH + "px";
    canvas.style.left   = ((vw - drawW) / 2) + "px";
    canvas.style.top    = ((vh - drawH) / 2) + "px";
    ctx.scale(dpr, dpr);
  }

  /* --- render frame idx --- */
  function renderFrame(idx) {
    idx = Math.max(0, Math.min(TOTAL_FRAMES - 1, idx));
    if (idx === currentFrame) return;
    var img = images[idx];
    if (!img || !img.complete) return;
    currentFrame = idx;
    var dpr = window.devicePixelRatio || 1;
    ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
    ctx.drawImage(img, 0, 0, canvas.width / dpr, canvas.height / dpr);
  }

  /* --- scroll → frame index --- */
  function getIndex() {
    var scene  = document.getElementById(SCENE_ID);
    if (!scene) return 0;
    var top    = scene.getBoundingClientRect().top;
    var scrolled = -top;                               // cuánto hemos bajado dentro de la escena
    var maxScroll = scene.offsetHeight - window.innerHeight;
    var progress = Math.max(0, Math.min(1, scrolled / maxScroll));
    return Math.round(progress * (TOTAL_FRAMES - 1));
  }

  /* --- scroll handler con rAF --- */
  function onScroll() {
    if (raf) return;
    raf = requestAnimationFrame(function () {
      raf = null;
      var idx = getIndex();
      renderFrame(idx);
      updatePanels(idx);
      updateProgress(idx);
    });
  }

  /* --- panels de texto: 3 paneles distribuidos uniformemente --- */
  function updatePanels(idx) {
    /* panel 0: 0 – 35%, panel 1: 36–70%, panel 2: 71–100% */
    var pct = idx / (TOTAL_FRAMES - 1);
    var active = pct < 0.35 ? 0 : pct < 0.70 ? 1 : 2;
    for (var i = 0; i < 3; i++) {
      var panel = document.getElementById("panel-" + i);
      if (!panel) continue;
      var isActive = i === active;
      panel.classList.toggle("visible", isActive);
    }
    /* scroll hint: ocultar después del 5% */
    var hint = document.querySelector(".scroll-hint");
    if (hint) hint.classList.toggle("hidden", pct > 0.05);
  }

  /* --- barra de progreso --- */
  function updateProgress(idx) {
    var fill = document.getElementById("progress-fill");
    if (!fill) return;
    fill.style.width = (idx / (TOTAL_FRAMES - 1) * 100) + "%";
  }

  /* --- altura del scroll-container --- */
  function setSceneHeight() {
    var scene = document.getElementById(SCENE_ID);
    if (!scene) return;
    // viewport + espacio de scroll = vh + frames × px_per_frame
    scene.style.height = (window.innerHeight + TOTAL_FRAMES * PX_PER_FRAME) + "px";
  }

  /* --- preload de frames --- */
  function preload(onReady) {
    /* frame 0 primero para mostrar algo inmediatamente */
    var first = new Image();
    first.onload = function () {
      images[0] = first;
      loadedCount++;
      sizeCanvas(first.naturalWidth, first.naturalHeight);
      renderFrame(0);
      if (loadedCount === TOTAL_FRAMES) onReady();
    };
    first.src = frameSrc(0);

    for (var i = 1; i < TOTAL_FRAMES; i++) {
      (function (idx) {
        var img = new Image();
        img.onload = function () {
          images[idx] = img;
          loadedCount++;
          if (loadedCount === TOTAL_FRAMES) onReady();
        };
        img.onerror = function () {
          loadedCount++;   // contar igual para no bloquear
          if (loadedCount === TOTAL_FRAMES) onReady();
        };
        img.src = frameSrc(idx);
      })(i);
    }
  }

  /* --- resize --- */
  var resizeTimer;
  function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      setSceneHeight();
      var img0 = images[0];
      if (img0 && img0.complete) sizeCanvas(img0.naturalWidth, img0.naturalHeight);
      renderFrame(getIndex());
    }, 120);
  }

  /* --- init --- */
  function init() {
    canvas = document.getElementById(CANVAS_ID);
    if (!canvas) return;
    ctx = canvas.getContext("2d");

    setSceneHeight();
    updatePanels(0);

    preload(function () {
      /* todos cargados: activar scroll scrub */
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll(); // render inicial según posición
    });

    window.addEventListener("resize", onResize, { passive: true });
  }

  /* arrancar cuando el DOM esté listo */
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();
