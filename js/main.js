/*
 * ============================================================================
 * MakkaDev — Interactions principales (JavaScript vanilla, ES6+)
 * Navigation mobile, configuration des liens, animations au défilement,
 * retour en haut, filtres de la galerie et visionneuse (lightbox).
 * ============================================================================
 */
(function () {
  "use strict";

  var config = window.MAKKADEV_CONFIG || {};
  var contact = config.contact || {};
  var social = config.social || {};
  var whatsapp = config.whatsapp || {};
  var reduceMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(selector, context) {
    return (context || document).querySelector(selector);
  }

  function $$(selector, context) {
    return Array.prototype.slice.call((context || document).querySelectorAll(selector));
  }

  function isUsableUrl(url) {
    if (typeof url !== "string") {
      return false;
    }
    var value = url.trim();
    if (!value || /[\[\]<>]/.test(value)) {
      return false;
    }
    return /^(https?:\/\/|mailto:|tel:)/i.test(value);
  }

  function buildWhatsAppUrl(message) {
    var digits = String(contact.whatsappDigits || "23585976997").replace(/\D/g, "");
    var text = message || whatsapp.defaultMessage || "";
    return "https://wa.me/" + digits + (text ? "?text=" + encodeURIComponent(text) : "");
  }

  /* ------------------------------------------------------------------
   * 1. Application de la configuration centrale (liens, réseaux, WhatsApp)
   * ------------------------------------------------------------------ */
  function applyConfig() {
    // Liens e-mail
    $$('[data-config="email"]').forEach(function (el) {
      if (!contact.email) {
        return;
      }
      var href = "mailto:" + contact.email;
      if (el.dataset.mailSubject) {
        href += "?subject=" + encodeURIComponent(el.dataset.mailSubject);
      }
      el.setAttribute("href", href);
    });

    // Liens WhatsApp avec message prérempli (global ou propre à une formation)
    $$("[data-whatsapp]").forEach(function (el) {
      var message = el.dataset.waMessage || whatsapp.defaultMessage;
      el.setAttribute("href", buildWhatsAppUrl(message));
      if (!el.hasAttribute("target")) {
        el.setAttribute("target", "_blank");
      }
      el.setAttribute("rel", "noopener noreferrer");
    });

    // Textes de contact facultatifs
    $$('[data-config="phone"]').forEach(function (el) {
      if (contact.phoneDisplay) {
        el.textContent = contact.phoneDisplay;
      }
    });
    $$('[data-config="address"]').forEach(function (el) {
      if (contact.address) {
        el.textContent = contact.address;
      }
    });

    // Réseaux sociaux : pastilles du pied de page et fiches de la page contact
    $$("[data-social]").forEach(function (el) {
      var key = el.dataset.social;
      var entry = social[key] || {};
      var active = isUsableUrl(entry.url) && (key === "email" ? /^mailto:/i.test(entry.url.trim()) : /^https?:\/\//i.test(entry.url.trim()));
      var flag = $("[data-social-flag]", el);
      var status = $("[data-social-status]", el);

      if (active) {
        el.setAttribute("href", entry.url.trim());
        if (/^https?:\/\//i.test(entry.url.trim())) {
          el.setAttribute("target", "_blank");
          el.setAttribute("rel", "noopener noreferrer");
        } else {
          el.removeAttribute("target");
          el.removeAttribute("rel");
        }
        el.classList.remove("is-placeholder");
        el.removeAttribute("aria-disabled");
        el.removeAttribute("title");
        el.setAttribute("aria-label", entry.ariaLabel || entry.label || key);
        if (flag) {
          flag.hidden = true;
        }
        if (status) {
          status.textContent = entry.activeStatus || entry.status || "";
        }
      } else {
        el.removeAttribute("href");
        el.removeAttribute("target");
        el.removeAttribute("rel");
        el.classList.add("is-placeholder");
        el.setAttribute("aria-disabled", "true");
        el.setAttribute("title", entry.placeholderStatus || "Lien à venir");
        el.setAttribute(
          "aria-label",
          (entry.label || key) + " — " + (entry.placeholderStatus || "lien à venir")
        );
        if (flag) {
          flag.hidden = false;
        }
        if (status) {
          status.textContent = entry.placeholderStatus || "Lien à venir";
        }
      }
    });

    // Boutons d'appel à l'action vers une page sociale (ex. Facebook)
    $$("[data-social-cta]").forEach(function (el) {
      var key = el.dataset.socialCta;
      var entry = social[key] || {};
      var flag = $("[data-social-flag]", el);
      var active = isUsableUrl(entry.url) && /^https?:\/\//i.test(entry.url.trim());

      if (active) {
        el.setAttribute("href", entry.url.trim());
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
        el.classList.remove("is-placeholder");
        el.removeAttribute("aria-disabled");
        el.removeAttribute("title");
        el.removeAttribute("aria-label");
        if (flag) {
          flag.hidden = true;
        }
      } else {
        el.removeAttribute("href");
        el.removeAttribute("target");
        el.removeAttribute("rel");
        el.classList.add("is-placeholder");
        el.setAttribute("aria-disabled", "true");
        el.setAttribute("title", "Lien à venir — URL à renseigner dans js/config.js");
        el.setAttribute(
          "aria-label",
          el.dataset.placeholderLabel || "Lien à venir — URL à renseigner dans js/config.js"
        );
        if (flag) {
          flag.hidden = false;
        }
      }
    });

    // Sécuriser tous les liens ouverts dans un nouvel onglet
    $$('a[target="_blank"]').forEach(function (link) {
      var rel = link.getAttribute("rel") || "";
      if (rel.indexOf("noopener") === -1) {
        link.setAttribute("rel", (rel + " noopener noreferrer").trim());
      }
    });
  }

  /* ------------------------------------------------------------------
   * 2. Navigation mobile
   * ------------------------------------------------------------------ */
  function initNavigation() {
    var toggle = $(".nav-toggle");
    var nav = $("#primary-navigation");

    if (!toggle || !nav) {
      return;
    }

    function setNavigation(open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
      nav.classList.toggle("is-open", open);
    }

    toggle.addEventListener("click", function () {
      setNavigation(toggle.getAttribute("aria-expanded") !== "true");
    });

    // Fermer après un clic sur un lien du menu
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setNavigation(false);
      }
    });

    // Fermer au clic en dehors de l'en-tête
    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) {
        return;
      }
      var header = toggle.closest(".site-header");
      if (header && !header.contains(event.target)) {
        setNavigation(false);
      }
    });

    // Fermer avec la touche Échap et rendre le focus au bouton
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setNavigation(false);
        toggle.focus();
      }
    });

    // Réinitialiser si la fenêtre repasse en affichage bureau
    if (typeof window.matchMedia === "function") {
      var desktop = window.matchMedia("(min-width: 1080px)");
      var onChange = function (event) {
        if (event.matches) {
          setNavigation(false);
        }
      };
      if (typeof desktop.addEventListener === "function") {
        desktop.addEventListener("change", onChange);
      } else if (typeof desktop.addListener === "function") {
        desktop.addListener(onChange);
      }
    }
  }

  /* ------------------------------------------------------------------
   * 3. En-tête au défilement et bouton « retour en haut »
   * ------------------------------------------------------------------ */
  function initScrollUi() {
    var header = $("#site-header");
    var backToTop = $(".back-to-top");

    function onScroll() {
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
      }
      if (backToTop) {
        backToTop.classList.toggle("is-visible", window.scrollY > 560);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, left: 0, behavior: reduceMotion ? "auto" : "smooth" });
        var main = $("#contenu");
        if (main) {
          main.focus({ preventScroll: true });
        }
      });
    }
  }

  /* ------------------------------------------------------------------
   * 4. Animations légères à l'entrée dans le viewport
   * ------------------------------------------------------------------ */
  function initReveal() {
    var elements = $$(".reveal");
    if (!elements.length) {
      return;
    }

    if (reduceMotion || !("IntersectionObserver" in window)) {
      elements.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------
   * 5. Galerie : filtres par catégorie et visionneuse accessible
   * ------------------------------------------------------------------ */
  function initGallery() {
    var grid = $("[data-gallery-grid]");
    if (!grid) {
      return;
    }

    var items = $$("[data-gallery-item]", grid);
    var filterButtons = $$("[data-filter]");
    var countEl = $("[data-gallery-count]");
    var emptyEl = $("[data-gallery-empty]");
    var lightbox = $("#lightbox");
    var activeFilter = "all";

    // Compteurs affichés dans les filtres
    filterButtons.forEach(function (btn) {
      var filter = btn.dataset.filter;
      var count = filter === "all"
        ? items.length
        : items.filter(function (item) {
            return item.dataset.category === filter;
          }).length;
      var countSpan = $("[data-filter-count]", btn);
      if (countSpan) {
        countSpan.textContent = String(count);
      }
    });

    function applyFilter(filter, animate) {
      activeFilter = filter;
      filterButtons.forEach(function (btn) {
        btn.setAttribute("aria-pressed", btn.dataset.filter === filter ? "true" : "false");
      });

      var visible = 0;
      items.forEach(function (item) {
        var matches = filter === "all" || item.dataset.category === filter;
        item.hidden = !matches;
        item.classList.remove("is-entering");
        if (matches) {
          visible += 1;
          if (animate) {
            // Relance l'animation d'apparition pour les cartes affichées
            void item.offsetWidth;
            item.classList.add("is-entering");
          }
        }
      });

      if (countEl) {
        countEl.textContent =
          visible + (visible > 1 ? " visuels affichés" : " visuel affiché");
      }
      if (emptyEl) {
        emptyEl.hidden = visible !== 0;
      }
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.dataset.filter !== activeFilter) {
          applyFilter(btn.dataset.filter, true);
        }
      });
    });

    applyFilter("all", false);

    if (!lightbox) {
      return;
    }

    var lbImg = $("[data-lightbox-img]", lightbox);
    var lbTitle = $("[data-lightbox-title]", lightbox);
    var lbTag = $("[data-lightbox-tag]", lightbox);
    var lbDesc = $("[data-lightbox-desc]", lightbox);
    var lbCredit = $("[data-lightbox-credit]", lightbox);
    var lbCounter = $("[data-lightbox-counter]", lightbox);
    var lbClose = $("[data-lightbox-close]", lightbox);
    var lbPrev = $("[data-lightbox-prev]", lightbox);
    var lbNext = $("[data-lightbox-next]", lightbox);
    var lbDialog = $(".lightbox__dialog", lightbox);
    var currentItems = [];
    var currentIndex = 0;
    var lastFocused = null;

    function pad(number) {
      return String(number).padStart(2, "0");
    }

    function visibleItems() {
      return items.filter(function (item) {
        return !item.hidden;
      });
    }

    function renderLightbox(index) {
      currentItems = visibleItems();
      if (!currentItems.length) {
        return;
      }
      currentIndex = (index + currentItems.length) % currentItems.length;
      var item = currentItems[currentIndex];
      var img = $("img", item);

      if (img && lbImg) {
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt || "";
      }
      if (lbTitle) {
        lbTitle.textContent = item.dataset.title || "";
      }
      if (lbTag) {
        lbTag.textContent = item.dataset.categoryLabel || "";
      }
      if (lbDesc) {
        lbDesc.textContent = item.dataset.description || "";
      }
      if (lbCredit) {
        lbCredit.textContent = item.dataset.credit || "";
      }
      if (lbCounter) {
        lbCounter.textContent = pad(currentIndex + 1) + " / " + pad(currentItems.length);
      }
    }

    function openLightbox(item) {
      currentItems = visibleItems();
      var index = currentItems.indexOf(item);
      if (index === -1) {
        return;
      }
      lastFocused = item;
      renderLightbox(index);
      lightbox.hidden = false;
      document.body.classList.add("no-scroll");
      window.requestAnimationFrame(function () {
        if (lbClose) {
          lbClose.focus();
        }
      });
    }

    function closeLightbox() {
      if (lightbox.hidden) {
        return;
      }
      lightbox.hidden = true;
      document.body.classList.remove("no-scroll");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    items.forEach(function (item) {
      item.addEventListener("click", function () {
        openLightbox(item);
      });
    });

    if (lbClose) {
      lbClose.addEventListener("click", closeLightbox);
    }
    if (lbPrev) {
      lbPrev.addEventListener("click", function () {
        renderLightbox(currentIndex - 1);
      });
    }
    if (lbNext) {
      lbNext.addEventListener("click", function () {
        renderLightbox(currentIndex + 1);
      });
    }

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (lightbox.hidden) {
        return;
      }

      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        renderLightbox(currentIndex - 1);
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        renderLightbox(currentIndex + 1);
        return;
      }
      if (event.key === "Tab") {
        var focusable = [lbPrev, lbNext, lbClose].filter(Boolean);
        if (!focusable.length) {
          return;
        }
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        var active = document.activeElement;
        var inside = lbDialog && lbDialog.contains(active);

        if (event.shiftKey) {
          if (!inside || active === first) {
            event.preventDefault();
            last.focus();
          }
        } else if (!inside || active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ------------------------------------------------------------------
   * Initialisation
   * ------------------------------------------------------------------ */
  function init() {
    applyConfig();
    initNavigation();
    initScrollUi();
    initReveal();
    initGallery();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
