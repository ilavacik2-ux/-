export type Lang = 'ru' | 'en';

export interface QuizQuestionOption {
  id: string;
  label: string;
}

export interface Dictionary {
  nav: {
    cases: string;
    about: string;
    quiz: string;
    headerCta: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    badge: string;
    line1Before: string;
    line1Em: string;
    line2: string;
    lede: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stats: [string, string, string];
  };
  cases: {
    sectionTitle: string;
    sectionLead: string;
    inspectButton: string;
    visitLive: string;
    modal: {
      close: string;
      overview: string;
      architecture: string;
      security: string;
      deliverables: string;
      openSite: string;
      discussSimilar: string;
    };
  };
  about: {
    eyebrow: string;
    headline: string;
    paragraphs: string[];
    highlights: Array<{ value: string; label: string }>;
    skillsTitle: string;
    skills: Array<{ title: string; desc: string }>;
  };
  quiz: {
    headlineBefore: string;
    headlineEm: string;
    lead: string;
    stepOf: string;
    back: string;
    next: string;
    step1Title: string;
    step1Options: QuizQuestionOption[];
    step2Title: string;
    step2Options: QuizQuestionOption[];
    step2StyleLabel: string;
    step2Styles: QuizQuestionOption[];
    step3Title: string;
    step3TimelineLabel: string;
    step3Timelines: QuizQuestionOption[];
    step3AssetsLabel: string;
    step3Assets: QuizQuestionOption[];
    step4Title: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    refLabel: string;
    refPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    consentBefore: string;
    consentPrivacyLink: string;
    consentAnd: string;
    consentTermsLink: string;
    submitTelegram: string;
    copyBrief: string;
    briefCopied: string;
    directTitle: string;
    telegramLabel: string;
    validationStep1: string;
    validationStep2: string;
    validationName: string;
    validationContact: string;
    validationConsent: string;
    guardTooFast: string;
    guardRateLimited: string;
    guardSuccess: string;
    summaryLabels: {
      format: string;
      goal: string;
      style: string;
      timeline: string;
      assets: string;
      name: string;
      contact: string;
      reference: string;
      notes: string;
    };
  };
  legal: {
    privacyTitle: string;
    termsTitle: string;
    privacyLink: string;
    termsLink: string;
    close: string;
    privacyBody: string[];
    termsBody: string[];
  };
  footer: {
    rights: string;
    builtBy: string;
    backToTop: string;
  };
}

export const DICTIONARY: Record<Lang, Dictionary> = {
  ru: {
    nav: {
      cases: 'Кейс',
      about: 'Обо мне',
      quiz: 'Анкета',
      headerCta: 'Обсудить проект',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
    },
    hero: {
      badge: 'Илья Вацик · @Vatcik_Ilyu — веб-разработка',
      line1Before: 'Создаю ',
      line1Em: 'авторские сайты',
      line2: 'с характером и защитой.',
      lede: 'Проектирую, рисую и собираю сайты под ключ: от концепции и адаптива до чистого кода и запуска — как магазин Volodium Parfum.',
      ctaPrimary: 'Заполнить анкету',
      ctaSecondary: 'Смотреть Volodium',
      stats: [
        'Volodium Parfum — запущенный бутик',
        'Полный цикл: дизайн, код и деплой',
        'Прямой бриф в Telegram',
      ],
    },
    cases: {
      sectionTitle: 'Реализованный проект',
      sectionLead: 'Живой пример подхода к эстетике, структуре витрины и технической чистоте.',
      inspectButton: 'Разобрать архитектуру',
      visitLive: 'Открыть volodiumparfum.ru',
      modal: {
        close: 'Закрыть',
        overview: 'Задача и визуал',
        architecture: 'Архитектура и функции',
        security: 'Защита и соответствие 152-ФЗ',
        deliverables: 'Ключевые модули',
        openSite: 'Перейти на сайт',
        discussSimilar: 'Хочу похожий уровень',
      },
    },
    about: {
      eyebrow: 'Обо мне',
      headline: 'Делаю сайты, которые выглядят дорого и работают без сбоев.',
      paragraphs: [
        'Я Илья Вацик (@Vatcik_Ilyu). Проектирую и разрабатываю сайты с нуля: от визуальной концепции и типографики до адаптива, анимаций и публикации на домен.',
        'Не использую шаблонные конструкторы — каждая страница собирается под задачу конкретного бренда, с упором на скорость загрузки, аккуратную мобильную версию и защиту форм от спама.',
      ],
      highlights: [
        { value: '100%', label: 'Собственная сборка без шаблонов и конструкторов' },
        { value: 'RU / EN', label: 'Двуязычная архитектура и быстрая адаптация' },
        { value: '152-ФЗ', label: 'Безопасность, CSP-заголовки и юридическая чистота' },
      ],
      skillsTitle: 'Что входит в работу над проектом',
      skills: [
        {
          title: 'Дизайн и типографика',
          desc: 'Чистая сетка, выразительные шрифтовые пары, внимание к воздуху и деталям.',
        },
        {
          title: 'Адаптив и анимации',
          desc: 'Плавный интерфейс на десктопе и телефоне, без перегруза и лагов.',
        },
        {
          title: 'Коммерция и логика',
          desc: 'Каталоги, корзины, фильтры, квизы и интеграция с Telegram или почтой.',
        },
        {
          title: 'Защита и запуск',
          desc: 'Фильтрация ввода, анти-бот защита, строгие заголовки и настройка домена.',
        },
      ],
    },
    quiz: {
      headlineBefore: 'Короткая анкета для ',
      headlineEm: 'старта проекта',
      lead: 'Ответь на 4 шага — сформируется готовый бриф, который можно сразу отправить мне в Telegram.',
      stepOf: 'Шаг {current} из {total}',
      back: 'Назад',
      next: 'Далее',
      step1Title: 'Какой формат сайта нужен?',
      step1Options: [
        { id: 'shop', label: 'Интернет-магазин / бутик' },
        { id: 'landing', label: 'Имиджевый лендинг' },
        { id: 'portfolio', label: 'Персональный сайт / портфолио' },
        { id: 'redesign', label: 'Редизайн существующего сайта' },
      ],
      step2Title: 'Главная цель проекта',
      step2Options: [
        { id: 'sales', label: 'Продажи и заявки' },
        { id: 'brand', label: 'Упаковка бренда и доверие' },
        { id: 'launch', label: 'Быстрый запуск нового продукта' },
        { id: 'custom', label: 'Индивидуальная задача' },
      ],
      step2StyleLabel: 'Близкий визуальный характер',
      step2Styles: [
        { id: 'boutique', label: 'Тёплый бутик / редакционный' },
        { id: 'minimal', label: 'Светлый минимализм' },
        { id: 'dark', label: 'Тёмный контраст' },
      ],
      step3Title: 'Сроки и готовность материалов',
      step3TimelineLabel: 'Желаемый срок',
      step3Timelines: [
        { id: 'fast', label: 'До 10 дней' },
        { id: 'standard', label: '2–3 недели' },
        { id: 'flexible', label: 'Без жёсткого дедлайна' },
      ],
      step3AssetsLabel: 'Что уже есть на руках?',
      step3Assets: [
        { id: 'all', label: 'Есть фото, тексты и понимание задачи' },
        { id: 'partial', label: 'Есть часть материалов, нужна помощь' },
        { id: 'scratch', label: 'Только идея — собираем с нуля' },
      ],
      step4Title: 'Контакты для связи',
      nameLabel: 'Как к тебе обращаться?',
      namePlaceholder: 'Например, Александр',
      contactLabel: 'Telegram, телефон или email',
      contactPlaceholder: '@username или +7 999 000-00-00',
      refLabel: 'Ссылки на примеры (если есть)',
      refPlaceholder: 'https://...',
      notesLabel: 'Комментарий к задаче',
      notesPlaceholder: 'Коротко о проекте, товарах или пожеланиях...',
      consentBefore: 'Я принимаю условия ',
      consentPrivacyLink: 'Политики конфиденциальности (152-ФЗ)',
      consentAnd: ' и ',
      consentTermsLink: 'Пользовательского соглашения',
      submitTelegram: 'Отправить в Telegram',
      copyBrief: 'Скопировать текст',
      briefCopied: 'Скопировано ✓',
      directTitle: 'Прямой контакт в Telegram',
      telegramLabel: '@Vatcik_Ilyu',
      validationStep1: 'Выбери формат сайта, чтобы продолжить.',
      validationStep2: 'Выбери основную цель проекта.',
      validationName: 'Укажи имя (минимум 2 символа).',
      validationContact: 'Укажи корректный Telegram (@username), телефон или email.',
      validationConsent: 'Подтверди согласие с Политикой конфиденциальности (152-ФЗ).',
      guardTooFast: 'Подожди пару секунд перед отправкой.',
      guardRateLimited: 'Подожди немного перед повторной отправкой.',
      guardSuccess: 'Бриф сформирован и готов к отправке в Telegram.',
      summaryLabels: {
        format: 'Формат',
        goal: 'Цель',
        style: 'Стиль',
        timeline: 'Сроки',
        assets: 'Материалы',
        name: 'Имя',
        contact: 'Контакт',
        reference: 'Референсы',
        notes: 'Комментарий',
      },
    },
    legal: {
      privacyTitle: 'Политика конфиденциальности (152-ФЗ)',
      termsTitle: 'Пользовательское соглашение',
      privacyLink: 'Политика конфиденциальности (152-ФЗ)',
      termsLink: 'Пользовательское соглашение',
      close: 'Закрыть',
      privacyBody: [
        '1. Общие положения. Настоящая Политика разработана в соответствии с Федеральным законом РФ от 27.07.2006 № 152-ФЗ «О персональных данных» и определяет порядок обработки данных на сайте Vatcik_Ilyu.',
        '2. Состав данных. Сайт не хранит персональные данные в базах данных на сервере. Сведения, введённые в анкете (имя, Telegram/телефон/email, описание проекта), обрабатываются локально в браузере для формирования текста заявки и передачи в Telegram по инициативе пользователя.',
        '3. Цели обработки. Связь с пользователем, консультация по разработке сайта, подготовка коммерческого предложения.',
        '4. Безопасность. На сайте применены строгие HTTP-заголовки (CSP, X-Frame-Options, Referrer-Policy), фильтрация пользовательского ввода от XSS и защита от автоматических отправок.',
        '5. Права пользователя. Вы вправе отказаться от отправки заявки в любой момент либо запросить удаление переписки, обратившись напрямую в Telegram @Vatcik_Ilyu.',
      ],
      termsBody: [
        '1. Предмет соглашения. Данный сайт является персональным портфолио Ильи Вацика (@Vatcik_Ilyu) и носит информационный характер.',
        '2. Публичная оферта. Информация о проектах, сроках и функциональности не является публичной офертой по смыслу ст. 437 ГК РФ. Точные условия разработки фиксируются индивидуально.',
        '3. Интеллектуальная собственность. Дизайн, тексты и программный код принадлежат их авторам. Демонстрация кейса Volodium Parfum согласована с владельцем бренда.',
        '4. Контакты. По всем вопросам работы сайта и сотрудничества обращайтесь в Telegram: @Vatcik_Ilyu.',
      ],
    },
    footer: {
      rights: '© 2026 Илья Вацик · @Vatcik_Ilyu',
      builtBy: 'Авторская веб-разработка',
      backToTop: 'Наверх',
    },
  },
  en: {
    nav: {
      cases: 'Case',
      about: 'About',
      quiz: 'Brief',
      headerCta: 'Start a Project',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      badge: 'Ilya Vatsik · @Vatcik_Ilyu — Web Studio',
      line1Before: 'Crafting ',
      line1Em: 'bespoke websites',
      line2: 'with character & security.',
      lede: 'Designing and engineering custom websites end-to-end: from visual identity and responsive motion to clean code and launch — like Volodium Parfum.',
      ctaPrimary: 'Fill Out Brief',
      ctaSecondary: 'View Volodium',
      stats: [
        'Volodium Parfum — live flagship store',
        'Full cycle: design, code & deployment',
        'Direct brief via Telegram',
      ],
    },
    cases: {
      sectionTitle: 'Featured Case Study',
      sectionLead: 'A live example of boutique aesthetics, storefront UX, and clean engineering.',
      inspectButton: 'Explore Architecture',
      visitLive: 'Visit volodiumparfum.ru',
      modal: {
        close: 'Close',
        overview: 'Challenge & Visual Direction',
        architecture: 'Architecture & Features',
        security: 'Security & Compliance',
        deliverables: 'Key Modules',
        openSite: 'Open Live Site',
        discussSimilar: 'Request Similar Build',
      },
    },
    about: {
      eyebrow: 'About Me',
      headline: 'Building websites that look editorial and run reliably.',
      paragraphs: [
        'I am Ilya Vatsik (@Vatcik_Ilyu). I design and build websites from scratch: from visual direction and typography to responsive layouts, subtle motion, and production launch.',
        'No generic templates — every site is tailored to the brand, focused on fast loading, crisp mobile ergonomics, and hardened form security.',
      ],
      highlights: [
        { value: '100%', label: 'Custom-coded from scratch without page builders' },
        { value: 'RU / EN', label: 'Bilingual architecture ready for global audiences' },
        { value: 'CSP A+', label: 'Strict security headers & input sanitization' },
      ],
      skillsTitle: 'What goes into every build',
      skills: [
        {
          title: 'Design & Typography',
          desc: 'Intentional grids, refined font pairings, whitespace, and strong visual hierarchy.',
        },
        {
          title: 'Responsive & Motion',
          desc: 'Smooth experience on desktop and mobile without bloat or layout shifts.',
        },
        {
          title: 'Commerce & Logic',
          desc: 'Catalogs, carts, filters, interactive quizzes, and messenger checkout.',
        },
        {
          title: 'Hardening & Launch',
          desc: 'Input sanitization, anti-bot guards, strict CSP headers, and domain setup.',
        },
      ],
    },
    quiz: {
      headlineBefore: 'Quick project ',
      headlineEm: 'brief',
      lead: 'Complete 4 quick steps to generate a structured brief and send it directly to my Telegram.',
      stepOf: 'Step {current} of {total}',
      back: 'Back',
      next: 'Next',
      step1Title: 'What type of website do you need?',
      step1Options: [
        { id: 'shop', label: 'E-commerce / Boutique Store' },
        { id: 'landing', label: 'Brand Landing Page' },
        { id: 'portfolio', label: 'Personal Site / Portfolio' },
        { id: 'redesign', label: 'Redesign of Existing Site' },
      ],
      step2Title: 'Primary project goal',
      step2Options: [
        { id: 'sales', label: 'Sales & Inquiries' },
        { id: 'brand', label: 'Brand Presence & Trust' },
        { id: 'launch', label: 'Fast Product Launch' },
        { id: 'custom', label: 'Custom Goal' },
      ],
      step2StyleLabel: 'Preferred visual direction',
      step2Styles: [
        { id: 'boutique', label: 'Warm Boutique / Editorial' },
        { id: 'minimal', label: 'Light Minimalism' },
        { id: 'dark', label: 'High-Contrast Dark' },
      ],
      step3Title: 'Timeline & materials',
      step3TimelineLabel: 'Target timeline',
      step3Timelines: [
        { id: 'fast', label: 'Up to 10 days' },
        { id: 'standard', label: '2–3 weeks' },
        { id: 'flexible', label: 'Flexible schedule' },
      ],
      step3AssetsLabel: 'What materials are ready?',
      step3Assets: [
        { id: 'all', label: 'Photos, copy, and clear scope ready' },
        { id: 'partial', label: 'Some assets ready, need guidance' },
        { id: 'scratch', label: 'Just an idea — starting from scratch' },
      ],
      step4Title: 'Your contact details',
      nameLabel: 'Your name',
      namePlaceholder: 'e.g. Alex',
      contactLabel: 'Telegram, phone, or email',
      contactPlaceholder: '@username or +1 555 000-0000',
      refLabel: 'Reference links (optional)',
      refPlaceholder: 'https://...',
      notesLabel: 'Project notes',
      notesPlaceholder: 'Briefly describe your product, goals, or ideas...',
      consentBefore: 'I agree to the ',
      consentPrivacyLink: 'Privacy Policy (152-FZ)',
      consentAnd: ' and ',
      consentTermsLink: 'Terms of Use',
      submitTelegram: 'Send via Telegram',
      copyBrief: 'Copy Brief',
      briefCopied: 'Copied ✓',
      directTitle: 'Direct Telegram',
      telegramLabel: '@Vatcik_Ilyu',
      validationStep1: 'Please select a website format to continue.',
      validationStep2: 'Please choose your primary goal.',
      validationName: 'Please enter your name (at least 2 characters).',
      validationContact: 'Please enter a valid Telegram (@username), phone, or email.',
      validationConsent: 'Please accept the Privacy Policy before submitting.',
      guardTooFast: 'Please wait a couple of seconds before submitting.',
      guardRateLimited: 'Please wait briefly before sending another brief.',
      guardSuccess: 'Your brief is formatted and ready in Telegram.',
      summaryLabels: {
        format: 'Format',
        goal: 'Goal',
        style: 'Style',
        timeline: 'Timeline',
        assets: 'Assets',
        name: 'Name',
        contact: 'Contact',
        reference: 'References',
        notes: 'Notes',
      },
    },
    legal: {
      privacyTitle: 'Privacy Policy (152-FZ)',
      termsTitle: 'Terms of Use',
      privacyLink: 'Privacy Policy (152-FZ)',
      termsLink: 'Terms of Use',
      close: 'Close',
      privacyBody: [
        '1. General. This Privacy Policy describes how user-submitted inquiry details are handled on Vatcik_Ilyu.',
        '2. Data Handling. No personal data is stored in a server database. Brief fields (name, Telegram/phone/email, project notes) are processed locally in your browser solely to compose your Telegram message.',
        '3. Purpose. Direct communication, project estimation, and web development consultation.',
        '4. Security. The site enforces strict CSP, X-Frame-Options, Referrer-Policy headers, input sanitization, and anti-bot submission guards.',
        '5. Contact. You may request deletion of any correspondence at any time by messaging @Vatcik_Ilyu on Telegram.',
      ],
      termsBody: [
        '1. Scope. This website serves as the personal portfolio of Ilya Vatsik (@Vatcik_Ilyu).',
        '2. Non-binding Info. Project examples and timelines are informational and do not constitute a binding public offer; final terms are agreed individually.',
        '3. Intellectual Property. All layout, copy, and source code belong to their respective authors. Volodium Parfum is showcased with the brand owner’s permission.',
        '4. Contact. For inquiries and collaboration, reach out via Telegram: @Vatcik_Ilyu.',
      ],
    },
    footer: {
      rights: '© 2026 Ilya Vatsik · @Vatcik_Ilyu',
      builtBy: 'Bespoke Web Engineering',
      backToTop: 'Back to top',
    },
  },
};
