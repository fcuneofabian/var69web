/* =========================================================
   EL VAR 69 RESTOBAR — Interacciones
   JavaScript sin dependencias. Datos y configuración se editan
   en js/config.js y js/data.js.
   ========================================================= */

(function () {
  "use strict";

  var CONFIG = window.VAR69_CONFIG || {};
  var DATA = window.VAR69_DATA || { events: [], promotions: [] };
  var body = document.body;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var scrollBehavior = function () {
    return reduceMotion.matches ? "auto" : "smooth";
  };
  var $ = function (selector, context) {
    return (context || document).querySelector(selector);
  };
  var $$ = function (selector, context) {
    return Array.prototype.slice.call((context || document).querySelectorAll(selector));
  };

  var ICONS = {
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h15M13 5l7 7-7 7"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 12H5M11 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h15M13 5l7 7-7 7"/></svg>'
  };

  var SOCIAL_ICONS = {
    instagram:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4Zm0 7.75a3.05 3.05 0 1 1 0-6.1 3.05 3.05 0 0 1 0 6.1Zm6-7.95a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM12 4.6c2.35 0 2.63.01 3.56.05.93.05 1.43.2 1.76.33.44.17.76.38 1.09.71.33.33.54.65.71 1.09.13.33.28.83.33 1.76.04.93.05 1.21.05 3.56s-.01 2.63-.05 3.56c-.05.93-.2 1.43-.33 1.76-.17.44-.38.76-.71 1.09-.33.33-.65.54-1.09.71-.33.13-.83.28-1.76.33-.93.04-1.21.05-3.56.05s-2.63-.01-3.56-.05c-.93-.05-1.43-.2-1.76-.33a2.95 2.95 0 0 1-1.09-.71 2.95 2.95 0 0 1-.71-1.09c-.13-.33-.28-.83-.33-1.76C4.61 14.63 4.6 14.35 4.6 12s.01-2.63.05-3.56c.05-.93.2-1.43.33-1.76.17-.44.38-.76.71-1.09.33-.33.65-.54 1.09-.71.33-.13.83-.28 1.76-.33C9.37 4.61 9.65 4.6 12 4.6Z"/></svg>',
    facebook:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M13.6 21.9v-7.8H16l.4-2.9h-2.8V9.3c0-.85.23-1.43 1.45-1.43h1.55V5.3c-.27-.04-1.2-.12-2.28-.12-2.26 0-3.8 1.38-3.8 3.9v2.02H8.2v2.9h2.32v7.8h3.08Z"/></svg>',
    tiktok:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M13.1 3h2.35c.2 1.7 1.2 2.95 2.9 3.28v2.38a5.4 5.4 0 0 1-2.9-.9v6.36c0 3.25-2.2 5.31-5.13 5.31-2.88 0-5.02-2.06-5.02-4.9 0-2.83 2.2-4.95 5.13-4.95.3 0 .6.03.87.09v2.5a2.4 2.4 0 0 0-.87-.16c-1.5 0-2.6 1.1-2.6 2.57 0 1.5 1.1 2.52 2.5 2.52 1.63 0 2.7-1.13 2.7-3.02V3Z"/></svg>'
  };

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (match) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[match];
    });
  }

  function formatDate(value) {
    var date = new Date(value + "T12:00:00");
    if (isNaN(date.getTime())) return String(value);
    return date.toLocaleDateString("es-PE", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  /* ----------------------- Header ------------------------ */
  function initHeader() {
    var header = $("[data-header]");
    if (!header) return;

    var update = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  /* --------------------- Menú móvil ----------------------- */
  function initMobileNav() {
    var toggle = $(".nav-toggle");
    var panel = $("#mobile-nav");
    var main = $("#contenido");
    var footer = $(".site-footer");
    if (!toggle || !panel) return;

    startClosed();

    function startClosed() {
      panel.setAttribute("inert", "");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
    }

    function openNav() {
      if (body.classList.contains("nav-open")) return;
      body.classList.add("nav-open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Cerrar menú");
      panel.removeAttribute("inert");
      if (main) main.setAttribute("inert", "");
      if (footer) footer.setAttribute("inert", "");
      window.setTimeout(function () {
        if (!body.classList.contains("nav-open")) return;
        var firstLink = panel.querySelector("a, button");
        if (firstLink) firstLink.focus();
      }, 80);
    }

    function closeNav() {
      if (!body.classList.contains("nav-open")) return;
      body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
      panel.setAttribute("inert", "");
      if (main) main.removeAttribute("inert");
      if (footer) footer.removeAttribute("inert");
      toggle.focus({ preventScroll: true });
    }

    toggle.addEventListener("click", function () {
      if (body.classList.contains("nav-open")) {
        closeNav();
      } else {
        openNav();
      }
    });

    panel.addEventListener("click", function (event) {
      var link = event.target.closest("a");
      if (link) {
        body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Abrir menú");
        panel.setAttribute("inert", "");
        if (main) main.removeAttribute("inert");
        if (footer) footer.removeAttribute("inert");
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1180) closeNav();
    });
  }

  /* -------------------- Scroll spy ------------------------ */
  function initScrollSpy() {
    var sections = $$("main section[id]");
    if (!sections.length || !("IntersectionObserver" in window)) return;

    var setActive = function (id) {
      $$("[data-navlink]").forEach(function (link) {
        var isActive = link.getAttribute("href") === "#" + id;
        link.classList.toggle("is-active", isActive);
        if (isActive) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-42% 0px -53% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  /* ----------------------- Reveal -------------------------- */
  function initReveal() {
    var elements = $$("[data-reveal]");
    if (!elements.length) return;

    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
      elements.forEach(function (element) {
        element.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.08 }
    );

    elements.forEach(function (element) {
      observer.observe(element);
    });
  }

  /* --------------------- Hero media ------------------------ */
  function initHeroMedia() {
    var container = $("[data-hero-media]");
    if (!container) return;

    var base = $("[data-hero-base]", container);
    var video = $("[data-hero-video]", container);
    var mobile = window.matchMedia("(max-width: 720px)");
    var saveData = !!(navigator.connection && navigator.connection.saveData);
    var slowConnection = !!(navigator.connection && /2g/.test(navigator.connection.effectiveType || ""));

    function selectedImages() {
      var source = mobile.matches
        ? container.getAttribute("data-hero-images-mobile")
        : container.getAttribute("data-hero-images");
      return String(source || "")
        .split(",")
        .map(function (item) { return item.trim(); })
        .filter(Boolean);
    }

    var images = selectedImages();
    var index = 0;
    var timer = null;
    var slideshowStarted = false;
    var videoPhase = false;

    function syncBase() {
      images = selectedImages();
      if (!base || !images.length) return;
      var current = base.getAttribute("src");
      index = Math.max(0, images.indexOf(current));
      if (index === 0 && current !== images[0]) {
        base.src = images[0];
      }
    }

    function stopTimer() {
      if (timer) {
        window.clearTimeout(timer);
        timer = null;
      }
    }

    function stopSlideshow() {
      stopTimer();
      slideshowStarted = false;
    }

    function showImage(src) {
      if (!base || !src) return;
      base.classList.remove("is-active");
      window.setTimeout(function () {
        base.src = src;
        base.classList.add("is-active");
      }, 260);
    }

    function startSlideshow() {
      if (slideshowStarted || images.length < 2) return;
      slideshowStarted = true;
      (function tick() {
        timer = window.setTimeout(function () {
          if (document.hidden) {
            tick();
            return;
          }
          syncBase();
          index = (index + 1) % images.length;
          showImage(images[index]);
          tick();
        }, 8000);
      })();
    }

    function hideVideo() {
      if (!video) return;
      videoPhase = false;
      container.classList.remove("is-video-playing");
      video.classList.add("is-hidden");
      video.pause();
      video.removeAttribute("src");
      video.load();
    }

    function fallbackToSlideshow() {
      stopTimer();
      hideVideo();
      if (!reduceMotion.matches) startSlideshow();
    }

    function shouldPlayVideo() {
      if (!video) return false;
      if (reduceMotion.matches) return false;
      if (saveData || slowConnection) return false;
      if (mobile.matches) return false;
      return true;
    }

    function showVideo() {
      if (!video || !videoPhase) return;
      stopTimer();
      video.classList.remove("is-hidden");
      video.currentTime = 0;
      var playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(function () { fallbackToSlideshow(); });
      }
    }

    function showImagePhase() {
      if (!video || !videoPhase) return;
      container.classList.remove("is-video-playing");
      video.classList.add("is-hidden");
      video.pause();
      syncBase();
      if (images.length > 1) {
        index = (index + 1) % images.length;
        showImage(images[index]);
      }
      stopTimer();
      function resumeVideo() {
        if (!videoPhase) return;
        if (document.hidden) {
          timer = window.setTimeout(resumeVideo, 500);
          return;
        }
        showVideo();
      }
      timer = window.setTimeout(resumeVideo, 8000);
    }

    syncBase();

    if (!shouldPlayVideo()) {
      fallbackToSlideshow();
      return;
    }

    var videoSrc = video.getAttribute("data-hero-video-src");
    if (!videoSrc) {
      fallbackToSlideshow();
      return;
    }

    var fallback = window.setTimeout(fallbackToSlideshow, 12000);

    video.addEventListener("playing", function () {
      videoPhase = true;
      container.classList.add("is-video-playing");
      window.clearTimeout(fallback);
    });

    video.addEventListener("ended", function () {
      if (!videoPhase) return;
      window.clearTimeout(fallback);
      showImagePhase();
    });

    video.addEventListener("error", function () {
      window.clearTimeout(fallback);
      fallbackToSlideshow();
    });

    document.addEventListener("visibilitychange", function () {
      if (!video || !videoPhase) return;
      if (document.hidden) {
        video.pause();
      } else if (!video.classList.contains("is-hidden")) {
        var playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(function () { fallbackToSlideshow(); });
        }
      }
    });

    videoPhase = true;
    video.src = videoSrc;
    video.loop = false;
    video.load();

    try {
      var playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(function () { fallbackToSlideshow(); });
      }
    } catch (error) {
      fallbackToSlideshow();
    }

    window.addEventListener("pagehide", stopSlideshow);
  }

  /* --------------------- Parallax hero --------------------- */
  function initParallax() {
    var media = $(".hero-media");
    if (!media) return;

    var frame = null;

    function update() {
      if (reduceMotion.matches || window.innerWidth < 900) {
        media.style.transform = "";
        return;
      }
      var offset = Math.min(window.scrollY, window.innerHeight);
      media.style.transform = "translate3d(0, " + (offset * 0.12).toFixed(2) + "px, 0)";
    }

    window.addEventListener(
      "scroll",
      function () {
        if (frame) return;
        frame = window.requestAnimationFrame(function () {
          frame = null;
          update();
        });
      },
      { passive: true }
    );

    update();
  }

  /* ----------------------- Carousel ------------------------ */
  function initCarousel(root) {
    if (!root) return;
    var viewport = $("[data-carousel-viewport]", root);
    var track = $(".carousel-track", root);
    var dotsWrap = $("[data-carousel-dots]", root);
    var prev = $("[data-carousel-prev]", root);
    var next = $("[data-carousel-next]", root);
    if (!viewport || !track) return;

    var dots = [];
    var lastPages = 0;
    var frame = null;

    function pagesCount() {
      return Math.max(1, Math.ceil((viewport.scrollWidth - 2) / viewport.clientWidth));
    }

    function buildDots(pages) {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = "";
      dots = [];
      for (var i = 0; i < pages; i += 1) {
        var dot = document.createElement("button");
        dot.type = "button";
        dot.className = "carousel-dot";
        dot.setAttribute("aria-label", "Ir al grupo " + (i + 1) + " de " + pages);
        (function (index) {
          dot.addEventListener("click", function () {
            viewport.scrollTo({ left: index * viewport.clientWidth, behavior: scrollBehavior() });
          });
        })(i);
        dotsWrap.appendChild(dot);
        dots.push(dot);
      }
    }

    function update() {
      var max = viewport.scrollWidth - viewport.clientWidth;
      root.classList.toggle("is-static", max <= 4);

      var pages = pagesCount();
      if (pages !== lastPages) {
        lastPages = pages;
        buildDots(pages);
      }

      var current = Math.min(pages - 1, Math.round(viewport.scrollLeft / viewport.clientWidth));
      dots.forEach(function (dot, index) {
        var active = index === current;
        dot.classList.toggle("is-active", active);
        if (active) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }
      });

      if (prev) prev.disabled = viewport.scrollLeft <= 2;
      if (next) next.disabled = max > 0 && viewport.scrollLeft >= max - 2;
    }

    function schedule() {
      if (frame) return;
      frame = window.requestAnimationFrame(function () {
        frame = null;
        update();
      });
    }

    function move(direction) {
      viewport.scrollBy({ left: direction * viewport.clientWidth * 0.9, behavior: scrollBehavior() });
    }

    if (prev) prev.addEventListener("click", function () { move(-1); });
    if (next) next.addEventListener("click", function () { move(1); });

    viewport.addEventListener("scroll", schedule, { passive: true });
    viewport.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        move(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        move(-1);
      }
    });

    if ("ResizeObserver" in window) {
      new ResizeObserver(schedule).observe(viewport);
    } else {
      window.addEventListener("resize", schedule);
    }

    update();
  }

  function carouselMarkup(itemsHtml, label) {
    return (
      '<div class="carousel" data-carousel>' +
      '<div class="carousel-viewport" data-carousel-viewport tabindex="0" role="region" aria-label="' +
      escapeHtml(label) +
      '">' +
      '<div class="carousel-track">' +
      itemsHtml +
      "</div></div>" +
      '<div class="carousel-footer">' +
      '<div class="carousel-dots" data-carousel-dots></div>' +
      '<div class="carousel-arrows">' +
      '<button type="button" class="carousel-arrow" data-carousel-prev aria-label="Anterior">' +
      ICONS.prev +
      "</button>" +
      '<button type="button" class="carousel-arrow" data-carousel-next aria-label="Siguiente">' +
      ICONS.next +
      "</button>" +
      "</div></div></div>"
    );
  }

  /* ----------------------- Eventos ------------------------- */
  function eventCard(event, index) {
    var accent = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(event.accent || "")
      ? event.accent
      : "#00DFF0";
    var dateText = event.date ? formatDate(event.date) : event.dateLabel || "Fecha por confirmar";
    var day = event.dayLabel || "Próx.";
    var reference = event.reference
      ? '<span class="event-ref">Referencial<br />por confirmar</span>'
      : "";

    return (
      '<article class="event-card" style="--card-accent:' +
      escapeHtml(accent) +
      '">' +
      '<div class="event-card__top">' +
      '<span class="event-tag">' +
      escapeHtml(event.category) +
      "</span>" +
      reference +
      "</div>" +
      '<p class="event-card__when">' +
      '<span class="event-card__day">' +
      escapeHtml(day) +
      "</span>" +
      '<span class="event-card__date">' +
      escapeHtml(dateText) +
      "</span>" +
      "</p>" +
      "<h3>" +
      escapeHtml(event.title) +
      "</h3>" +
      "<p>" +
      escapeHtml(event.description) +
      "</p>" +
      '<div class="event-card__footer">' +
      '<button type="button" class="event-card__cta" data-reserve data-event="' +
      escapeHtml(event.title) +
      '">Reservar ' +
      ICONS.arrow +
      "</button>" +
      '<span class="event-card__index" aria-hidden="true">' +
      String(index + 1).padStart(2, "0") +
      "</span>" +
      "</div>" +
      '<span class="event-card__watermark" aria-hidden="true">69</span>' +
      "</article>"
    );
  }

  function initEvents() {
    var region = $("#events-carousel");
    if (!region) return;

    var events = Array.isArray(DATA.events) ? DATA.events : [];
    var activeFilter = "all";

    function render() {
      var filtered = events.filter(function (event) {
        return activeFilter === "all" || event.filter === activeFilter;
      });

      if (!filtered.length) {
        region.innerHTML =
          '<div class="events-empty">La cartelera se actualizará pronto. Consulta por la próxima fecha.</div>';
        return;
      }

      var html = filtered.map(eventCard).join("");
      region.innerHTML = carouselMarkup(html, "Cartelera musical de EL VAR 69");
      initCarousel($("[data-carousel]", region));
    }

    $$(".filter").forEach(function (button) {
      button.addEventListener("click", function () {
        activeFilter = button.getAttribute("data-filter") || "all";
        $$(".filter").forEach(function (item) {
          var active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", active ? "true" : "false");
        });
        render();
      });
    });

    render();
  }

  /* --------------------- Promociones ----------------------- */
  function promoCard(promo) {
    var media = promo.image
      ? '<div class="promo-card__media"><img src="' +
        escapeHtml(promo.image) +
        '" alt="' +
        escapeHtml(promo.title || "Promoción de EL VAR 69") +
        '" loading="lazy" decoding="async" /></div>'
      : "";
    var meta = [
      promo.price ? "Precio: " + promo.price : "",
      promo.validity || "",
      promo.conditions || ""
    ]
      .filter(Boolean)
      .map(function (item) {
        return "<span>" + escapeHtml(item) + "</span>";
      })
      .join("");
    var metaBlock = meta ? '<div class="promo-card__meta">' + meta + "</div>" : "";

    return (
      '<article class="promo-card">' +
      media +
      '<div class="promo-card__body">' +
      "<h3>" +
      escapeHtml(promo.title) +
      "</h3>" +
      "<p>" +
      escapeHtml(promo.description) +
      "</p>" +
      metaBlock +
      '<button type="button" class="btn btn--dark btn--small" data-reserve data-event="' +
      escapeHtml(promo.title) +
      '">Reservar</button>' +
      "</div></article>"
    );
  }

  function initPromotions() {
    var region = $("#promotions-region");
    if (!region) return;
    var promotions = Array.isArray(DATA.promotions) ? DATA.promotions : [];
    if (!promotions.length) return;

    region.innerHTML =
      '<div class="promo-grid">' + promotions.map(promoCard).join("") + "</div>";
  }

  /* -------------------- Configuración ---------------------- */
  function applyConfig() {
    var hours = (CONFIG.hours || "").trim();
    $$("[data-hours]").forEach(function (element) {
      element.textContent = hours || "Por confirmar";
    });

    $$("[data-year]").forEach(function (element) {
      element.textContent = String(new Date().getFullYear());
    });

    if (CONFIG.mapsUrl) {
      $$("[data-map-link]").forEach(function (link) {
        link.href = CONFIG.mapsUrl;
      });
    }

    if (CONFIG.directionsUrl) {
      $$("[data-directions-link]").forEach(function (link) {
        link.href = CONFIG.directionsUrl;
      });
    }

    var whatsappDigits = String(CONFIG.whatsapp || "").replace(/\D/g, "");
    $$("[data-whatsapp-contact]").forEach(function (link) {
      if (whatsappDigits) {
        link.hidden = false;
        link.href =
          "https://wa.me/" +
          whatsappDigits +
          "?text=" +
          encodeURIComponent("Hola, EL VAR 69. Quisiera consultar por una reserva.");
      } else {
        link.hidden = true;
        link.removeAttribute("href");
      }
    });

    var socials = CONFIG.socials || {};
    $$("[data-social-link]").forEach(function (link) {
      var key = link.getAttribute("data-social-link");
      var url = String((socials && key && socials[key]) || "").trim();
      if (url) link.href = url;
    });
  }

  /* ---------------------- Reservas ------------------------- */
  function initReservation() {
    var dialog = $("#reservation-dialog");
    if (!dialog) return;

    var form = $("#reservation-form");
    var result = $("[data-reservation-result]", dialog);
    var summary = $("[data-reservation-summary]", dialog);
    var contextEl = $("[data-dialog-context]", dialog);
    var errorEl = $("[data-form-error]", form);
    var copyStatus = $("[data-copy-status]", dialog);
    var whatsappLink = $("[data-whatsapp]", dialog);
    var dateInput = $("#res-date");
    var lastTrigger = null;
    var submitted = false;
    var dialogContext = "";

    if (dateInput) {
      var now = new Date();
      var localToday = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 10);
      dateInput.min = localToday;
    }

    function openDialog(context) {
      dialogContext = context || "";
      lastTrigger = document.activeElement;

      if (contextEl) {
        contextEl.textContent = dialogContext ? "Consulta sobre: " + dialogContext : "";
        contextEl.hidden = !dialogContext;
      }

      if (errorEl) errorEl.hidden = true;
      if (copyStatus) copyStatus.textContent = "";
      form.hidden = false;
      result.hidden = true;

      if (!dialog.open) dialog.showModal();
      body.classList.add("dialog-open");

      window.setTimeout(function () {
        var name = $("#res-name");
        if (name) name.focus();
      }, 60);
    }

    function closeDialog() {
      if (dialog.open) dialog.close();
    }

    document.addEventListener("click", function (event) {
      var trigger = event.target.closest("[data-reserve]");
      if (!trigger) return;
      event.preventDefault();
      if (body.classList.contains("nav-open")) {
        var toggle = $(".nav-toggle");
        if (toggle) toggle.click();
      }
      openDialog(trigger.getAttribute("data-event") || "");
    });

    var closeButton = $("[data-close-dialog]", dialog);
    if (closeButton) closeButton.addEventListener("click", closeDialog);

    dialog.addEventListener("click", function (event) {
      if (event.target !== dialog) return;
      var rect = dialog.getBoundingClientRect();
      var inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (!inside) closeDialog();
    });

    dialog.addEventListener("close", function () {
      body.classList.remove("dialog-open");
      if (submitted) {
        form.reset();
        form.hidden = false;
        result.hidden = true;
        summary.textContent = "";
        copyStatus.textContent = "";
        if (contextEl) contextEl.hidden = true;
        submitted = false;
      }
      if (lastTrigger && document.contains(lastTrigger)) {
        lastTrigger.focus({ preventScroll: true });
      }
    });

    function summarize(data) {
      var name = String(data.get("name") || "").trim();
      var people = String(data.get("people") || "").trim();
      var date = String(data.get("date") || "").trim();
      var time = String(data.get("time") || "").trim();
      var occasion = String(data.get("occasion") || "").trim();
      var note = String(data.get("note") || "").trim();

      var lines = [
        "Hola, EL VAR 69. Quisiera solicitar una reserva.",
        "",
        "Nombre: " + name,
        "Personas: " + (people === "9+" ? "9 o más" : people),
        "Fecha: " + (date ? formatDate(date) : "Por confirmar"),
        "Hora: " + time
      ];

      if (occasion) lines.push("Motivo: " + occasion);
      if (note) lines.push("Comentario: " + note);
      if (dialogContext) lines.push("Consulta: " + dialogContext);

      lines.push("", "Entiendo que la reserva queda pendiente de confirmación por EL VAR 69.");
      return lines.join("\n");
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (errorEl) errorEl.hidden = true;

      if (!form.checkValidity()) {
        if (errorEl) {
          errorEl.textContent = "Completa los campos obligatorios para generar tu solicitud.";
          errorEl.hidden = false;
        }
        var invalid = form.querySelector(":invalid");
        if (invalid) invalid.focus();
        return;
      }

      var text = summarize(new FormData(form));
      summary.textContent = text;

      var digits = String(CONFIG.whatsapp || "").replace(/\D/g, "");
      if (whatsappLink) {
        if (digits) {
          whatsappLink.href =
            "https://wa.me/" + digits + "?text=" + encodeURIComponent(text);
          whatsappLink.hidden = false;
        } else {
          whatsappLink.hidden = true;
          if (window.console && console.info) {
            console.info(
              "[VAR 69] Configura CONFIG.whatsapp en js/config.js para habilitar el envío directo por WhatsApp."
            );
          }
        }
      }

      form.hidden = true;
      result.hidden = false;
      submitted = true;
      if (copyStatus) copyStatus.textContent = "";
      dialog.scrollTo({ top: 0, behavior: scrollBehavior() });
    });

    var copyButton = $("[data-copy]", dialog);
    if (copyButton) {
      copyButton.addEventListener("click", function () {
        var text = summary.textContent || "";
        if (!text) return;

        function done(ok) {
          copyStatus.textContent = ok
            ? "Solicitud copiada. Compártela por el canal oficial del local."
            : "No se pudo copiar automáticamente. Mantén pulsado el texto para copiarlo.";
        }

        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(text).then(
            function () {
              done(true);
            },
            function () {
              done(fallbackCopy(text));
            }
          );
        } else {
          done(fallbackCopy(text));
        }
      });
    }

    function fallbackCopy(text) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "-1000px";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (error) {
        ok = false;
      }
      area.remove();
      return ok;
    }

    var editButton = $("[data-edit-reservation]", dialog);
    if (editButton) {
      editButton.addEventListener("click", function () {
        result.hidden = true;
        form.hidden = false;
        submitted = false;
        if (copyStatus) copyStatus.textContent = "";
        var name = $("#res-name");
        if (name) name.focus();
      });
    }
  }

  /* ------------------------- Init -------------------------- */
  function init() {
    initHeader();
    initMobileNav();
    initScrollSpy();
    initHeroMedia();
    initParallax();
    applyConfig();
    initReveal();
    initEvents();
    initPromotions();
    initReservation();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
