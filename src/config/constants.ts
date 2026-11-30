export const MAJALES_DATE = new Date('2027-05-07T14:00:00');
//export const MAJALES_DATE = "2026";
//export const MAJALES_TIME = "od 14:00";
export const MAJALES_TIME = "";
export const KING_QUEEN_REGISTRATION_DATE = new Date('2024-04-01');
export const COPYRIGHT_TEXT = `©Studentská unie utb - ${MAJALES_DATE.getFullYear()}`;
//export const COPYRIGHT_TEXT = `©Studentská unie utb - 2025`;
export const MAJALES_YEAR = MAJALES_DATE.getFullYear();
export const MAJALES_TITLE = 'Majáles UTB Zlín';

export const INSTAGRAM_URL = 'https://www.instagram.com/majalesutb';

// !!!!! ZMĚNIT ZAKOMENTOVANÉ ZPÁTKY !!!!!

export const MAJALES_HEADLINE_DATE_LANDING_LEFT_BG = '/assets/img/majales-heading-left.webp';
export const MAJALES_HEADLINE_DATE_LANDING_RIGHT_BG = '/assets/img/majales-heading-right.webp';

export const APP_ROUTES = {
  HOME: '/',
  LINE_UP: '/line-up-a-program',
  GALERIE: '/galerie',
  KING_AND_QUEEN: '/kral-a-kralovna',
  UBC: '/ubc',
  QNA: '/qna',
  PARTNERS: '/partneri',
  MEDIA: '/media',
  CONTACTS: '/kontakty',
};

export const CAN_SHOW_BANDS = false;
export const CAN_SHOW_HARMONOGRAM = false;
export const CAN_SHOW_DOPROGRAM = false;

export const COUNTDOWN_UNITS = {
  DAYS: {
    one: 'den',
    few: 'dny',
    many: 'dní',
  },
  HOURS: {
    one: 'hodina',
    few: 'hodiny',
    many: 'hodin',
  },
  MINUTES: {
    one: 'minuta',
    few: 'minuty',
    many: 'minut',
  },
  SECONDS: {
    one: 'sekunda',
    few: 'sekundy',
    many: 'sekund',
  },
} as const;

export const getCzechPlural = (
  count: number,
  forms: { one: string; few: string; many: string }
): string => {
  if (count === 1) {
    return forms.one;
  }
  if (count >= 2 && count <= 4) {
    return forms.few;
  }
  return forms.many;
};
