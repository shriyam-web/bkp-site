const path = require('path');

module.exports = {
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'hi'],
  },
  ns: ['common', 'home', 'about', 'journey', 'news', 'gallery', 'members', 'membership', 'donate', 'contact', 'admin'],
  defaultNS: 'common',
  localePath: path.resolve('./public/locales'),
  backend: {
    loadPath: './public/locales/{{lng}}/{{ns}}.json',
  },
};
