import type { Lang } from './i18n';

export interface ShowcaseModule {
  id: string;
  tag: Record<Lang, string>;
  title: Record<Lang, string>;
  desc: Record<Lang, string>;
  badge: string;
}

export interface ProjectCase {
  id: string;
  client: Record<Lang, string>;
  title: string;
  subtitle: Record<Lang, string>;
  liveUrl: string;
  overview: Record<Lang, string>;
  architecture: Record<Lang, string>;
  securityNotes: Record<Lang, string>;
  stack: string[];
  deliverables: Record<Lang, string[]>;
  modules: ShowcaseModule[];
}

export const VOLODIUM_CASE: ProjectCase = {
  id: 'volodium-parfum',
  client: {
    ru: 'Запущенный бутик · Владимир Вацик',
    en: 'Live Flagship · Vladimir Vatsik',
  },
  title: 'VOLODIUM PARFUM',
  subtitle: {
    ru: 'Интернет-магазин нишевой парфюмерии: каталог ароматов, подбор по анкете, корзина со СДЭК и оформление заказа через Telegram с OTP-защитой.',
    en: 'Niche perfumery e-commerce store: fragrance catalog, scent quiz, CDEK shipping cart, and OTP-verified Telegram checkout.',
  },
  liveUrl: 'https://volodiumparfum.ru',
  overview: {
    ru: 'Задача — уйти от типовых шаблонов и собрать цифровой парфюмерный бутик в палитре слоновой кости и бордо (#812020), с мгновенным поиском, аккордеоном категорий и удобной покупкой с телефона.',
    en: 'Built to replace generic store templates with a dedicated luxury boutique in ivory and deep burgundy (#812020), instant search, category stage, and mobile-first checkout.',
  },
  architecture: {
    ru: '7+ страниц: главная с аккордеоном категорий, каталог с фильтрацией по брендам и нотам, быстрый поиск, избранное, выезжающая корзина с промокодом СТАРТ и бесплатной доставкой СДЭК от 5 000 ₽, анкета подбора и центр печати визиток 90×50 мм.',
    en: '7+ pages including an interactive category stage, filterable catalog, instant search, wishlist, slide-over cart with promo codes and free CDEK shipping bar, scent quiz, and a 90×50 mm print card & vector QR generator.',
  },
  securityNotes: {
    ru: 'Подтверждение заказов через Email OTP-код, соблюдение 152-ФЗ (оферта, политика ПДн, правила возврата), безопасные внешние ссылки и строгий контроль referrer.',
    en: 'Email OTP verification on checkout, full legal compliance modals, safe external messenger routing, and strict referrer policy.',
  },
  stack: ['HTML5 / CSS3', 'Vanilla JS', 'Inter Tight & Cinzel', 'Telegram / WA / VK', 'SVG Print System'],
  deliverables: {
    ru: [
      'Каталог отливантов от 3 мл и полноценных флаконов',
      'Интерактивный 5-панельный аккордеон парфюмерии',
      'Корзина-дровер с промокодом СТАРТ и трекером СДЭК',
      'Чекаут с OTP-подтверждением и выбором мессенджера',
      'Генератор печатных визиток 90×50 мм и векторных QR-кодов',
      'Нижний мобильный док для быстрого заказа с телефона',
    ],
    en: [
      'Filterable decants (from 3 ml) and full bottles catalog',
      'Interactive 5-panel split fragrance category stage',
      'Slide-over cart with promo codes & CDEK progress bar',
      'Messenger checkout with Email OTP verification',
      'Print-ready 90×50 mm business cards & vector QR codes',
      'Thumb-friendly mobile floating bottom navigation dock',
    ],
  },
  modules: [
    {
      id: 'catalog',
      tag: { ru: 'Витрина', en: 'Catalog' },
      title: { ru: 'Каталог и быстрый поиск', en: 'Catalog & Instant Search' },
      desc: {
        ru: 'Фильтрация по категориям, мгновенный поиск по брендам и нотам, избранное и выбор объёма от 3 мл.',
        en: 'Category filtering, instant brand & note search, wishlist, and volume selection from 3 ml.',
      },
      badge: '7+ разделов',
    },
    {
      id: 'cart',
      tag: { ru: 'Конверсия', en: 'Checkout' },
      title: { ru: 'Корзина и трекер СДЭК', en: 'Cart & CDEK Tracker' },
      desc: {
        ru: 'Прогресс-бар бесплатной доставки от 5 000 ₽, промокод СТАРТ, выбор Telegram / WhatsApp / VK и OTP-проверка email.',
        en: 'Free shipping progress bar, promo codes, Telegram/WA/VK routing, and Email OTP verification.',
      },
      badge: 'TG · WA · VK',
    },
    {
      id: 'quiz',
      tag: { ru: 'Вовлечение', en: 'Personalization' },
      title: { ru: 'Парфюмерная анкета и боксы', en: 'Fragrance Quiz & Boxes' },
      desc: {
        ru: 'Интерактивный подбор парфюмерного гардероба, авторские Secret Box и подарочные сертификаты.',
        en: 'Interactive fragrance wardrobe quiz, curated Secret Boxes, and gift certificates.',
      },
      badge: 'Secret Box',
    },
    {
      id: 'branding',
      tag: { ru: 'Айдентика', en: 'Print & QR' },
      title: { ru: 'Визитки 90×50 мм и QR', en: '90×50 mm Cards & QR' },
      desc: {
        ru: 'Встроенный центр печати визиток, векторных QR-кодов и наклеек-пломб с точными вылетами под типографию.',
        en: 'Built-in print center for 90×50 mm business cards, vector QR codes, and packaging seals.',
      },
      badge: 'SVG Vector',
    },
  ],
};
