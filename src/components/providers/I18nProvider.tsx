'use client';

import { ReactNode, useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/config/i18n';

interface I18nProviderProps {
  children: ReactNode;
  lng?: string;
}

export default function I18nProviderComponent({
  children,
  lng = 'en',
}: I18nProviderProps) {
  useEffect(() => {
    if (i18n.language !== lng) {
      i18n.changeLanguage(lng);
    }
  }, [lng]);

  return (
    <I18nextProvider i18n={i18n}>
      {children}
    </I18nextProvider>
  );
}
