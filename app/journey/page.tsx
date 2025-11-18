'use client';

import { useTranslation } from 'react-i18next';

export default function Journey() {
  const { t } = useTranslation(['journey', 'common']);

  return (
    <main className="w-full">
      <section className="hero bg-gradient-to-r from-red-600 to-blue-600">
        <h1 className="text-5xl font-bold">{t('title')}</h1>
        <p className="text-xl mt-4">{t('subtitle')}</p>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <p className="text-center text-gray-600 mb-12">{t('description')}</p>

          <div className="space-y-12">
            {(t('timeline', { returnObjects: true }) as any[]).map((item: any, index: number) => (
              <div key={index} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-red-600 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                    {item.year}
                  </div>
                  {index < 3 && <div className="w-1 h-24 bg-red-200 mt-4"></div>}
                </div>
                <div className="pb-6">
                  <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 p-8 bg-gray-50 rounded-lg border-l-4 border-red-600">
            <h3 className="text-2xl font-bold mb-4">{t('manifesto.title')}</h3>
            <p className="text-gray-600 mb-4">{t('manifesto.description')}</p>
            <a href="/manifesto.pdf" className="btn-primary inline-block">
              {t('manifesto.download')}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
