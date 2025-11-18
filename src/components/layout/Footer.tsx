'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation(['common']);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="border-t border-gray-800">
        <div className="container py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">BKP</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Bahujan Kranti Party</h3>
                  <p className="text-xs text-red-400 font-medium">Marxwaad-Ambedkarwaad</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">{t('footer.about')}</p>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wide">
                {t('footer.quickLinks')}
              </h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/" className="text-gray-400 hover:text-red-400 transition-colors text-sm">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-gray-400 hover:text-red-400 transition-colors text-sm">
                    {t('nav.about')}
                  </Link>
                </li>
                <li>
                  <Link href="/news" className="text-gray-400 hover:text-red-400 transition-colors text-sm">
                    {t('nav.news')}
                  </Link>
                </li>
                <li>
                  <Link href="/members" className="text-gray-400 hover:text-red-400 transition-colors text-sm">
                    {t('nav.members')}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wide">
                {t('footer.legal')}
              </h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/privacy" className="text-gray-400 hover:text-red-400 transition-colors text-sm">
                    {t('footer.privacy')}
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-gray-400 hover:text-red-400 transition-colors text-sm">
                    {t('footer.terms')}
                  </Link>
                </li>
                <li>
                  <a href="/contact" className="text-gray-400 hover:text-red-400 transition-colors text-sm">
                    {t('footer.contact')}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wide">
                {t('footer.contact')}
              </h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="font-medium">{t('footer.partyRegistration')}</li>
                <li className="text-xs leading-relaxed">{t('footer.address')}</li>
                <li>
                  <a href="mailto:contact@bkparty.in" className="hover:text-red-400 transition-colors">
                    {t('footer.email')}
                  </a>
                </li>
                <li>{t('footer.phone')}</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-center md:text-left text-gray-500 text-xs">
                {t('footer.copyright')}
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="text-gray-400 hover:text-red-400 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 12a4 4 0 100-8 4 4 0 000 8zm0 2c-2.667 0-8 1.335-8 4v2h16v-2c0-2.665-5.333-4-8-4z" /></svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-red-400 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" /></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
