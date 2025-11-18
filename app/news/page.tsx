'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { newsArticles } from '@/data/news';

export default function News() {
  const { t, i18n } = useTranslation(['news', 'common']);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['Campaign', 'Expansion', 'Awareness'];
  const filtered = newsArticles.filter(
    (news) =>
      (selectedCategory === 'all' || news.category === selectedCategory) &&
      (news.title.en.toLowerCase().includes(searchTerm.toLowerCase()) ||
        news.title.hi.toLowerCase().includes(searchTerm.toLowerCase()))
  );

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
          <div className="mb-12 flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder={t('search')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-base text-gray-900 placeholder-gray-500 transition focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
            />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg text-base text-gray-900 transition focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 bg-white"
            >
              <option value="all">{t('allCategories')}</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.length > 0 ? (
              filtered.map((news, index) => (
                <Link key={news.id} href={`/news/${news.id}`} className="group block">
                  <div className="bg-white rounded-xl p-6 border border-gray-100 hover:border-red-200 hover:shadow-md transition-all duration-300">
                    <div className="h-48 bg-gradient-to-br from-red-500 to-red-600 rounded-lg mb-6 relative overflow-hidden">
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                    </div>
                    <div className="text-xs font-semibold uppercase tracking-wide text-red-600 mb-3">{news.category}</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-red-600 transition-colors line-clamp-2">
                      {i18n.language === 'hi' ? news.title.hi : news.title.en}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-3 mb-4 leading-relaxed">
                      {i18n.language === 'hi' ? news.description.hi : news.description.en}
                    </p>
                    <div className="text-sm text-gray-500">
                      {news.createdAt.toLocaleDateString()}
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="col-span-full text-center py-16">
                <p className="text-gray-600 text-lg">{t('noNews')}</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
