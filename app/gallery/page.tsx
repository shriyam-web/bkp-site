'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { galleryItems } from '@/data/gallery';

export default function Gallery() {
  const { t, i18n } = useTranslation(['gallery']);
  const [selectedFilter, setSelectedFilter] = useState('all');

  const events = ['All Events', ...new Set(galleryItems.map(g => g.event))];
  const filtered = selectedFilter === 'all' ? galleryItems : galleryItems.filter(g => g.event === selectedFilter);

  return (
    <main className="w-full">
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-black py-20 md:py-28">
        <div className="container max-w-4xl mx-auto px-4 lg:px-6">
          <h1 className="text-white mb-4 text-4xl md:text-5xl font-bold tracking-tight">{t('title')}</h1>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed">{t('description')}</p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="container max-w-7xl mx-auto px-4 lg:px-6">
          <div className="mb-12 flex flex-wrap gap-3 justify-center">
            {events.map((event) => (
              <button
                key={event}
                onClick={() => setSelectedFilter(event === 'All Events' ? 'all' : event)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  (event === 'All Events' && selectedFilter === 'all') || selectedFilter === event
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {event}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <div key={item.id} className="group rounded-xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100 transition-all duration-300">
                <div className="h-48 bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center relative overflow-hidden">
                  <div className="text-white text-center px-4">
                    <p className="font-semibold mb-2 text-lg">{i18n.language === 'hi' ? item.title.hi : item.title.en}</p>
                    <p className="text-sm opacity-90">{item.event}</p>
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                </div>
                <div className="p-4 bg-white">
                  <p className="text-sm text-gray-600 font-medium">{item.state}</p>
                  <p className="text-xs text-gray-500 mt-1">{item.date.toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
