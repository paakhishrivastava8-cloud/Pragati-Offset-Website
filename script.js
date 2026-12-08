/**
 * Pragati Offset — Interactive Application Engine
 * Pure Vanilla JavaScript (ES6) | Zero External Dependencies
 * Features:
 *   1. Sticky Header Scroll Elevation & Accessible Mobile Navigation Drawer
 *   2. Enhanced Interactive 3D Packaging Customizer:
 *      - 4 Packaging Designs (Royal Gold, Festive Crimson, Corporate Elegance, Modern Retail)
 *      - 360° Drag Rotation (Mouse + Touch), Auto-Rotate Pause/Resume, Zoom In/Out, Reset View
 *      - Live Colour Schemes, Board Stock + GSM, Matte/Gloss Lamination, Foil/Spot UV Finishes
 *      - Dynamic Specification Readout & Direct Carry-Over to Contact Quotation Form
 *   3. Services & Products Category Filter + Our Work in Action Filter
 *   4. Accessible Image Lightbox Preview Modal (Gallery & Portfolio)
 *   5. Enhanced 10-Field Quote Request Form with 3D Spec Auto-Fill, Validation & WhatsApp Pre-fill
 *   6. Subtle Scroll-Reveal Entrance Observer & Resilient Image Fallbacks
 */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '919425175870';
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.addEventListener('DOMContentLoaded', function () {
    initHeaderAndMobileNav();
    initImageFallbacks();
    initInteractive3DStudio();
    initCategoryFilterGroups();
    initImageLightbox();
    initQuoteForm();
    initScrollReveal();
  });

  /* ==========================================================================
     1. Sticky Header Scroll Elevation & Mobile Navigation Drawer
     ========================================================================== */
  function initHeaderAndMobileNav() {
    const header = document.querySelector('.site-header');
    const toggleBtn = document.querySelector('[data-menu-toggle]');
    const drawer = document.getElementById('mobile-nav-drawer');
    const backdrop = document.querySelector('[data-menu-backdrop]');

    if (header) {
      function updateHeaderElevation() {
        header.classList.toggle('is-scrolled', window.scrollY > 12);
      }
      updateHeaderElevation();
      window.addEventListener('scroll', updateHeaderElevation, { passive: true });
    }

    if (!toggleBtn || !drawer) return;

    function setDrawerState(isOpen) {
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      toggleBtn.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation menu' : 'Open navigation menu'
      );
      drawer.classList.toggle('is-open', isOpen);
      drawer.setAttribute('aria-hidden', String(!isOpen));

      if (backdrop) {
        backdrop.classList.toggle('is-open', isOpen);
      }

      document.body.classList.toggle('nav-open', isOpen);
    }

    toggleBtn.addEventListener('click', function () {
      const currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      setDrawerState(!currentlyOpen);
    });

    if (backdrop) {
      backdrop.addEventListener('click', function () {
        setDrawerState(false);
      });
    }

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerState(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        setDrawerState(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 920 && drawer.classList.contains('is-open')) {
        setDrawerState(false);
      }
    });
  }

  /* ==========================================================================
     2. Enhanced Interactive 3D Packaging Customizer Studio
     ========================================================================== */
  function initInteractive3DStudio() {
    const stage = document.getElementById('packaging-3d-stage');
    const box = document.getElementById('packaging-3d-box');
    if (!stage || !box) return;

    const designButtons = document.querySelectorAll('[data-design-option]');
    const swatchButtons = document.querySelectorAll('[data-color-option]');
    const boardSelect = document.getElementById('studio-board-select');
    const laminationButtons = document.querySelectorAll('[data-lamination-option]');
    const finishButtons = document.querySelectorAll('[data-print-finish-option]');

    const zoomInBtn = document.getElementById('studio-zoom-in');
    const zoomOutBtn = document.getElementById('studio-zoom-out');
    const zoomReadout = document.getElementById('studio-zoom-readout');
    const toggleRotateBtn = document.getElementById('toggle-3d-rotate');
    const resetViewBtn = document.getElementById('reset-3d-view');

    const topTitleEl = document.getElementById('box-top-title');
    const topSubEl = document.getElementById('box-top-sub');
    const frontBandEl = document.getElementById('box-front-band');

    const specDesignEl = document.getElementById('spec-design');
    const specBoardEl = document.getElementById('spec-board');
    const specGsmEl = document.getElementById('spec-gsm');
    const specLaminationEl = document.getElementById('spec-lamination');
    const specFinishEl = document.getElementById('spec-finish');
    const quoteDesignLink = document.getElementById('quote-3d-design-link');

    const designs = {
      'royal-gold': {
        label: 'Royal Gold',
        defaultColor: 'ivory',
        defaultBoard: 'sbs-350',
        defaultLamination: 'Matte Lamination',
        defaultFinish: 'Gold Foil',
        topTitle: 'Royal Gold',
        topSub: 'CHAMPAGNE FOIL EDITION',
        frontBand: 'Pragati Offset',
        service: 'Custom Sweet Boxes and Mithai Packaging',
      },
      'festive-crimson': {
        label: 'Festive Crimson',
        defaultColor: 'crimson',
        defaultBoard: 'itc-400',
        defaultLamination: 'Gloss Lamination',
        defaultFinish: 'Gold Foil',
        topTitle: 'Festive Mithai',
        topSub: 'TRADITIONAL GIFT PACKAGING',
        frontBand: 'Festive Edition',
        service: 'Custom Sweet Boxes and Mithai Packaging',
      },
      'corporate-elegance': {
        label: 'Corporate Elegance',
        defaultColor: 'navy',
        defaultBoard: 'sbs-350',
        defaultLamination: 'Matte Lamination',
        defaultFinish: 'Silver Foil',
        topTitle: 'Corporate Pack',
        topSub: 'EXECUTIVE PRESENTATION BOX',
        frontBand: 'Pragati Offset',
        service: 'Custom Cartons and Retail Packaging',
      },
      'modern-retail': {
        label: 'Modern Retail',
        defaultColor: 'ivory',
        defaultBoard: 'duplex-300',
        defaultLamination: 'Gloss Lamination',
        defaultFinish: 'Spot UV',
        topTitle: 'Modern Retail',
        topSub: 'CONTEMPORARY FMCG CARTON',
        frontBand: 'Retail Series',
        service: 'Custom Cartons and Retail Packaging',
      },
    };

    const boardOptions = {
      'duplex-300': {
        name: 'Duplex Greyback Board',
        gsm: '300 GSM',
        texture: 'duplex',
      },
      'sbs-350': {
        name: 'Virgin SBS White Board',
        gsm: '350 GSM',
        texture: 'smooth',
      },
      'itc-400': {
        name: 'Food-Grade ITC Board',
        gsm: '400 GSM',
        texture: 'smooth',
      },
      'kraft-350': {
        name: 'Textured Kraft Board',
        gsm: '350 GSM',
        texture: 'kraft',
      },
    };

    const colorLabels = {
      ivory: 'Warm Ivory',
      crimson: 'Deep Crimson',
      navy: 'Deep Navy',
      terracotta: 'Burnt Terracotta',
      emerald: 'Forest Emerald',
    };

    const state = {
      designKey: 'royal-gold',
      colorKey: 'ivory',
      boardKey: 'sbs-350',
      lamination: 'Matte Lamination',
      finish: 'Gold Foil',
      rotX: -19,
      rotY: -28,
      zoom: 1,
      isDragging: false,
      isAutoRotating: !prefersReducedMotion,
    };

    let lastX = 0;
    let lastY = 0;
    let rafId = null;

    function applyBoxTransform() {
      box.style.transform =
        'scale(' +
        state.zoom.toFixed(2) +
        ') rotateX(' +
        state.rotX.toFixed(2) +
        'deg) rotateY(' +
        state.rotY.toFixed(2) +
        'deg)';
      if (zoomReadout) {
        zoomReadout.textContent = Math.round(state.zoom * 100) + '%';
      }
    }

    function syncVisualsAndSpecs() {
      const design = designs[state.designKey] || designs['royal-gold'];
      const board = boardOptions[state.boardKey] || boardOptions['sbs-350'];

      box.setAttribute('data-design', state.designKey);
      box.setAttribute('data-color', state.colorKey);
      box.setAttribute('data-board', board.texture);
      box.setAttribute('data-lamination', state.lamination);
      box.setAttribute('data-finish', state.finish);

      if (topTitleEl) topTitleEl.textContent = design.topTitle;
      if (topSubEl) topSubEl.textContent = design.topSub;
      if (frontBandEl) frontBandEl.textContent = design.frontBand;

      if (specDesignEl) {
        specDesignEl.textContent =
          design.label + ' (' + (colorLabels[state.colorKey] || state.colorKey) + ')';
      }
      if (specBoardEl) specBoardEl.textContent = board.name;
      if (specGsmEl) specGsmEl.textContent = board.gsm;
      if (specLaminationEl) specLaminationEl.textContent = state.lamination;
      if (specFinishEl) specFinishEl.textContent = state.finish;

      // Sync active button states
      designButtons.forEach(function (btn) {
        const active = btn.getAttribute('data-design-option') === state.designKey;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      swatchButtons.forEach(function (btn) {
        const active = btn.getAttribute('data-color-option') === state.colorKey;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      if (boardSelect) {
        boardSelect.value = state.boardKey;
      }

      laminationButtons.forEach(function (btn) {
        const active =
          btn.getAttribute('data-lamination-option') === state.lamination;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      finishButtons.forEach(function (btn) {
        const active =
          btn.getAttribute('data-print-finish-option') === state.finish;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      // Build dynamic carry-over quotation link to contact.html
      if (quoteDesignLink) {
        const params = new URLSearchParams({
          service: design.service,
          design: design.label,
          color: colorLabels[state.colorKey] || state.colorKey,
          board: board.name,
          gsm: board.gsm,
          lamination: state.lamination,
          finish: state.finish,
        });
        quoteDesignLink.setAttribute('href', 'contact.html?' + params.toString());
      }
    }

    function animate() {
      if (state.isAutoRotating && !state.isDragging) {
        state.rotY = (state.rotY + 0.32) % 360;
        applyBoxTransform();
      }
      rafId = window.requestAnimationFrame(animate);
    }

    syncVisualsAndSpecs();
    applyBoxTransform();

    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(animate);
    }

    // Mouse & Touch 360-degree Drag
    stage.addEventListener('pointerdown', function (event) {
      state.isDragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      if (stage.setPointerCapture) {
        stage.setPointerCapture(event.pointerId);
      }
    });

    stage.addEventListener('pointermove', function (event) {
      if (!state.isDragging) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;

      state.rotY += dx * 0.55;
      state.rotX = Math.max(-60, Math.min(50, state.rotX - dy * 0.45));
      applyBoxTransform();
    });

    function stopDrag() {
      state.isDragging = false;
    }

    stage.addEventListener('pointerup', stopDrag);
    stage.addEventListener('pointercancel', stopDrag);

    // Design Selection (applies cohesive design preset)
    designButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const key = btn.getAttribute('data-design-option');
        const preset = designs[key];
        if (!preset) return;

        state.designKey = key;
        state.colorKey = preset.defaultColor;
        state.boardKey = preset.defaultBoard;
        state.lamination = preset.defaultLamination;
        state.finish = preset.defaultFinish;
        syncVisualsAndSpecs();
      });
    });

    // Packaging Colour Scheme Swatches
    swatchButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const colorKey = btn.getAttribute('data-color-option');
        if (!colorKey) return;
        state.colorKey = colorKey;
        syncVisualsAndSpecs();
      });
    });

    // Board Stock & GSM Select
    if (boardSelect) {
      boardSelect.addEventListener('change', function () {
        if (boardOptions[boardSelect.value]) {
          state.boardKey = boardSelect.value;
          syncVisualsAndSpecs();
        }
      });
    }

    // Surface Lamination (Matte / Gloss)
    laminationButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const val = btn.getAttribute('data-lamination-option');
        if (!val) return;
        state.lamination = val;
        syncVisualsAndSpecs();
      });
    });

    // Printing Finish (Gold Foil / Silver Foil / Spot UV / Offset)
    finishButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const val = btn.getAttribute('data-print-finish-option');
        if (!val) return;
        state.finish = val;
        syncVisualsAndSpecs();
      });
    });

    // Zoom In / Zoom Out
    if (zoomInBtn) {
      zoomInBtn.addEventListener('click', function () {
        state.zoom = Math.min(1.35, +(state.zoom + 0.1).toFixed(2));
        applyBoxTransform();
      });
    }

    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('click', function () {
        state.zoom = Math.max(0.75, +(state.zoom - 0.1).toFixed(2));
        applyBoxTransform();
      });
    }

    // Pause / Resume Auto-Rotation
    if (toggleRotateBtn) {
      toggleRotateBtn.textContent = state.isAutoRotating
        ? 'Pause Rotation'
        : 'Resume Rotation';
      toggleRotateBtn.addEventListener('click', function () {
        state.isAutoRotating = !state.isAutoRotating;
        toggleRotateBtn.textContent = state.isAutoRotating
          ? 'Pause Rotation'
          : 'Resume Rotation';
        if (state.isAutoRotating && !rafId) {
          rafId = window.requestAnimationFrame(animate);
        }
      });
    }

    // Reset View (angle + zoom)
    if (resetViewBtn) {
      resetViewBtn.addEventListener('click', function () {
        state.rotX = -19;
        state.rotY = -28;
        state.zoom = 1;
        applyBoxTransform();
      });
    }
  }

  /* ==========================================================================
     3. Reusable Category Filter Groups (Services Catalog & Work in Action)
     ========================================================================== */
  function initCategoryFilterGroups() {
    const filterGroups = document.querySelectorAll('[data-filter-group]');
    filterGroups.forEach(function (groupEl) {
      const groupName = groupEl.getAttribute('data-filter-group');
      const buttons = groupEl.querySelectorAll('[data-filter]');
      const items = document.querySelectorAll(
        '[data-filter-item="' + groupName + '"]'
      );
      const statusEl = document.querySelector(
        '[data-filter-status="' + groupName + '"]'
      );

      if (!buttons.length || !items.length) return;

      function applyFilter(selected) {
        let count = 0;

        buttons.forEach(function (btn) {
          const active = btn.getAttribute('data-filter') === selected;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
        });

        items.forEach(function (item) {
          const cats = (item.getAttribute('data-category') || '').split(' ');
          const match = selected === 'all' || cats.includes(selected);

          if (match) {
            count += 1;
            item.classList.remove('is-hidden');
            item.classList.remove('is-entering');
            void item.offsetWidth;
            item.classList.add('is-entering');
          } else {
            item.classList.add('is-hidden');
            item.classList.remove('is-entering');
          }
        });

        if (statusEl) {
          const activeBtn = groupEl.querySelector('.filter-btn.is-active');
          const labelText = activeBtn ? activeBtn.textContent.trim() : 'All';
          statusEl.textContent =
            selected === 'all'
              ? 'Showing all ' + count + ' items'
              : 'Showing ' + count + (count === 1 ? ' item' : ' items') + ' in ' + labelText;
        }
      }

      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          applyFilter(btn.getAttribute('data-filter') || 'all');
        });
      });

      // Support optional URL ?category=... for services catalog
      if (groupName === 'services') {
        const params = new URLSearchParams(window.location.search);
        const initialCat = params.get('category');
        if (initialCat) {
          const matchBtn = groupEl.querySelector(
            '[data-filter="' + initialCat + '"]'
          );
          if (matchBtn) {
            applyFilter(initialCat);
          }
        }
      }
    });
  }

  /* ==========================================================================
     4. Accessible Image Lightbox Preview Modal (Gallery & Portfolio)
     ========================================================================== */
  function initImageLightbox() {
    const triggers = Array.from(document.querySelectorAll('[data-lightbox-src]'));
    if (!triggers.length) return;

    // Create shared lightbox modal DOM cleanly
    const modal = document.createElement('div');
    modal.className = 'lightbox-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Enlarged image preview');
    modal.setAttribute('aria-hidden', 'true');

    modal.innerHTML =
      '<div class="lightbox-dialog">' +
      '  <div class="lightbox-topbar">' +
      '    <span id="lightbox-counter" class="lightbox-counter tabular-nums">1 / 1</span>' +
      '    <div class="lightbox-nav-controls">' +
      '      <button type="button" id="lightbox-prev" class="lightbox-btn" aria-label="Previous image">&larr; Prev</button>' +
      '      <button type="button" id="lightbox-next" class="lightbox-btn" aria-label="Next image">Next &rarr;</button>' +
      '      <button type="button" id="lightbox-close" class="lightbox-btn lightbox-btn-close" aria-label="Close image preview">Close</button>' +
      '    </div>' +
      '  </div>' +
      '  <div class="lightbox-stage">' +
      '    <img id="lightbox-img" src="" alt="" referrerpolicy="no-referrer" />' +
      '  </div>' +
      '  <div class="lightbox-caption-bar">' +
      '    <div id="lightbox-title" class="lightbox-caption-title"></div>' +
      '    <div id="lightbox-sub" class="lightbox-caption-sub"></div>' +
      '  </div>' +
      '</div>';

    document.body.appendChild(modal);

    const imgEl = document.getElementById('lightbox-img');
    const titleEl = document.getElementById('lightbox-title');
    const subEl = document.getElementById('lightbox-sub');
    const counterEl = document.getElementById('lightbox-counter');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    const closeBtn = document.getElementById('lightbox-close');

    let activeGroup = [];
    let currentIndex = 0;
    let lastFocusedEl = null;

    function renderSlide() {
      const item = activeGroup[currentIndex];
      if (!item) return;
      imgEl.src = item.getAttribute('data-lightbox-src') || '';
      imgEl.alt = item.getAttribute('data-lightbox-title') || 'Pragati Offset image';
      titleEl.textContent = item.getAttribute('data-lightbox-title') || '';
      subEl.textContent = item.getAttribute('data-lightbox-sub') || '';
      counterEl.textContent = currentIndex + 1 + ' / ' + activeGroup.length;
    }

    function openLightbox(triggerEl) {
      const groupName = triggerEl.getAttribute('data-lightbox-group') || 'default';
      activeGroup = triggers.filter(function (el) {
        return (el.getAttribute('data-lightbox-group') || 'default') === groupName;
      });
      currentIndex = Math.max(0, activeGroup.indexOf(triggerEl));
      lastFocusedEl = triggerEl;

      renderSlide();
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      closeBtn.focus();
    }

    function closeLightbox() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      if (lastFocusedEl) {
        lastFocusedEl.focus();
      }
    }

    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        openLightbox(trigger);
      });
    });

    prevBtn.addEventListener('click', function () {
      if (!activeGroup.length) return;
      currentIndex = (currentIndex - 1 + activeGroup.length) % activeGroup.length;
      renderSlide();
    });

    nextBtn.addEventListener('click', function () {
      if (!activeGroup.length) return;
      currentIndex = (currentIndex + 1) % activeGroup.length;
      renderSlide();
    });

    closeBtn.addEventListener('click', closeLightbox);

    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (!modal.classList.contains('is-open')) return;
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        prevBtn.click();
      } else if (event.key === 'ArrowRight') {
        nextBtn.click();
      }
    });
  }

  /* ==========================================================================
     5. Enhanced 10-Field Quote Form + 3D Design Carry-Over & WhatsApp Redirect
     ========================================================================== */
  function initQuoteForm() {
    const form = document.getElementById('quote-form');
    const confirmationEl = document.getElementById('quote-confirmation');
    if (!form || !confirmationEl) return;

    const fullNameInput = document.getElementById('fullName');
    const companyInput = document.getElementById('businessName');
    const phoneInput = document.getElementById('phoneNumber');
    const emailInput = document.getElementById('emailAddress');
    const serviceSelect = document.getElementById('serviceType');
    const quantityInput = document.getElementById('estimatedQuantity');
    const gsmSelect = document.getElementById('paperGsm');
    const dimensionsInput = document.getElementById('requiredDimensions');
    const finishingCheckboxes = form.querySelectorAll('input[name="finishingPref"]');
    const specsInput = document.getElementById('projectSpecs');

    const carriedBanner = document.getElementById('carried-3d-banner');
    const carriedText = document.getElementById('carried-3d-text');
    const whatsappSendLink = document.getElementById('whatsapp-send-link');
    const editQuoteBtn = document.getElementById('edit-quote-btn');

    // Read URL query params (from Services Catalogue OR 3D Packaging Studio)
    const params = new URLSearchParams(window.location.search);
    const paramService = params.get('service');
    const paramDesign = params.get('design');
    const paramColor = params.get('color');
    const paramBoard = params.get('board');
    const paramGsm = params.get('gsm');
    const paramLamination = params.get('lamination');
    const paramFinish = params.get('finish');

    if (paramService && serviceSelect) {
      const options = Array.from(serviceSelect.options);
      const matched = options.find(function (opt) {
        return opt.value.toLowerCase() === paramService.trim().toLowerCase();
      });
      if (matched) {
        serviceSelect.value = matched.value;
        serviceSelect.classList.add('is-preselected');
      }
    }

    if (paramDesign) {
      // Carry over 3D packaging specifications into the quotation form
      if (gsmSelect && paramGsm) {
        const gsmOptions = Array.from(gsmSelect.options);
        const gsmMatch = gsmOptions.find(function (opt) {
          return opt.value.toLowerCase().includes(paramGsm.toLowerCase());
        });
        if (gsmMatch) {
          gsmSelect.value = gsmMatch.value;
          gsmSelect.classList.add('is-preselected');
        }
      }

      finishingCheckboxes.forEach(function (box) {
        const val = box.value.toLowerCase();
        if (
          (paramLamination && val === paramLamination.toLowerCase()) ||
          (paramFinish && val === paramFinish.toLowerCase())
        ) {
          box.checked = true;
        }
      });

      const carriedSummaryParts = [
        '3D Design: ' + paramDesign + (paramColor ? ' (' + paramColor + ')' : ''),
        paramBoard ? 'Board Stock: ' + paramBoard : null,
        paramGsm ? 'GSM: ' + paramGsm : null,
        paramLamination ? 'Surface: ' + paramLamination : null,
        paramFinish ? 'Printing Finish: ' + paramFinish : null,
      ].filter(Boolean);

      if (specsInput && !specsInput.value.trim()) {
        specsInput.value = carriedSummaryParts.join(' | ');
      }

      if (carriedBanner && carriedText) {
        carriedText.textContent = carriedSummaryParts.join(' · ');
        carriedBanner.classList.add('is-visible');
      }
    }

    // Quick-fill quantity presets
    document.querySelectorAll('[data-qty-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (quantityInput) {
          quantityInput.value = btn.getAttribute('data-qty-preset') || '';
          clearFieldError(quantityInput);
          quantityInput.focus();
        }
      });
    });

    function showFieldError(inputEl, message) {
      if (!inputEl) return;
      inputEl.classList.add('is-invalid');
      inputEl.setAttribute('aria-invalid', 'true');
      const errorEl = document.getElementById(inputEl.id + 'Error');
      if (errorEl) errorEl.textContent = message;
    }

    function clearFieldError(inputEl) {
      if (!inputEl) return;
      inputEl.classList.remove('is-invalid');
      inputEl.removeAttribute('aria-invalid');
      const errorEl = document.getElementById(inputEl.id + 'Error');
      if (errorEl) errorEl.textContent = '';
    }

    function normalizeIndianPhone(raw) {
      const digits = String(raw || '').replace(/\D/g, '');
      if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
      if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
      return digits;
    }

    [
      fullNameInput,
      phoneInput,
      emailInput,
      serviceSelect,
      quantityInput,
      gsmSelect,
      dimensionsInput,
      specsInput,
    ].forEach(function (field) {
      if (!field) return;
      field.addEventListener('input', function () {
        clearFieldError(field);
        field.classList.remove('is-preselected');
      });
      field.addEventListener('change', function () {
        clearFieldError(field);
        field.classList.remove('is-preselected');
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      let firstInvalid = null;

      const fullName = fullNameInput ? fullNameInput.value.trim() : '';
      if (fullName.length < 2) {
        showFieldError(
          fullNameInput,
          'Please enter your name (at least 2 characters).'
        );
        firstInvalid = firstInvalid || fullNameInput;
      } else {
        clearFieldError(fullNameInput);
      }

      const rawPhone = phoneInput ? phoneInput.value.trim() : '';
      const cleanPhone = normalizeIndianPhone(rawPhone);
      if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
        showFieldError(
          phoneInput,
          'Please enter a valid 10-digit Indian mobile or WhatsApp number.'
        );
        firstInvalid = firstInvalid || phoneInput;
      } else {
        clearFieldError(phoneInput);
      }

      const email = emailInput ? emailInput.value.trim() : '';
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFieldError(emailInput, 'Please enter a valid email address.');
        firstInvalid = firstInvalid || emailInput;
      } else {
        clearFieldError(emailInput);
      }

      const serviceType = serviceSelect ? serviceSelect.value.trim() : '';
      if (!serviceType) {
        showFieldError(
          serviceSelect,
          'Please select the product or service you require.'
        );
        firstInvalid = firstInvalid || serviceSelect;
      } else {
        clearFieldError(serviceSelect);
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const companyName = companyInput ? companyInput.value.trim() : '';
      const quantity = quantityInput ? quantityInput.value.trim() : '';
      const paperGsm = gsmSelect ? gsmSelect.value.trim() : '';
      const dimensions = dimensionsInput ? dimensionsInput.value.trim() : '';
      const selectedFinishes = Array.from(finishingCheckboxes)
        .filter(function (cb) {
          return cb.checked;
        })
        .map(function (cb) {
          return cb.value;
        });
      const specs = specsInput ? specsInput.value.trim() : '';

      setText('summary-name', fullName);
      setText('summary-business', companyName || 'Not specified');
      setText('summary-phone', '+91 ' + cleanPhone);
      setText('summary-email', email || 'Not provided');
      setText('summary-service', serviceType);
      setText('summary-quantity', quantity || 'To be discussed');
      setText('summary-gsm', paperGsm || 'Press recommendation requested');
      setText('summary-dimensions', dimensions || 'Standard / To be discussed');
      setText(
        'summary-finishing',
        selectedFinishes.length ? selectedFinishes.join(', ') : 'Standard printing'
      );
      setText(
        'summary-specs',
        specs || 'No additional notes provided.'
      );

      const waLines = [
        'Hello Pragati Offset, I would like to request a printing quotation:',
        '',
        'Customer Name: ' + fullName,
        companyName ? 'Company / Shop: ' + companyName : null,
        'Phone: +91 ' + cleanPhone,
        email ? 'Email: ' + email : null,
        'Product / Service: ' + serviceType,
        'Estimated Quantity: ' + (quantity || 'To be discussed'),
        paperGsm ? 'Paper GSM: ' + paperGsm : null,
        dimensions ? 'Required Dimensions: ' + dimensions : null,
        selectedFinishes.length
          ? 'Finishing Preferences: ' + selectedFinishes.join(', ')
          : null,
        specs ? 'Additional Requirements: ' + specs : null,
      ].filter(Boolean);

      const whatsappUrl =
        'https://wa.me/' +
        WHATSAPP_NUMBER +
        '?text=' +
        encodeURIComponent(waLines.join('\n'));

      if (whatsappSendLink) {
        whatsappSendLink.setAttribute('href', whatsappUrl);
      }

      form.hidden = true;
      confirmationEl.classList.add('is-visible');
      confirmationEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    if (editQuoteBtn) {
      editQuoteBtn.addEventListener('click', function () {
        confirmationEl.classList.remove('is-visible');
        form.hidden = false;
        if (fullNameInput) fullNameInput.focus();
      });
    }
  }

  /* ==========================================================================
     6. Resilient Image Fallbacks & Subtle Scroll Reveal
     ========================================================================== */
  function initImageFallbacks() {
    document.querySelectorAll('.media-frame').forEach(function (frame) {
      const img = frame.querySelector('img');
      if (!img) return;
      function markFallback() {
        frame.classList.add('is-fallback');
      }
      if (img.complete && img.naturalWidth === 0) {
        markFallback();
      } else {
        img.addEventListener('error', markFallback);
      }
    });
  }

  function initScrollReveal() {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) return;
    const targets = document.querySelectorAll('.reveal-target');
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-pending');
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    targets.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        el.classList.add('is-pending');
        observer.observe(el);
      }
    });
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }
})();
