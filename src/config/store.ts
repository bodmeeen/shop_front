export const storeConfig = {
  name: 'ПлюшЛенд',
  tagline: 'Інтернет-магазин якісних іграшок та подарунків для дітей і дорослих',
  description:
    'М’які іграшки, інтерактивні звірята, конструктори та пазли з швидкою доставкою Новою Поштою та Укрпоштою по всій Україні.',
  phoneDisplay: '+38 (099) 000-00-00',
  phoneHref: '+380990000000',
  email: 'info@plushland.ua',
  telegramHandle: '@plushland_shop',
  telegramUrl: 'https://t.me/plushland_shop',
  instagramHandle: '@plushland.ua',
  instagramUrl: 'https://instagram.com/plushland.ua',
  city: 'м. Чернівці, Україна',
  workingHours: 'Пн–Сб: 09:00 – 19:00, Нд: 10:00 – 17:00',
  // Реквізити для публічної оферти (замініть на реальні дані ФОП перед запуском)
  legalName: 'ФОП «Прізвище Ім’я По батькові»',
  edrpou: '0000000000',
  legalAddress: 'Україна, м. Чернівці',
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://example.com',
} as const
