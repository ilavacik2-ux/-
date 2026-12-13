(function () {
  'use strict';

  var prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
  var nonameSweep1 = document.getElementById('noname-sweep-1');
  var nonameSweep2 = document.getElementById('noname-sweep-2');
  var launchRocket = document.getElementById('launch-rocket');
  var manifestSweep = document.getElementById('manifest-sweep');
  var heroInner = document.querySelector('.m-hero-center-inner');
  var scrollProgressBar = document.getElementById('scroll-progress-bar');

  var rocketStage = document.getElementById('rocket-transition');
  var rtRocket = document.getElementById('rt-rocket');
  var rtVoidGlow = document.getElementById('rt-void-glow');
  var rtShockwave = document.getElementById('rt-shockwave');
  var rtExplosion = document.getElementById('rt-explosion');
  var projectsV2 = document.getElementById('projects-v2');

  var isDesktop = function () {
    return window.innerWidth > 900;
  };

  if (!prefersReducedMotion) {
    var targetCards = 0;
    var currentCards = 0;
    var targetSheet = 0;
    var currentSheet = 0;
    var targetNoname = 0;
    var currentNoname = 0;
    var targetManifest = 0;
    var currentManifest = 0;
    var targetRocket = 0;
    var currentRocket = 0;

    function computeTargets() {
      var vh = window.innerHeight || 900;
      var scrollY = window.scrollY || window.pageYOffset || 0;

      if (scrollProgressBar) {
        var maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
        var pct = Math.min(100, Math.max(0, (scrollY / maxScroll) * 100));
        scrollProgressBar.style.width = pct.toFixed(2) + '%';
      }

      if (heroInner) {
        var heroRatio = Math.min(1, Math.max(0, scrollY / (vh * 0.85)));
        heroInner.style.transform = 'translate3d(0, ' + (heroRatio * 42).toFixed(1) + 'px, 0) scale(' + (1 - heroRatio * 0.05).toFixed(4) + ')';
        heroInner.style.opacity = Math.max(0, 1 - heroRatio * 1.15).toFixed(3);
      }

      if (cardsStage && isDesktop()) {
        var rect = cardsStage.getBoundingClientRect();
        var scrollable = Math.max(1, cardsStage.offsetHeight - vh);
        var raw = Math.min(1, Math.max(0, -rect.top / scrollable));
        targetCards = Math.min(1, raw / 0.88);
      } else if (cardsSweep && !isDesktop()) {
        var cRect = cardsSweep.getBoundingClientRect();
        var cRaw = Math.min(1, Math.max(0, (vh * 0.9 - cRect.top) / (vh * 0.45)));
        cardsSweep.style.setProperty('--p', (15 + 85 * cRaw).toFixed(1) + '%');
      }

      if (nonameSweep1) {
        var nRect = nonameSweep1.getBoundingClientRect();
        var nRaw = (vh * 0.88 - nRect.top) / (vh * 0.48);
        targetNoname = Math.min(1, Math.max(0, nRaw));
      }

      if (manifestSweep) {
        var mRect = manifestSweep.getBoundingClientRect();
        var mRaw = (vh * 0.9 - mRect.top) / (vh * 0.45);
        targetManifest = Math.min(1, Math.max(0, mRaw));
      }

      if (whiteSheet) {
        var sRect = whiteSheet.getBoundingClientRect();
        // Progress from 0 when top enters bottom of screen -> 1 when top reaches 25% of viewport
        var sRaw = (vh - sRect.top) / (vh * 0.78);
        targetSheet = Math.min(1, Math.max(0, sRaw));
      }

      if (rocketStage) {
        var rRect = rocketStage.getBoundingClientRect();
        var rScroll = Math.max(1, rocketStage.offsetHeight - vh);
        targetRocket = Math.min(1, Math.max(0, -rRect.top / rScroll));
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

      // Smooth left-to-right text sweep for ЗДЕСЬ ВСЁ СОЗДАНО / ДЛЯ ВАШЕГО ЗАПУСКА
      if (nonameSweep1 && nonameSweep2) {
        currentNoname += (targetNoname - currentNoname) * 0.065;
        var line1Pct = Math.min(100, (currentNoname / 0.58) * 100);
        var line2Pct = Math.min(100, Math.max(0, ((currentNoname - 0.38) / 0.62) * 100));
        nonameSweep1.style.setProperty('--p', line1Pct.toFixed(1) + '%');
        nonameSweep2.style.setProperty('--p', line2Pct.toFixed(1) + '%');
        if (launchRocket) {
          if (line2Pct >= 92 && !launchRocket.classList.contains('is-launched')) {
            launchRocket.classList.add('is-launched');
          } else if (line2Pct < 55 && launchRocket.classList.contains('is-launched')) {
            launchRocket.classList.remove('is-launched');
          }
        }
      }

      if (manifestSweep) {
        currentManifest += (targetManifest - currentManifest) * 0.065;
        manifestSweep.style.setProperty('--p', (currentManifest * 100).toFixed(1) + '%');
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

      // Rocket flight through empty void -> fullscreen explosion -> reveal #projects-v2
      if (rocketStage && rtRocket && rtExplosion && rtShockwave) {
        currentRocket += (targetRocket - currentRocket) * 0.14;
        var rp = currentRocket;

        // 1. Flight phase (0 -> 0.56)
        var f = Math.min(1, rp / 0.56);
        var fEase = f * f * (3 - 2 * f);
        var rx = -32 + 32 * fEase; // vw
        var ry = -38 + 40 * fEase; // vh
        var rScale = 0.6 + 0.85 * fEase;
        var rOp = rp < 0.02 ? rp / 0.02 : (rp < 0.54 ? 1 : Math.max(0, 1 - (rp - 0.54) / 0.06));
        rtRocket.style.transform =
          'translate3d(' + rx.toFixed(2) + 'vw, ' + ry.toFixed(2) + 'vh, 0) rotate(115deg) scale(' + rScale.toFixed(3) + ')';
        rtRocket.style.opacity = rOp.toFixed(3);

        if (rtVoidGlow) {
          var glowOp = rp < 0.56 ? Math.min(0.9, fEase * 0.9) : Math.max(0, 0.9 - (rp - 0.56) / 0.25);
          rtVoidGlow.style.opacity = glowOp.toFixed(3);
          rtVoidGlow.style.transform = 'scale(' + (0.4 + 0.9 * fEase).toFixed(3) + ')';
        }

        // 2. Explosion & shockwave phase (0.54 -> 1.0)
        var e = Math.max(0, (rp - 0.54) / 0.46);
        if (e > 0) {
          var swProg = Math.min(1, e / 0.65);
          var swScale = 0.1 + 5.2 * (1 - Math.pow(1 - swProg, 2));
          var swOp = swProg < 0.2 ? swProg / 0.2 : Math.max(0, 1 - (swProg - 0.2) / 0.8);
          rtShockwave.style.transform = 'scale(' + swScale.toFixed(3) + ')';
          rtShockwave.style.opacity = swOp.toFixed(3);

          var exScale = e < 0.36 ? (0.04 + 2.4 * (e / 0.36)) : (2.44 + 0.6 * ((e - 0.36) / 0.64));
          var exOp = e < 0.32 ? (e / 0.32) : Math.max(0, 1 - (e - 0.32) / 0.68);
          rtExplosion.style.transform = 'scale(' + exScale.toFixed(3) + ')';
          rtExplosion.style.opacity = exOp.toFixed(3);
        } else {
          rtShockwave.style.opacity = '0';
          rtExplosion.style.opacity = '0';
        }

        // 3. Reveal next slide (#projects-v2) out of the explosion (0.68 -> 1.0)
        if (projectsV2) {
          if (rp >= 0.985) {
            projectsV2.style.opacity = '1';
            projectsV2.style.transform = 'none';
          } else {
            var rev = Math.min(1, Math.max(0, (rp - 0.68) / 0.30));
            projectsV2.style.opacity = rev.toFixed(3);
            projectsV2.style.transform =
              'translate3d(0, ' + ((1 - rev) * 36).toFixed(1) + 'px, 0) scale(' + (0.96 + 0.04 * rev).toFixed(4) + ')';
          }
        }
      }

      requestAnimationFrame(animateScrollScenes);
    }

    window.addEventListener('scroll', computeTargets, { passive: true });
    window.addEventListener('resize', computeTargets, { passive: true });
    computeTargets();
    requestAnimationFrame(animateScrollScenes);
  }

  // Cursor spotlight tracking on process, advantage, project & pricing cards
  if (!prefersReducedMotion) {
    document.querySelectorAll('.m-process-card, .noname-cell, .browser-card, .m-price-card').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (e.clientX - r.left).toFixed(1) + 'px');
        el.style.setProperty('--my', (e.clientY - r.top).toFixed(1) + 'px');
      });
    });
  }

  // 4. Slow Scroll Reveal (includes .m-white-card on mobile)
  var revealNodes = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if (!isDesktop()) {
    revealNodes = revealNodes.concat(whiteCards);
  }
  if (revealNodes.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealNodes.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealNodes.forEach(function (el) {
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

})();
