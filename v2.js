(function () {
  'use strict';

  var prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 0. Cinematic Blizzard Preloader (Canvas particles blow away to reveal VATCIK)
  var preloader = document.getElementById('v2-preloader');
  var preloaderSkip = document.getElementById('preloader-skip');
  var preloaderCanvas = document.getElementById('preloader-canvas');
  var preloaderLogo = document.getElementById('preloader-logo');
  var preloaderBarFill = document.getElementById('preloader-bar-fill');
  var preloaderPct = document.getElementById('preloader-pct');
  var preloaderDone = false;

  function hidePreloader() {
    if (!preloader || preloaderDone) return;
    preloaderDone = true;
    preloader.classList.add('is-done');
  }

  if (preloader) {
    if (preloaderSkip) {
      preloaderSkip.addEventListener('click', hidePreloader);
    }

    if (prefersReducedMotion || !preloaderCanvas) {
      hidePreloader();
    } else {
      var pCtx = preloaderCanvas.getContext('2d');
      var pw = window.innerWidth;
      var ph = window.innerHeight;
      var pdpr = Math.min(window.devicePixelRatio || 1, 2);
      preloaderCanvas.width = Math.floor(pw * pdpr);
      preloaderCanvas.height = Math.floor(ph * pdpr);
      if (pCtx) pCtx.setTransform(pdpr, 0, 0, pdpr, 0, 0);

      var stormParticles = [];
      var stormCount = pw < 768 ? 140 : 240;
      for (var p = 0; p < stormCount; p++) {
        var nearCenter = p < stormCount * 0.72;
        stormParticles.push({
          x: nearCenter ? pw * 0.5 + (Math.random() - 0.5) * 420 : Math.random() * pw,
          y: nearCenter ? ph * 0.5 + (Math.random() - 0.5) * 200 : Math.random() * ph,
          r: 2 + Math.random() * 8,
          vx: (Math.random() - 0.5) * 1.4,
          vy: (Math.random() - 0.5) * 0.9,
          alpha: 0.35 + Math.random() * 0.55,
          isGold: Math.random() < 0.14,
        });
      }

      var startTime = performance.now();
      var totalDuration = 2600;

      function renderBlizzard(now) {
        if (preloaderDone) return;
        var elapsed = now - startTime;
        var progress = Math.min(1, elapsed / totalDuration);

        if (preloaderBarFill) preloaderBarFill.style.width = Math.round(progress * 100) + '%';
        if (preloaderPct) preloaderPct.textContent = String(Math.round(progress * 100)).padStart(2, '0') + '%';

        // Reveal logo after 25% when wind starts clearing the center
        if (progress > 0.25 && preloaderLogo && !preloaderLogo.classList.contains('is-revealed')) {
          preloaderLogo.classList.add('is-revealed');
        }

        if (pCtx) {
          pCtx.clearRect(0, 0, pw, ph);
          var windForce = progress > 0.2 ? (progress - 0.2) * 18 : 0;

          for (var i = 0; i < stormParticles.length; i++) {
            var sp = stormParticles[i];
            sp.vx += windForce * 0.085 + (Math.random() - 0.45) * 0.12;
            sp.vy += (Math.random() - 0.52) * 0.18;
            sp.x += sp.vx;
            sp.y += sp.vy;

            var fade = progress > 0.55 ? Math.max(0, 1 - (progress - 0.55) / 0.45) : 1;
            var a = sp.alpha * fade;
            if (a <= 0.01) continue;

            var rgb = sp.isGold ? '255, 218, 160' : '255, 255, 255';
            var grad = pCtx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, sp.r);
            grad.addColorStop(0, 'rgba(' + rgb + ', ' + a.toFixed(2) + ')');
            grad.addColorStop(1, 'rgba(' + rgb + ', 0)');

            pCtx.beginPath();
            pCtx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
            pCtx.fillStyle = grad;
            pCtx.fill();
          }
        }

        if (progress >= 1) {
          setTimeout(hidePreloader, 220);
          return;
        }
        requestAnimationFrame(renderBlizzard);
      }

      requestAnimationFrame(renderBlizzard);
    }
  }

  // 1. Fullscreen Menu
  var menuBtn = document.getElementById('m-menu-toggle');
  var overlayMenu = document.getElementById('m-overlay-menu');

  function setMenu(open) {
    document.body.classList.toggle('m-menu-open', open);
    if (menuBtn) menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (overlayMenu) overlayMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
  }

  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      setMenu(!document.body.classList.contains('m-menu-open'));
    });
  }

  document.querySelectorAll('[data-close-menu]').forEach(function (link) {
    link.addEventListener('click', function () {
      setMenu(false);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('m-menu-open')) {
      setMenu(false);
    }
  });

  // 2. Scroll-Illuminated Skills List
  var skillItems = Array.prototype.slice.call(document.querySelectorAll('.m-skill-item'));
  var skillTicking = false;

  function updateLitSkill() {
    if (!skillItems.length) return;
    var centerY = window.innerHeight * 0.5;
    var bestIdx = 0;
    var bestDist = Infinity;

    for (var i = 0; i < skillItems.length; i++) {
      var rect = skillItems[i].getBoundingClientRect();
      var itemCenter = rect.top + rect.height * 0.5;
      var dist = Math.abs(itemCenter - centerY);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }

    for (var j = 0; j < skillItems.length; j++) {
      skillItems[j].classList.toggle('is-lit', j === bestIdx);
    }
    skillTicking = false;
  }

  if (skillItems.length) {
    window.addEventListener(
      'scroll',
      function () {
        if (skillTicking) return;
        skillTicking = true;
        requestAnimationFrame(updateLitSkill);
      },
      { passive: true }
    );
    updateLitSkill();
  }

  // 3. Scattered -> Folding White Cards + Text Sweep + Expanding White Sheet
  var cardsStage = document.getElementById('cards-stage');
  var cardsBgWord = document.getElementById('m-cards-bg-word');
  var cardsSweep = document.querySelector('[data-sweep="cards"]');
  var whiteCards = Array.prototype.slice.call(document.querySelectorAll('.m-white-card'));

  var whiteSheet = document.getElementById('m-white-sheet');
  var sheetSweep = document.querySelector('[data-sweep="sheet"]');

  var isDesktop = function () {
    return window.innerWidth > 900;
  };

  if (!prefersReducedMotion) {
    var targetCards = 0;
    var currentCards = 0;
    var targetSheet = 0;
    var currentSheet = 0;

    function computeTargets() {
      var vh = window.innerHeight || 900;

      if (cardsStage && isDesktop()) {
        var rect = cardsStage.getBoundingClientRect();
        var scrollable = Math.max(1, cardsStage.offsetHeight - vh);
        var raw = Math.min(1, Math.max(0, -rect.top / scrollable));
        targetCards = Math.min(1, raw / 0.88);
      }

      if (whiteSheet) {
        var sRect = whiteSheet.getBoundingClientRect();
        // Progress from 0 when top enters bottom of screen -> 1 when top reaches 25% of viewport
        var sRaw = (vh - sRect.top) / (vh * 0.78);
        targetSheet = Math.min(1, Math.max(0, sRaw));
      }
    }

    function animateScrollScenes() {
      // Smooth slow lerp for cards (0.045)
      if (cardsStage && whiteCards.length && isDesktop()) {
        currentCards += (targetCards - currentCards) * 0.045;
        var inv = 1 - currentCards;

        for (var i = 0; i < whiteCards.length; i++) {
          var card = whiteCards[i];
          var sx = Number(card.getAttribute('data-sx') || 0);
          var sy = Number(card.getAttribute('data-sy') || 0);
          var ss = Number(card.getAttribute('data-ss') || 1);
          var sr = Number(card.getAttribute('data-sr') || 0);

          var tx = sx * inv;
          var ty = sy * inv;
          var sc = ss + (1 - ss) * currentCards;
          var rot = sr * inv;
          var op = 0.45 + 0.55 * Math.min(1, currentCards * 1.4);

          card.style.transform =
            'translate3d(' + tx.toFixed(1) + 'px, ' + ty.toFixed(1) + 'px, 0) scale(' + sc.toFixed(3) + ') rotate(' + rot.toFixed(2) + 'deg)';
          card.style.opacity = op.toFixed(2);
        }

        if (cardsSweep) {
          var sweepPct = 15 + 85 * Math.min(1, currentCards * 1.5);
          cardsSweep.style.setProperty('--p', sweepPct.toFixed(1) + '%');
        }
        if (cardsBgWord) {
          var bgOp = 1 - 0.85 * Math.max(0, (currentCards - 0.25) / 0.75);
          cardsBgWord.style.opacity = Math.max(0.08, bgOp).toFixed(2);
        }
      }

      // Smooth expanding white sheet + text fill sweep (0.055)
      if (whiteSheet) {
        currentSheet += (targetSheet - currentSheet) * 0.055;
        if (isDesktop()) {
          var sheetScale = 0.86 + 0.14 * currentSheet;
          var sheetRadius = 36 * (1 - currentSheet);
          whiteSheet.style.transform = 'scale(' + sheetScale.toFixed(4) + ')';
          whiteSheet.style.borderRadius = sheetRadius.toFixed(1) + 'px ' + sheetRadius.toFixed(1) + 'px 0 0';
        }
        if (sheetSweep) {
          var sPct = 15 + 85 * currentSheet;
          sheetSweep.style.setProperty('--p', sPct.toFixed(1) + '%');
        }
      }

      requestAnimationFrame(animateScrollScenes);
    }

    window.addEventListener('scroll', computeTargets, { passive: true });
    window.addEventListener('resize', computeTargets, { passive: true });
    computeTargets();
    requestAnimationFrame(animateScrollScenes);
  }

  // 4. Slow Scroll Reveal
  var reveals = document.querySelectorAll('[data-reveal]');
  if (reveals.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add('is-revealed');
    });
  }

  // 5. Custom Cursor Ring with [ LABEL ]
  var ring = document.getElementById('cursor-ring');
  var labelEl = document.getElementById('cursor-label');
  var hasFinePointer =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (ring && hasFinePointer) {
    var mouseX = -120;
    var mouseY = -120;
    var curX = -120;
    var curY = -120;

    document.addEventListener(
      'mousemove',
      function (e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!ring.classList.contains('is-visible')) {
          ring.classList.add('is-visible');
        }
      },
      { passive: true }
    );

    document.querySelectorAll('a, button').forEach(function (el) {
      el.addEventListener('mouseenter', function () {
        var customText = el.getAttribute('data-cursor-text');
        if (customText && labelEl) {
          labelEl.textContent = customText;
          ring.classList.add('is-labeled');
        } else {
          ring.classList.add('is-hover');
        }
      });
      el.addEventListener('mouseleave', function () {
        ring.classList.remove('is-hover');
        ring.classList.remove('is-labeled');
        if (labelEl) labelEl.textContent = '';
      });
    });

    function renderCursor() {
      curX += (mouseX - curX) * 0.14;
      curY += (mouseY - curY) * 0.14;
      var half = ring.classList.contains('is-labeled') ? 48 : ring.classList.contains('is-hover') ? 32 : 17;
      ring.style.transform = 'translate3d(' + (curX - half) + 'px, ' + (curY - half) + 'px, 0)';
      requestAnimationFrame(renderCursor);
    }
    requestAnimationFrame(renderCursor);
  }

  // 6. Realistic 3-layer soft bokeh snowfall
  var snowCanvas = document.getElementById('snow-canvas');
  if (snowCanvas && !prefersReducedMotion) {
    var ctx = snowCanvas.getContext('2d');
    if (ctx) {
      var width = 0;
      var height = 0;
      var flakes = [];
      var flakeCount = window.innerWidth < 768 ? 28 : 48;
      var windPhase = 0;

      function resizeSnow() {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        snowCanvas.width = Math.floor(width * dpr);
        snowCanvas.height = Math.floor(height * dpr);
        snowCanvas.style.width = width + 'px';
        snowCanvas.style.height = height + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function createFlake(startRandomY) {
        // 0 = far/small, 1 = mid, 2 = near/soft bokeh
        var layerRoll = Math.random();
        var layer = layerRoll < 0.55 ? 0 : layerRoll < 0.88 ? 1 : 2;
        var isGold = Math.random() < 0.18;
        var radius = layer === 0 ? 1.5 + Math.random() * 1.4 : layer === 1 ? 3.2 + Math.random() * 2.0 : 5.5 + Math.random() * 3.5;
        var vy = layer === 0 ? 0.25 + Math.random() * 0.25 : layer === 1 ? 0.45 + Math.random() * 0.35 : 0.7 + Math.random() * 0.45;
        var alpha = layer === 0 ? 0.2 + Math.random() * 0.18 : layer === 1 ? 0.24 + Math.random() * 0.18 : 0.14 + Math.random() * 0.14;

        return {
          x: Math.random() * (width || window.innerWidth),
          y: startRandomY ? Math.random() * (height || window.innerHeight) : -radius * 2,
          r: radius,
          vy: vy,
          vxBase: (Math.random() - 0.35) * 0.22,
          sway: Math.random() * Math.PI * 2,
          swaySpeed: 0.006 + Math.random() * 0.012,
          swayAmp: layer === 0 ? 0.18 : layer === 1 ? 0.32 : 0.48,
          alpha: alpha,
          isGold: isGold,
          twinklePhase: Math.random() * Math.PI * 2,
        };
      }

      resizeSnow();
      for (var s = 0; s < flakeCount; s++) {
        flakes.push(createFlake(true));
      }
      window.addEventListener('resize', resizeSnow, { passive: true });

      function drawSnow() {
        ctx.clearRect(0, 0, width, height);
        windPhase += 0.004;
        var globalWind = Math.sin(windPhase) * 0.22;

        for (var i = 0; i < flakes.length; i++) {
          var f = flakes[i];
          f.sway += f.swaySpeed;
          f.twinklePhase += 0.02;
          f.x += f.vxBase + globalWind + Math.sin(f.sway) * f.swayAmp;
          f.y += f.vy;

          if (f.y > height + f.r * 2) {
            flakes[i] = createFlake(false);
          } else if (f.x > width + f.r * 2) {
            f.x = -f.r * 2;
          } else if (f.x < -f.r * 2) {
            f.x = width + f.r * 2;
          }

          var curAlpha = f.isGold ? f.alpha * (0.65 + 0.35 * Math.sin(f.twinklePhase)) : f.alpha;
          var rgb = f.isGold ? '255, 221, 166' : '255, 255, 255';
          var grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
          grad.addColorStop(0, 'rgba(' + rgb + ', ' + curAlpha.toFixed(2) + ')');
          grad.addColorStop(0.45, 'rgba(' + rgb + ', ' + (curAlpha * 0.45).toFixed(2) + ')');
          grad.addColorStop(1, 'rgba(' + rgb + ', 0)');

          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        }
        requestAnimationFrame(drawSnow);
      }

      requestAnimationFrame(drawSnow);
    }
  }

  // 7. Live Browser Project Preview (iPhone Simulator + Slides + Fullscreen Modal)
  var browserStage = document.getElementById('vol-browser-stage');
  var iphoneBtn = document.getElementById('vol-iphone-toggle');
  var expandBtn = document.getElementById('vol-expand-btn');
  var volSlides = Array.prototype.slice.call(document.querySelectorAll('.vol-slide'));
  var volDots = Array.prototype.slice.call(document.querySelectorAll('.vol-dot'));
  var currentSlide = 0;

  function setVolSlide(idx) {
    currentSlide = idx;
    for (var i = 0; i < volSlides.length; i++) {
      volSlides[i].classList.toggle('is-active', i === idx);
    }
    for (var j = 0; j < volDots.length; j++) {
      volDots[j].classList.toggle('is-active', j === idx);
    }
  }

  if (volSlides.length) {
    volDots.forEach(function (dot, idx) {
      dot.addEventListener('click', function () {
        setVolSlide(idx);
      });
    });

    setInterval(function () {
      if (!document.hidden) {
        setVolSlide((currentSlide + 1) % volSlides.length);
      }
    }, 4500);
  }

  if (iphoneBtn && browserStage) {
    iphoneBtn.addEventListener('click', function () {
      var isMobile = browserStage.classList.toggle('is-iphone');
      iphoneBtn.classList.toggle('is-active', isMobile);
      iphoneBtn.setAttribute('aria-pressed', isMobile ? 'true' : 'false');
    });
  }

  var previewModal = document.getElementById('preview-modal');
  var previewImg = document.getElementById('preview-modal-img');
  var previewClose = document.getElementById('preview-modal-close');
  var previewExpandAlt = document.getElementById('vol-expand-alt');

  function openPreviewModal() {
    if (!previewModal || !previewImg) return;
    var active = volSlides[currentSlide] || volSlides[0];
    if (active) {
      previewImg.src = active.getAttribute('src') || '';
      previewImg.alt = active.getAttribute('alt') || 'Volodium Parfum';
    }
    previewModal.classList.add('is-open');
    previewModal.setAttribute('aria-hidden', 'false');
  }

  function closePreviewModal() {
    if (!previewModal) return;
    previewModal.classList.remove('is-open');
    previewModal.setAttribute('aria-hidden', 'true');
  }

  if (expandBtn) expandBtn.addEventListener('click', openPreviewModal);
  if (previewExpandAlt) previewExpandAlt.addEventListener('click', openPreviewModal);
  if (previewClose) previewClose.addEventListener('click', closePreviewModal);
  if (previewModal) {
    previewModal.addEventListener('click', function (e) {
      if (e.target === previewModal) closePreviewModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && previewModal && previewModal.classList.contains('is-open')) {
      closePreviewModal();
    }
  });
})();
