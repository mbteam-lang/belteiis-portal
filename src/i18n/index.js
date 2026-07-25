// src/i18n/index.js

import i18n from 'i18next';
import { initReactI18next }from 'react-i18next';
import HttpApi from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';
const savedLanguage = localStorage.getItem('language') || 'en';

i18n.use(HttpApi)
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        fallbackLng: 'en',
        backend: {
            loadPath: '/locales/{{lng}}/{{ns}}.json',
        },
        lng: savedLanguage,
        supportedLngs: ['en','kh'],
        debug: false,
        returnObjects: true,
        interpolation: {
            escapeValue: false,
        },
        detection: {
            // Priority
            order: [
                'localStorage',
                'cookie',
                'navigator',
                'htmlTag',
            ],
            lookupHash: 'lng',
            // Save language
            caches: ['localStorage'],
            lookupLocalStorage: 'language',
        },
    });

// Debug (optional)
// i18n.on('languageChanged', (lng) => {
//   console.log('======================');
//   console.log('Language Changed:', lng);
//   console.trace();
// });

export default i18n;