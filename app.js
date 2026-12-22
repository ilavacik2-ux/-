(function () {
  'use strict';

  var TELEGRAM_HANDLE = 'Vatcik_Ilyu';
  var TELEGRAM_BASE_URL = 'https://t.me/' + TELEGRAM_HANDLE;
  var RATE_LIMIT_KEY = 'vi_brief_last_submit_ts';
  var COOLDOWN_MS = 20000;
  var TOTAL_STEPS = 6;

  // 1. Entrance animation completion & fallback
  var animated = document.querySelectorAll('.appear');
  animated.forEach(function (el) {
    el.addEventListener(
      'animationend',
      function () {
        el.classList.add('is-in');
      },
      { once: true }
    );
  });

  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      animated.forEach(function (el) {
        var anims = typeof el.getAnimations === 'function' ? el.getAnimations() : [];
        var hasActiveOrDone = anims.some(function (a) {
          return a.playState === 'running' || a.playState === 'finished';
        });
        if (!hasActiveOrDone) {
          el.classList.add('is-in');
        }
      });
    });
  });

  // 2. Mobile menu
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('site-nav');
  var backdrop = document.querySelector('.menu-backdrop');

  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    if (burger) {
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    }
  }

  if (burger) {
    burger.addEventListener('click', function () {
      setMenu(!document.body.classList.contains('menu-open'));
    });
  }

  if (nav) {
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenu(false);
      });
    });
  }

  if (backdrop) {
    backdrop.addEventListener('click', function () {
      setMenu(false);
    });
  }

  var mqDesktop = window.matchMedia('(min-width: 901px)');
  function handleDesktopResize(e) {
    if (e.matches) setMenu(false);
  }
  if (typeof mqDesktop.addEventListener === 'function') {
    mqDesktop.addEventListener('change', handleDesktopResize);
  } else if (typeof mqDesktop.addListener === 'function') {
    mqDesktop.addListener(handleDesktopResize);
  }

  // 3. Security utilities
  function sanitizePlainText(input, maxLength) {
    if (typeof input !== 'string') return '';
    return input
      .replace(/[\u0000-\u001F\u007F<>`]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, maxLength || 400);
  }

  function sanitizeUrlInput(rawUrl) {
    var clean = sanitizePlainText(rawUrl, 180);
    if (!clean) return '—';
    try {
      var parsed = new URL(clean);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.toString();
      }
      return '—';
    } catch {
      return '—';
    }
  }

  function isValidContact(value) {
    var cleaned = sanitizePlainText(value, 100);
    if (cleaned.length < 3 || cleaned.length > 100) return false;
    var tgPattern = /^@?[a-zA-Z0-9_]{4,32}$/;
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var phonePattern = /^\+?[0-9\s\-()]{7,20}$/;
    return tgPattern.test(cleaned) || emailPattern.test(cleaned) || phonePattern.test(cleaned);
  }

  // 5. Studio Brief Console -> Telegram
  var formOpenedAt = Date.now();
  var currentStep = 1;
  var state = {
    format: 'Интернет-магазин / бутик',
    traffic: 'Instagram* / реклама у блогеров',
    goal: 'Заявка в Telegram / мессенджер',
    style: 'Total Black минимализм',
    timeline: 'Стандарт (2–3 недели)',
    assets: 'Есть часть материалов',
  };

  var panes = document.querySelectorAll('.quiz-pane');
  var stepLabel = document.getElementById('quiz-step-label');
  var progressFill = document.getElementById('quiz-progress-fill');
  var prevBtn = document.getElementById('quiz-prev');
  var nextBtn = document.getElementById('quiz-next');
  var submitBtn = document.getElementById('quiz-submit');
  var copyBtn = document.getElementById('quiz-copy');
  var feedbackEl = document.getElementById('quiz-feedback');
  var completionBanner = document.getElementById('completion-banner');

  var nameInput = document.getElementById('brief-name');
  var contactInput = document.getElementById('brief-contact');
  var refInput = document.getElementById('brief-ref');
  var notesInput = document.getElementById('brief-notes');
  var customFormatWrap = document.getElementById('brief-format-custom-wrap');
  var customFormatInput = document.getElementById('brief-format-custom');
  var customStyleWrap = document.getElementById('brief-style-custom-wrap');
  var customStyleInput = document.getElementById('brief-style-custom');
  var customStylePicker = document.getElementById('brief-style-picker');
  var consentCheckbox = document.getElementById('brief-consent');
  var hpInput = document.getElementById('brief-company');

  var sumFormatEl = document.getElementById('sum-format');
  var sumTrafficEl = document.getElementById('sum-traffic');
  var sumGoalEl = document.getElementById('sum-goal');
  var sumStyleEl = document.getElementById('sum-style');
  var sumTimelineEl = document.getElementById('sum-timeline');
  var sumFeaturesEl = document.getElementById('sum-features');

  function setFeedback(kind, text) {
    if (!feedbackEl) return;
    feedbackEl.className = 'quiz-feedback' + (kind ? ' is-' + kind : '');
    feedbackEl.textContent = text || '';
  }

  function getGroupValues(group) {
    var vals = [];
    document
      .querySelectorAll('.option-btn[data-group="' + group + '"].is-selected')
      .forEach(function (btn) {
        var v = btn.getAttribute('data-value');
        if (v) vals.push(sanitizePlainText(v, 80));
      });
    return vals;
  }

  function getDisplayFormat() {
    var vals = getGroupValues('format');
    if (!vals.length) vals = [sanitizePlainText(state.format, 80)];
    return vals
      .map(function (v) {
        if (v.indexOf('Другое') === 0 && customFormatInput) {
          var customVal = sanitizePlainText(customFormatInput.value, 120);
          if (customVal) return 'Другое: ' + customVal;
        }
        return v;
      })
      .join(', ');
  }

  function getDisplayGroup(group) {
    var vals = getGroupValues(group);
    return vals.length ? vals.join(', ') : sanitizePlainText(state[group] || '', 80);
  }

  function getDisplayStyle() {
    var styleText = sanitizePlainText(state.style, 80);
    if (styleText === 'Свой цвет') {
      var customVal = customStyleInput ? sanitizePlainText(customStyleInput.value, 100) : '';
      var pickedHex = customStylePicker ? sanitizePlainText(customStylePicker.value, 16) : '';
      if (customVal && pickedHex && customVal.toLowerCase().indexOf(pickedHex.toLowerCase()) === -1) {
        return 'Свой цвет: ' + customVal + ' (' + pickedHex + ')';
      }
      if (customVal) {
        return 'Свой цвет: ' + customVal;
      }
      if (pickedHex) {
        return 'Свой цвет: ' + pickedHex;
      }
    }
    return styleText;
  }

  function getSelectedFeatures() {
    var selectedFeatures = [];
    document.querySelectorAll('.feature-chip.is-selected').forEach(function (chip) {
      var f = chip.getAttribute('data-feature');
      if (f) selectedFeatures.push(sanitizePlainText(f, 60));
    });
    return selectedFeatures;
  }

  function buildBriefText() {
    var name = sanitizePlainText(nameInput ? nameInput.value : '', 80) || '—';
    var contact = sanitizePlainText(contactInput ? contactInput.value : '', 100) || '—';
    var ref = sanitizeUrlInput(refInput ? refInput.value : '');
    var notes = sanitizePlainText(notesInput ? notesInput.value : '', 500) || '—';
    var selectedFeatures = getSelectedFeatures();

    return [
      '🚀 Привет, Илья! Новая заявка с сайта:',
      '',
      '📦 Формат: ' + getDisplayFormat(),
      '📣 Трафик: ' + getDisplayGroup('traffic'),
      '🎯 Цель: ' + getDisplayGroup('goal'),
      '🎨 Стиль: ' + getDisplayStyle(),
      '⏱ Сроки: ' + sanitizePlainText(state.timeline, 60),
      '📁 Материалы: ' + sanitizePlainText(state.assets, 80),
      '⚙️ Функции: ' + (selectedFeatures.length ? selectedFeatures.join(', ') : 'Базовая сборка'),
      '',
      '👤 Имя: ' + name,
      '📱 Контакт: ' + contact,
      '🔗 Референс: ' + ref,
      '📝 Задача: ' + notes,
    ].join('\n');
  }

  function refreshSummary() {
    var features = getSelectedFeatures();
    if (sumFormatEl) sumFormatEl.textContent = getDisplayFormat();
    if (sumTrafficEl) sumTrafficEl.textContent = getDisplayGroup('traffic');
    if (sumGoalEl) sumGoalEl.textContent = getDisplayGroup('goal');
    if (sumStyleEl) sumStyleEl.textContent = getDisplayStyle();
    if (sumTimelineEl) sumTimelineEl.textContent = state.timeline;
    if (sumFeaturesEl) {
      sumFeaturesEl.textContent = features.length ? features.join(', ') : 'Базовая сборка';
    }
  }

  function renderStep() {
    panes.forEach(function (pane) {
      var stepNum = Number(pane.getAttribute('data-step'));
      pane.classList.toggle('is-active', stepNum === currentStep);
    });

    if (stepLabel) stepLabel.textContent = 'Шаг ' + currentStep + ' из ' + TOTAL_STEPS;
    if (progressFill) progressFill.style.width = (currentStep / TOTAL_STEPS) * 100 + '%';

    if (prevBtn) prevBtn.style.display = currentStep === 1 ? 'none' : 'inline-flex';
    if (nextBtn) nextBtn.style.display = currentStep === TOTAL_STEPS ? 'none' : 'inline-flex';
    if (submitBtn) submitBtn.style.display = currentStep === TOTAL_STEPS ? 'inline-flex' : 'none';
    if (copyBtn) copyBtn.style.display = currentStep === TOTAL_STEPS ? 'inline-flex' : 'none';
  }

  document.querySelectorAll('.option-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var group = btn.getAttribute('data-group');
      var value = btn.getAttribute('data-value');
      if (!group || !value) return;

      var grid = btn.closest('.option-grid');
      var isMulti = grid && grid.getAttribute('data-multi') === 'true';

      if (isMulti) {
        var selectedCount = grid.querySelectorAll('.option-btn.is-selected').length;
        var wasSelected = btn.classList.contains('is-selected');
        if (wasSelected && selectedCount <= 1) {
          return;
        }
        btn.classList.toggle('is-selected', !wasSelected);
        btn.setAttribute('aria-pressed', !wasSelected ? 'true' : 'false');
        state[group] = getGroupValues(group).join(', ') || value;
      } else {
        state[group] = value;
        document
          .querySelectorAll('.option-btn[data-group="' + group + '"]')
          .forEach(function (sibling) {
            sibling.classList.remove('is-selected');
            sibling.setAttribute('aria-pressed', 'false');
          });
        btn.classList.add('is-selected');
        btn.setAttribute('aria-pressed', 'true');
      }

      if (group === 'format' && customFormatWrap) {
        var activeFormats = getGroupValues('format');
        var isCustom = activeFormats.some(function (v) { return v.indexOf('Другое') === 0; });
        customFormatWrap.hidden = !isCustom;
        if (isCustom && customFormatInput && btn.classList.contains('is-selected') && value.indexOf('Другое') === 0) {
          customFormatInput.focus();
        }
      }

      if (group === 'style' && customStyleWrap) {
        var isCustomStyle = value === 'Свой цвет';
        customStyleWrap.hidden = !isCustomStyle;
        if (isCustomStyle && customStyleInput) {
          customStyleInput.focus();
        }
      }

      setFeedback('', '');
      refreshSummary();
    });
  });

  document.querySelectorAll('.feature-chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      var next = !chip.classList.contains('is-selected');
      chip.classList.toggle('is-selected', next);
      chip.setAttribute('aria-pressed', next ? 'true' : 'false');
      setFeedback('', '');
      refreshSummary();
    });
  });

  refreshSummary();

  [nameInput, contactInput, refInput, notesInput, customFormatInput, customStyleInput].forEach(function (el) {
    if (el) {
      el.addEventListener('input', function () {
        setFeedback('', '');
        if (completionBanner) completionBanner.classList.remove('is-shown');
        refreshSummary();
      });
    }
  });

  if (customStylePicker) {
    customStylePicker.addEventListener('input', function () {
      setFeedback('', '');
      if (completionBanner) completionBanner.classList.remove('is-shown');
      refreshSummary();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      if (currentStep > 1) {
        currentStep -= 1;
        setFeedback('', '');
        renderStep();
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      if (currentStep < TOTAL_STEPS) {
        currentStep += 1;
        setFeedback('', '');
        renderStep();
      }
    });
  }

  function checkAntiBotGuard() {
    if (hpInput && hpInput.value.trim().length > 0) {
      return { ok: false, msg: 'Отправка заблокирована.' };
    }
    if (Date.now() - formOpenedAt < 1800) {
      return { ok: false, msg: 'Подождите пару секунд перед отправкой.' };
    }
    try {
      var lastTs = Number(window.sessionStorage.getItem(RATE_LIMIT_KEY) || '0');
      var diff = Date.now() - lastTs;
      if (lastTs > 0 && diff < COOLDOWN_MS) {
        return {
          ok: false,
          msg: 'Повторная отправка доступна через ' + Math.ceil((COOLDOWN_MS - diff) / 1000) + ' сек.',
        };
      }
    } catch {
      // Ignore storage restrictions
    }
    return { ok: true };
  }

  if (submitBtn) {
    submitBtn.addEventListener('click', function () {
      var nameVal = sanitizePlainText(nameInput ? nameInput.value : '', 80);
      var contactVal = sanitizePlainText(contactInput ? contactInput.value : '', 100);

      if (nameVal.length < 2) {
        setFeedback('error', 'Укажите имя (минимум 2 символа).');
        if (nameInput) nameInput.focus();
        return;
      }

      if (!isValidContact(contactVal)) {
        setFeedback('error', 'Укажите корректный Telegram (@username), телефон или email.');
        if (contactInput) contactInput.focus();
        return;
      }

      if (!consentCheckbox || !consentCheckbox.checked) {
        setFeedback('error', 'Подтвердите согласие с Политикой конфиденциальности (152-ФЗ).');
        if (consentCheckbox) consentCheckbox.focus();
        return;
      }

      var guard = checkAntiBotGuard();
      if (!guard.ok) {
        setFeedback('error', guard.msg);
        return;
      }

      try {
        window.sessionStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
      } catch {
        // Ignore storage restrictions
      }

      var text = buildBriefText();
      var tgUrl = TELEGRAM_BASE_URL + '?text=' + encodeURIComponent(text);
      setFeedback('', '');
      if (completionBanner) completionBanner.classList.add('is-shown');
      window.open(tgUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = buildBriefText();
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard
          .writeText(text)
          .then(function () {
            setFeedback('success', 'Текст брифа скопирован.');
          })
          .catch(function () {
            setFeedback('error', 'Скопируйте текст из карточки справа.');
          });
      } else {
        setFeedback('error', 'Скопируйте текст из карточки справа.');
      }
    });
  }

  document.querySelectorAll('[data-prefill-format]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var targetFormat = trigger.getAttribute('data-prefill-format');
      if (targetFormat) {
        state.format = targetFormat;
        document.querySelectorAll('.option-btn[data-group="format"]').forEach(function (btn) {
          var match = btn.getAttribute('data-value') === targetFormat;
          btn.classList.toggle('is-selected', match);
          btn.setAttribute('aria-pressed', match ? 'true' : 'false');
        });
        refreshSummary();
      }
    });
  });

  if (typeof URLSearchParams === 'function') {
    var slugParam = new URLSearchParams(window.location.search).get('format');
    if (slugParam) {
      var targetBtn = document.querySelector('.option-btn[data-group="format"][data-slug="' + slugParam + '"]');
      if (targetBtn) {
        state.format = targetBtn.getAttribute('data-value') || state.format;
        document.querySelectorAll('.option-btn[data-group="format"]').forEach(function (btn) {
          var match = btn === targetBtn;
          btn.classList.toggle('is-selected', match);
          btn.setAttribute('aria-pressed', match ? 'true' : 'false');
        });
      }
    }
  }

  renderStep();

  // 6. Legal modals (152-FZ Privacy Policy & Terms)
  var legalDocs = {
    privacy: {
      title: 'Политика конфиденциальности (152-ФЗ)',
      paragraphs: [
        '1. Общие положения. Настоящая Политика разработана в соответствии с Федеральным законом РФ от 27.07.2006 № 152-ФЗ «О персональных данных» и действует на сайте портфолио Вацика Ильи Владимировича (физическое лицо, Telegram @Vatcik_Ilyu).',
        '2. Принцип минимизации и отсутствие серверного хранения. Сайт является статическим и не передаёт, не собирает и не хранит персональные данные в серверных базах данных или CRM. Введённые в анкете сведения обрабатываются исключительно локально в браузере пользователя для формирования текстового сообщения.',
        '3. Передача данных. Отправка брифа происходит только по прямой инициативе пользователя при нажатии кнопки перехода в мессенджер Telegram.',
        '4. Защита. На сайте нет скрытых рекламных трекеров. Применены строгие HTTP-заголовки безопасности (CSP, X-Frame-Options, HSTS, Referrer-Policy), фильтрация пользовательского ввода и защита от автоматических отправок.',
        '5. Права пользователя. Вы можете в любой момент отказаться от отправки заявки или обратиться по вопросам переписки напрямую в Telegram: @Vatcik_Ilyu.',
      ],
    },
    terms: {
      title: 'Пользовательское соглашение',
      paragraphs: [
        '1. Статус сайта. Ресурс является персональным портфолио веб-разработчика Вацика Ильи Владимировича (@Vatcik_Ilyu) и носит информационный характер.',
        '2. Отсутствие публичной оферты. Описания проектов и сроков не являются публичной офертой по смыслу ст. 437 ГК РФ. Условия разработки согласуются индивидуально.',
        '3. Интеллектуальная собственность. Дизайн, исходный код и фотографии принадлежат их авторам.',
        '4. Связь. По всем вопросам: Telegram @Vatcik_Ilyu или ВКонтакте vk.ru/ilya_vatcik.',
      ],
    },
  };

  var modalBackdrop = document.getElementById('legal-modal');
  var modalTitle = document.getElementById('legal-modal-title');
  var modalBody = document.getElementById('legal-modal-body');
  var modalCloseBtn = document.getElementById('legal-modal-close');
  var lastFocusedEl = null;

  function openLegalModal(docKey) {
    var doc = legalDocs[docKey];
    if (!doc || !modalBackdrop || !modalTitle || !modalBody) return;
    lastFocusedEl = document.activeElement;
    modalTitle.textContent = doc.title;
    modalBody.textContent = '';
    doc.paragraphs.forEach(function (text) {
      var p = document.createElement('p');
      p.textContent = text;
      modalBody.appendChild(p);
    });
    modalBackdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeLegalModal() {
    if (!modalBackdrop || !modalBackdrop.classList.contains('is-open')) return;
    modalBackdrop.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('[data-legal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openLegalModal(btn.getAttribute('data-legal'));
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeLegalModal);

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', function (e) {
      if (e.target === modalBackdrop) closeLegalModal();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (document.body.classList.contains('menu-open')) setMenu(false);
      closeLegalModal();
    }
  });

  // 7. 3-phase sticky scroll story (firensmoke-inspired)
  var storySection = document.getElementById('story');
  var storyPhases = document.querySelectorAll('#story .story-phase');
  var prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function setStoryPhase(idx) {
    storyPhases.forEach(function (el, i) {
      el.classList.toggle('is-active', i === idx);
    });
  }

  if (storySection && storyPhases.length === 3) {
    if (prefersReducedMotion) {
      setStoryPhase(2);
    } else {
      var storyTicking = false;
      function updateStoryOnScroll() {
        var rect = storySection.getBoundingClientRect();
        var scrollable = Math.max(1, storySection.offsetHeight - window.innerHeight);
        var progress = Math.min(1, Math.max(0, -rect.top / scrollable));
        var phase = progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2;
        setStoryPhase(phase);
        storyTicking = false;
      }

      window.addEventListener(
        'scroll',
        function () {
          if (storyTicking) return;
          storyTicking = true;
          requestAnimationFrame(updateStoryOnScroll);
        },
        { passive: true }
      );
      updateStoryOnScroll();
    }
  }

  // 8. Realistic 3-layer soft bokeh snowfall with champagne sparkles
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
