import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import commonEn from '../../public/locales/en/common.json';
import commonHi from '../../public/locales/hi/common.json';
import homeEn from '../../public/locales/en/home.json';
import homeHi from '../../public/locales/hi/home.json';
import aboutEn from '../../public/locales/en/about.json';
import aboutHi from '../../public/locales/hi/about.json';
import journeyEn from '../../public/locales/en/journey.json';
import journeyHi from '../../public/locales/hi/journey.json';
import newsEn from '../../public/locales/en/news.json';
import newsHi from '../../public/locales/hi/news.json';
import galleryEn from '../../public/locales/en/gallery.json';
import galleryHi from '../../public/locales/hi/gallery.json';
import membersEn from '../../public/locales/en/members.json';
import membersHi from '../../public/locales/hi/members.json';
import membershipEn from '../../public/locales/en/membership.json';
import membershipHi from '../../public/locales/hi/membership.json';
import donateEn from '../../public/locales/en/donate.json';
import donateHi from '../../public/locales/hi/donate.json';
import contactEn from '../../public/locales/en/contact.json';
import contactHi from '../../public/locales/hi/contact.json';
import adminEn from '../../public/locales/en/admin.json';
import adminHi from '../../public/locales/hi/admin.json';

const resources = {
  en: {
    common: commonEn,
    home: homeEn,
    about: aboutEn,
    journey: journeyEn,
    news: newsEn,
    gallery: galleryEn,
    members: membersEn,
    membership: membershipEn,
    donate: donateEn,
    contact: contactEn,
    admin: adminEn,
  },
  hi: {
    common: commonHi,
    home: homeHi,
    about: aboutHi,
    journey: journeyHi,
    news: newsHi,
    gallery: galleryHi,
    members: membersHi,
    membership: membershipHi,
    donate: donateHi,
    contact: contactHi,
    admin: adminHi,
  },
};

if (!i18n.isInitialized) {
  i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources,
      fallbackLng: 'en',
      defaultNS: 'common',
      ns: ['common', 'home', 'about', 'journey', 'news', 'gallery', 'members', 'membership', 'donate', 'contact', 'admin'],
      interpolation: {
        escapeValue: false,
      },
      detection: {
        order: ['localStorage', 'navigator'],
        caches: ['localStorage'],
      },
    });
}

export default i18n;
