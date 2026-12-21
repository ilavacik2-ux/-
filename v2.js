(function () {
  'use strict';

  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  if (!window.location.hash) {
    window.scrollTo(0, 0);
    window.addEventListener('load', function () {
      if (!window.location.hash) {
        window.scrollTo(0, 0);
      }
    });
  }

  var prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Fullscreen Menu
  var menuBtn = document.getElementById('m-menu-toggle');
  var overlayMenu = document.getElementById('m-overlay-menu');
  var savedMenuScrollY = 0;

  function setMenu(open, skipRestoreScroll) {
    var isCurrentlyOpen = document.body.classList.contains('m-menu-open');
    if (open && !isCurrentlyOpen) {
      savedMenuScrollY = window.scrollY || window.pageYOffset || 0;
      document.body.style.position = 'fixed';
      document.body.style.top = '-' + savedMenuScrollY + 'px';
      document.body.style.left = '0';
      document.body.style.right = '0';
      document.body.style.width = '100%';
    } else if (!open && isCurrentlyOpen) {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.width = '';
      if (!skipRestoreScroll) {
        window.scrollTo(0, savedMenuScrollY);
      }
    }
    document.documentElement.classList.toggle('m-menu-open', open);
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
      setMenu(false, true);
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
  var manifestSweep = document.getElementById('manifest-sweep');
  var heroInner = document.querySelector('.m-hero-center-inner');
  var scrollProgressBar = document.getElementById('scroll-progress-bar');

  var rocketStage = document.getElementById('rocket-transition');
  var rtSticky = rocketStage ? rocketStage.querySelector('.rocket-transition-sticky') : null;
  var rtRocket = document.getElementById('rt-rocket');
  var rtVoidGlow = document.getElementById('rt-void-glow');
  var rtCanvas = document.getElementById('rt-canvas');
  var rtFlash = document.getElementById('rt-flash');
  var advantagesV2 = document.getElementById('advantages-v2');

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

    var rtCtx = rtCanvas ? rtCanvas.getContext('2d') : null;
    var rtW = 0;
    var rtH = 0;
    var rtDpr = 1;
    var rtParticles = [];
    var rtRings = [];
    var rtExploded = false;
    var rtDone = false;
    var rtShake = 0;

    function resizeRtCanvas() {
      if (!rtCanvas || !rtCtx) return;
      rtDpr = Math.min(window.devicePixelRatio || 1, 2);
      rtW = window.innerWidth || 1200;
      rtH = window.innerHeight || 800;
      rtCanvas.width = Math.round(rtW * rtDpr);
      rtCanvas.height = Math.round(rtH * rtDpr);
      rtCtx.setTransform(rtDpr, 0, 0, rtDpr, 0, 0);
    }

    if (rtCanvas) {
      resizeRtCanvas();
      window.addEventListener('resize', resizeRtCanvas, { passive: true });
    }

    function spawnRtTrail(x, y) {
      if (rtParticles.length > 260) return;
      for (var i = 0; i < 2; i++) {
        var ang = (-135 + (Math.random() - 0.5) * 32) * (Math.PI / 180);
        var spd = 1.2 + Math.random() * 2.8;
        rtParticles.push({
          x: x + (Math.random() - 0.5) * 8,
          y: y + (Math.random() - 0.5) * 8,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          r: 2 + Math.random() * 4.5,
          life: 0,
          maxLife: 24 + Math.random() * 20,
          type: Math.random() < 0.35 ? 'spark' : 'ember'
        });
      }
    }

    function triggerRtExplosion(cx, cy) {
      rtShake = 1;
      rtRings.push(
        { x: cx, y: cy, r: 8, maxR: Math.max(rtW, rtH) * 0.9, life: 0, maxLife: 42, width: 4, color: 'rgba(255, 224, 150,' },
        { x: cx, y: cy, r: 4, maxR: Math.max(rtW, rtH) * 0.65, life: 0, maxLife: 54, width: 2.5, color: 'rgba(251, 146, 60,' }
      );
      // Radial sparks
      for (var i = 0; i < 140; i++) {
        var angle = Math.random() * Math.PI * 2;
        var speed = 3 + Math.pow(Math.random(), 0.7) * 18;
        rtParticles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.5 + Math.random() * 3.8,
          life: 0,
          maxLife: 36 + Math.random() * 38,
          type: 'spark'
        });
      }
      // Fireball embers
      for (var j = 0; j < 28; j++) {
        var a2 = Math.random() * Math.PI * 2;
        var s2 = 1 + Math.random() * 7;
        rtParticles.push({
          x: cx + (Math.random() - 0.5) * 24,
          y: cy + (Math.random() - 0.5) * 24,
          vx: Math.cos(a2) * s2,
          vy: Math.sin(a2) * s2,
          r: 18 + Math.random() * 38,
          life: 0,
          maxLife: 34 + Math.random() * 24,
          type: 'fireball'
        });
      }
    }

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
      // Smooth slow lerp for cards on desktop (0.045)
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

      // Rocket flight through empty void -> one-shot particle explosion -> reveal #advantages-v2
      if (rocketStage && rtRocket && rtCanvas && rtCtx && !rtDone) {
        if (rtExploded) {
          targetRocket = Math.max(targetRocket, 1);
        }
        currentRocket += (targetRocket - currentRocket) * (rtExploded ? 0.08 : 0.14);
        var rp = currentRocket;

        // 1. Flight phase (0 -> 0.56)
        var f = Math.min(1, rp / 0.56);
        var fEase = f * f * (3 - 2 * f);
        var rx = -30 + 30 * fEase; // vw
        var ry = -42 + 44 * fEase; // vh
        var rScale = 0.55 + 0.75 * fEase;
        var rOp = rp < 0.02 ? rp / 0.02 : (rp < 0.54 ? 1 : Math.max(0, 1 - (rp - 0.54) / 0.05));
        rtRocket.style.transform =
          'translate3d(' + rx.toFixed(2) + 'vw, ' + ry.toFixed(2) + 'vh, 0) rotate(138deg) scale(' + rScale.toFixed(3) + ')';
        rtRocket.style.opacity = rOp.toFixed(3);

        // Spawn glowing trail behind rocket while flying
        if (rp > 0.03 && rp < 0.54 && Math.abs(targetRocket - currentRocket) > 0.0008) {
          var nozX = rtW * 0.5 + (rx / 100) * rtW - 34 * rScale;
          var nozY = rtH * 0.5 + (ry / 100) * rtH - 34 * rScale;
          spawnRtTrail(nozX, nozY);
        }

        if (rtVoidGlow) {
          var glowOp = rp < 0.56 ? Math.min(0.85, fEase * 0.85) : Math.max(0, 0.85 - (rp - 0.56) / 0.25);
          rtVoidGlow.style.opacity = glowOp.toFixed(3);
          rtVoidGlow.style.transform = 'scale(' + (0.4 + 0.9 * fEase).toFixed(3) + ')';
        }

        // 2. Trigger Canvas explosion at impact (one-shot)
        if (rp >= 0.54 && !rtExploded) {
          rtExploded = true;
          triggerRtExplosion(rtW * 0.5, rtH * 0.52);
        }

        // Peak screen flash + subtle camera shake
        if (rtFlash) {
          var e = Math.max(0, (rp - 0.54) / 0.46);
          var flashOp = e > 0 ? (e < 0.22 ? (e / 0.22) * 0.95 : Math.max(0, 0.95 * (1 - (e - 0.22) / 0.65))) : 0;
          rtFlash.style.opacity = flashOp.toFixed(3);
          rtFlash.style.transform = 'scale(' + (0.85 + e * 0.55).toFixed(3) + ')';
        }

        if (rtSticky) {
          if (rtShake > 0.02) {
            rtShake *= 0.86;
            var sx = (Math.random() - 0.5) * 14 * rtShake;
            var sy = (Math.random() - 0.5) * 14 * rtShake;
            rtSticky.style.transform = 'translate3d(' + sx.toFixed(1) + 'px, ' + sy.toFixed(1) + 'px, 0)';
          } else if (rtSticky.style.transform) {
            rtSticky.style.transform = '';
          }
        }

        // Render Canvas particles & shockwave rings
        if (rtParticles.length || rtRings.length) {
          rtCtx.clearRect(0, 0, rtW, rtH);
          rtCtx.save();
          rtCtx.globalCompositeOperation = 'lighter';

          for (var ri = rtRings.length - 1; ri >= 0; ri--) {
            var ring = rtRings[ri];
            ring.life++;
            var rProg = ring.life / ring.maxLife;
            if (rProg >= 1) {
              rtRings.splice(ri, 1);
              continue;
            }
            var curR = ring.r + (ring.maxR - ring.r) * (1 - Math.pow(1 - rProg, 2.5));
            var rAlpha = (1 - rProg) * 0.75;
            rtCtx.beginPath();
            rtCtx.arc(ring.x, ring.y, curR, 0, Math.PI * 2);
            rtCtx.strokeStyle = ring.color + rAlpha.toFixed(3) + ')';
            rtCtx.lineWidth = ring.width * (1 - rProg * 0.6);
            rtCtx.stroke();
          }

          for (var pi = rtParticles.length - 1; pi >= 0; pi--) {
            var p = rtParticles[pi];
            p.life++;
            var pProg = p.life / p.maxLife;
            if (pProg >= 1) {
              rtParticles.splice(pi, 1);
              continue;
            }
            p.vx *= 0.965;
            p.vy *= 0.965;
            if (p.type === 'spark') p.vy += 0.08;
            p.x += p.vx;
            p.y += p.vy;

            var alpha = 1 - pProg;
            if (p.type === 'fireball') {
              var rad = p.r * (0.6 + pProg * 1.6);
              var grad = rtCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad);
              grad.addColorStop(0, 'rgba(255, 243, 196, ' + (alpha * 0.65).toFixed(3) + ')');
              grad.addColorStop(0.45, 'rgba(251, 146, 60, ' + (alpha * 0.4).toFixed(3) + ')');
              grad.addColorStop(1, 'rgba(234, 88, 12, 0)');
              rtCtx.fillStyle = grad;
              rtCtx.beginPath();
              rtCtx.arc(p.x, p.y, rad, 0, Math.PI * 2);
              rtCtx.fill();
            } else if (p.type === 'ember') {
              rtCtx.fillStyle = 'rgba(251, 146, 60, ' + (alpha * 0.7).toFixed(3) + ')';
              rtCtx.beginPath();
              rtCtx.arc(p.x, p.y, p.r * (1 - pProg * 0.5), 0, Math.PI * 2);
              rtCtx.fill();
            } else {
              // Glowing spark streak
              rtCtx.strokeStyle = pProg < 0.35
                ? 'rgba(255, 255, 255, ' + alpha.toFixed(3) + ')'
                : 'rgba(253, 186, 116, ' + alpha.toFixed(3) + ')';
              rtCtx.lineWidth = p.r * (1 - pProg * 0.5);
              rtCtx.lineCap = 'round';
              rtCtx.beginPath();
              rtCtx.moveTo(p.x, p.y);
              rtCtx.lineTo(p.x - p.vx * 2.2, p.y - p.vy * 2.2);
              rtCtx.stroke();
            }
          }
          rtCtx.restore();
        } else {
          rtCtx.clearRect(0, 0, rtW, rtH);
        }

        // 3. Reveal #advantages-v2 (ЗДЕСЬ ВСЁ СОЗДАНО ДЛЯ ВАШЕГО ЗАПУСКА) right out of the explosion (0.56 -> 0.88)
        if (advantagesV2) {
          if (rp >= 0.90) {
            advantagesV2.style.opacity = '1';
            advantagesV2.style.transform = 'none';
          } else {
            var rev = Math.min(1, Math.max(0, (rp - 0.56) / 0.32));
            advantagesV2.style.opacity = rev.toFixed(3);
            advantagesV2.style.transform =
              'translate3d(0, ' + ((1 - rev) * 28).toFixed(1) + 'px, 0) scale(' + (0.96 + 0.04 * rev).toFixed(4) + ')';
          }
        }

        if (rtExploded && rp >= 0.94 && rtParticles.length === 0 && rtRings.length === 0) {
          rtDone = true;
          var removedH = rocketStage.offsetHeight + (parseFloat(getComputedStyle(rocketStage).marginBottom) || 0);
          var prevBehavior = document.documentElement.style.scrollBehavior;
          document.documentElement.style.scrollBehavior = 'auto';
          rocketStage.style.display = 'none';
          if (removedH > 0) {
            window.scrollTo(0, Math.max(0, (window.scrollY || window.pageYOffset || 0) - removedH));
          }
          document.documentElement.style.scrollBehavior = prevBehavior;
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
    document.querySelectorAll('.m-process-card, .browser-card, .m-price-card').forEach(function (el) {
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

  /* Pop-in New Year Discount Toast + Live Countdown to Jan 1 */
  var nyToast = document.getElementById('ny-toast');
  if (nyToast) {
    var nyDismissed = false;
    try {
      nyDismissed = sessionStorage.getItem('ny_toast_closed') === '1';
    } catch (e) {}

    var nyTimerEl = document.getElementById('ny-toast-timer');
    var nyInterval = null;
    var pad2 = function (n) { return n < 10 ? '0' + n : String(n); };

    var updateNyTimer = function () {
      if (!nyTimerEl) return;
      var now = new Date();
      var target = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);
      var diff = Math.max(0, target.getTime() - now.getTime());
      var totalSec = Math.floor(diff / 1000);
      var days = Math.floor(totalSec / 86400);
      var hours = Math.floor((totalSec % 86400) / 3600);
      var mins = Math.floor((totalSec % 3600) / 60);
      var secs = totalSec % 60;
      nyTimerEl.textContent = 'До НГ: ' + days + 'д ' + pad2(hours) + 'ч ' + pad2(mins) + 'м ' + pad2(secs) + 'с';
    };

    var closeNyToast = function () {
      nyToast.classList.remove('is-visible');
      if (nyInterval) {
        clearInterval(nyInterval);
        nyInterval = null;
      }
      try { sessionStorage.setItem('ny_toast_closed', '1'); } catch (e) {}
      setTimeout(function () {
        nyToast.setAttribute('hidden', '');
      }, 460);
    };

    if (!nyDismissed) {
      updateNyTimer();
      nyInterval = setInterval(updateNyTimer, 1000);
      setTimeout(function () {
        nyToast.removeAttribute('hidden');
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            nyToast.classList.add('is-visible');
          });
        });
      }, 950);
    }

    var nyCloseBtn = document.getElementById('ny-toast-close');
    var nyCtaBtn = document.getElementById('ny-toast-cta');
    if (nyCloseBtn) nyCloseBtn.addEventListener('click', closeNyToast);
    if (nyCtaBtn) nyCtaBtn.addEventListener('click', closeNyToast);
  }

  /* Scroll-Driven Timeline Line & Water-Fill on Process Steps (01-04) */
  var processWrap = document.getElementById('m-process-cards');
  var processLineFill = document.getElementById('m-process-line-fill');
  var processCards = document.querySelectorAll('.m-process-card');
  if (processWrap && processCards.length) {
    var updateProcessLine = function () {
      var rect = processWrap.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      var triggerY = vh * 0.65;
      var progress = (triggerY - rect.top) / Math.max(1, rect.height);
      progress = Math.max(0, Math.min(1, progress));
      if (processLineFill) {
        processLineFill.style.height = (progress * 100).toFixed(1) + '%';
      }
      processCards.forEach(function (card) {
        var cRect = card.getBoundingClientRect();
        if (cRect.top <= triggerY) {
          card.classList.add('is-water-filled');
        } else {
          card.classList.remove('is-water-filled');
        }
      });
    };
    window.addEventListener('scroll', updateProcessLine, { passive: true });
    updateProcessLine();
  }

  /* Active Section Highlight in Top Scrollable Tabs */
  var topTabsNav = document.getElementById('m-top-tabs');
  if (topTabsNav) {
    var tabLinks = Array.prototype.slice.call(topTabsNav.querySelectorAll('a[href^="#"]'));
    var tabTargets = tabLinks.map(function (a) {
      var id = a.getAttribute('href').slice(1);
      return { link: a, el: document.getElementById(id) };
    }).filter(function (item) { return !!item.el; });

    var updateActiveTab = function () {
      var scrollMid = (window.innerHeight || 800) * 0.35;
      var current = tabTargets[0];
      for (var i = 0; i < tabTargets.length; i++) {
        var r = tabTargets[i].el.getBoundingClientRect();
        if (r.top <= scrollMid) current = tabTargets[i];
      }
      if (current) {
        tabLinks.forEach(function (l) { l.classList.remove('is-active'); });
        current.link.classList.add('is-active');
      }
    };
    window.addEventListener('scroll', updateActiveTab, { passive: true });
    updateActiveTab();
  }

})();
