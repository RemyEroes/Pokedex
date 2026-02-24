import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import translation_en from './translations/translate-en.json';
import translation_fr from './translations/translate-fr.json';
import translation_ja from './translations/translate-ja.json';
import translation_zh from './translations/translate-zh.json';


i18n
  // detect user language
  // learn more: https://github.com/i18next/i18next-browser-languageDetector
  .use(LanguageDetector)
  // pass the i18n instance to react-i18next.
  .use(initReactI18next)
  // init i18next
  // for all options read: https://www.i18next.com/overview/configuration-options
  .init({
    // debug: true,
    // lng: 'en', // Langue par défaut
    fallbackLng: 'en',
    resources: {
      en: {
        translation: translation_en
      },
      fr: {
        translation: translation_fr
      },
      ja: {
        translation: translation_ja
      },
      zh: {
        translation: translation_zh
      }
    },
  });

export default i18n;
