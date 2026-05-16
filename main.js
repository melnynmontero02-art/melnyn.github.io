(function () {
  "use strict";

  /* Leer datos: localStorage (admin) tiene prioridad sobre manifest.js */
  var data = (function () {
    try {
      var saved = localStorage.getItem("ac_brand_data");
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return window.__BRAND__ || {};
  })();
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $  = function (s, p) { return (p || document).querySelector(s); };
  var $$ = function (s, p) { return Array.from((p || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c];
    });
  };
  function safe(fn, n) { try { fn(); } catch (e) { console.warn("["+n+"]", e); } }

  /* ---- WHATSAPP con producto prellenado ---- */
  function waProductLink(p) {
    var waNumber = "18299780229";

    // URL absoluta de la foto para que el vendedor sepa qué postre es
    var photoUrl = "";
    try {
      var base = window.location.href.replace(/\/[^/]*$/, "/");
      photoUrl = base + (p.photo_detail || p.photo);
    } catch(e) { photoUrl = p.photo_detail || p.photo; }

    var msg = "¡Hola! Quiero pedir:\n\n"
      + "🍰 *" + p.name + "*\n"
      + "💰 " + p.currency + p.price + " /porción\n\n"
      + "📸 " + photoUrl + "\n\n"
      + "¿Está disponible?";

    return "https://wa.me/" + waNumber + "?text=" + encodeURIComponent(msg);
  }

  /* ---- SPLASH ---- */
  function initSplash() {
    var s = $("#splash"); if (!s) return;
    var hide = function () { s.classList.add("hidden"); };
    var t = setTimeout(hide, 2800);
    window.addEventListener("load", function () { clearTimeout(t); setTimeout(hide, 400); }, { once: true });
  }

  /* ---- YEAR ---- */
  function initYear() { var e = $("#yr"); if (e) e.textContent = new Date().getFullYear(); }

  /* ---- NAV ---- */
  function initNav() {
    var nav = $("#nav"); if (!nav) return;
    var tick = function () { nav.classList.toggle("scrolled", window.scrollY > 40); };
    window.addEventListener("scroll", tick, { passive: true }); tick();
    var b = $(".burger", nav), m = $(".nav-mob", nav);
    if (b && m) {
      b.addEventListener("click", function () {
        var o = m.classList.toggle("open"); b.classList.toggle("open", o); b.setAttribute("aria-expanded", o);
      });
      $$("a", m).forEach(function (a) {
        a.addEventListener("click", function () {
          m.classList.remove("open"); b.classList.remove("open"); b.setAttribute("aria-expanded","false");
        });
      });
    }
  }

  /* ---- REVEALS ---- */
  function initReveals() {
    var els = $$(".reveal"); if (!els.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
    }, { threshold: 0.06, rootMargin: "0px 0px -40px 0px" });
    setTimeout(function () { els.forEach(function (el) { el.classList.add("visible"); }); }, 6000);
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---- MAGNETIC ---- */
  function initMagnetic() {
    if (reduced) return;
    $$(".magnetic").forEach(function (b) {
      b.addEventListener("mousemove", function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = "translate("+(e.clientX-(r.left+r.width/2))*.15+"px,"+(e.clientY-(r.top+r.height/2))*.15+"px)";
      });
      b.addEventListener("mouseleave", function () { b.style.transform = ""; });
    });
  }

  /* ---- SMOOTH SCROLL ---- */
  function initScroll() {
    $$('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var t = document.getElementById(a.getAttribute("href").slice(1));
        if (t) { e.preventDefault(); t.scrollIntoView({ behavior: "smooth" }); }
      });
    });
  }

  /* ---- MOUNTS ---- */
  function mountProducts() {
    var t = $("[data-products]"); if (!t || !data.products) return;
    t.innerHTML = data.products.map(function (p, i) {
      var tc = p.tag ? "tag-"+p.tag.toLowerCase().replace(/[^a-z]/g,"") : "";
      return '<article class="product-card reveal" style="transition-delay:'+(i*.07)+'s" data-id="'+esc(p.id)+'">' +
        '<div class="product-img"><img src="'+esc(p.photo)+'" alt="'+esc(p.name)+'" loading="lazy" width="400" height="300"/>' +
        (p.tag ? '<span class="ptag '+tc+'">'+esc(p.tag)+'</span>' : '') + '</div>' +
        '<div class="product-body"><h3 class="pname">'+esc(p.name)+'</h3>' +
        '<p class="pdesc">'+esc(p.short)+'</p>' +
        '<div class="pfoot"><span class="pprice">'+esc(p.currency)+esc(String(p.price))+'<span>/porción</span></span>' +
        '<a href="'+waProductLink(p)+'" target="_blank" rel="noopener" class="wa-pill">Pedir</a>' +
        '</div></div></article>';
    }).join("");
  }

  function mountProcess() {
    var t = $("[data-process]"); if (!t || !data.process) return;
    t.innerHTML = data.process.map(function (s, i) {
      return '<div class="proceso-card reveal" style="transition-delay:'+(i*.1)+'s">' +
        '<div class="pstep">'+esc(s.step)+'</div><div class="ptitle">'+esc(s.title)+'</div>' +
        '<p class="pdesc">'+esc(s.desc)+'</p></div>';
    }).join("");
  }

  function mountSeasonal() {
    var t = $("[data-seasonal]"); if (!t || !data.seasonal) return;
    t.innerHTML = data.seasonal.map(function (s, i) {
      return '<div class="temporada-card reveal" style="transition-delay:'+(i*.1)+'s">' +
        '<span class="temoji">'+esc(s.emoji)+'</span><div class="tname">'+esc(s.name)+'</div>' +
        '<p class="pdesc">'+esc(s.desc)+'</p></div>';
    }).join("");
  }

  function mountEvents() {
    var t = $("[data-events]"); if (!t || !data.events) return;
    t.innerHTML = data.events.map(function (ev, i) {
      return '<div class="evento-card reveal" style="transition-delay:'+(i*.1)+'s">' +
        '<span class="eicon">'+esc(ev.icon)+'</span><div class="ename">'+esc(ev.name)+'</div>' +
        '<p class="pdesc">'+esc(ev.desc)+'</p></div>';
    }).join("");
  }

  function mountTestimonials() {
    var t = $("[data-testimonials]"); if (!t || !data.testimonials) return;
    t.innerHTML = data.testimonials.map(function (x) {
      return '<div class="tcard">' +
        '<div class="tstars">'+"★".repeat(x.stars||5)+'</div>' +
        '<p class="ttext">"'+esc(x.text)+'"</p>' +
        '<div class="tauthor"><span class="tname">'+esc(x.name)+'</span><span class="tloc">'+esc(x.location)+'</span></div>' +
        '</div>';
    }).join("");
    var dots = $(".test-dots"); if (!dots) return;
    dots.innerHTML = data.testimonials.map(function (_,i) {
      return '<span data-i="'+i+'" class="'+(i===0?"on":"")+'"></span>';
    }).join("");
    dots.addEventListener("click", function (e) {
      var d = e.target.closest("[data-i]"); if (!d) return;
      var idx = parseInt(d.dataset.i, 10);
      var cards = $$(".tcard", t);
      if (cards[idx]) cards[idx].scrollIntoView({ behavior:"smooth", block:"nearest", inline:"start" });
      $$("span", dots).forEach(function (x, i) { x.classList.toggle("on", i===idx); });
    });
  }

  function mountFaq() {
    var t = $("[data-faq]"); if (!t || !data.faqs) return;
    t.innerHTML = data.faqs.map(function (f, i) {
      return '<div class="faq-item"><button class="fq" aria-expanded="false">'+esc(f.q)+
        '<span class="ficon" aria-hidden="true">+</span></button>' +
        '<div class="fa">'+esc(f.a)+'</div></div>';
    }).join("");
    t.addEventListener("click", function (e) {
      var b = e.target.closest(".fq"); if (!b) return;
      var item = b.closest(".faq-item"); var isOpen = item.classList.contains("open");
      $$(".faq-item.open", t).forEach(function (x) { x.classList.remove("open"); $(".fq",x).setAttribute("aria-expanded","false"); });
      if (!isOpen) { item.classList.add("open"); b.setAttribute("aria-expanded","true"); }
    });
  }

  /* ---- COUNT UP ---- */
  function initCountUp() {
    var els = $$("[data-count]"); if (!els.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target; var target = parseInt(el.dataset.count, 10);
        var t0 = performance.now();
        (function loop(now) {
          var p = Math.min((now - t0) / 1200, 1);
          el.textContent = Math.round(p * target);
          if (p < 1) requestAnimationFrame(loop);
        })(t0);
        io.unobserve(el);
      });
    }, { threshold: 0.05 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---- MODAL ---- */
  function initModal() {
    var modal = $("#modal"); if (!modal || !data.products) return;
    var close = function () { modal.hidden = true; document.body.style.overflow = ""; };
    var open  = function (p) {
      $("#m-img").src = p.photo_detail || p.photo; $("#m-img").alt = p.name;
      $("#m-name").textContent = p.name; $("#m-desc").textContent = p.long || p.short;
      $("#m-price").textContent = p.currency + p.price + " /porción";
      $("#m-wa").href = waProductLink(p);
      var tag = $("#m-tag");
      if (p.tag) { tag.textContent = p.tag; tag.className = "ptag tag-"+p.tag.toLowerCase().replace(/[^a-z]/g,""); tag.hidden = false; }
      else tag.hidden = true;
      modal.hidden = false; document.body.style.overflow = "hidden";
    };
    document.addEventListener("click", function (e) {
      var card = e.target.closest(".product-card");
      var wa   = e.target.closest(".wa-pill");
      if (card && !wa) { var p = data.products.find(function (x) { return x.id === card.dataset.id; }); if (p) open(p); }
    });
    $(".modal-bd", modal).addEventListener("click", close);
    $(".modal-x",  modal).addEventListener("click", close);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  /* ---- BOOT ---- */
  function boot() {
    safe(initSplash,  "splash");
    safe(initYear,    "year");
    safe(initNav,     "nav");
    safe(mountProducts,   "products");
    safe(mountProcess,    "process");
    safe(mountSeasonal,   "seasonal");
    safe(mountEvents,     "events");
    safe(mountTestimonials,"testimonials");
    safe(mountFaq,        "faq");
    safe(initModal,   "modal");
    safe(initReveals, "reveals");
    safe(initMagnetic,"magnetic");
    safe(initCountUp, "countup");
    safe(initScroll,  "scroll");
    document.documentElement.classList.add("is-ready");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

})();
