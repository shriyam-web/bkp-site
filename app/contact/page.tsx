'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function Contact() {
  const { t } = useTranslation(['contact']);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <main className="w-full">
      <section className="hero">
        <div className="container max-w-4xl">
          <h1 className="text-white mb-6 text-5xl md:text-6xl font-black tracking-tight">{t('title')}</h1>
          <p className="text-xl md:text-2xl text-white font-normal leading-relaxed opacity-95">{t('subtitle')}</p>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="card fade-in-up">
              <h2 className="text-4xl md:text-5xl font-black mb-12 text-gray-900">{t('title')}</h2>

              {submitted && (
                <div className="mb-10 p-6 bg-green-50 border border-green-300 text-green-700 rounded-lg font-700 text-base">
                  ✓ {t('form.success')}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <label className="block text-base font-700 text-gray-900 mb-3">{t('form.name')}</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-6 py-4 border border-gray-300 rounded-lg text-base text-gray-900 font-600 transition focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200"
                    required
                  />
                </div>

                <div>
                  <label className="block text-base font-700 text-gray-900 mb-3">{t('form.email')}</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-6 py-4 border border-gray-300 rounded-lg text-base text-gray-900 font-600 transition focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200"
                    required
                  />
                </div>

                <div>
                  <label className="block text-base font-700 text-gray-900 mb-3">{t('form.phone')}</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-6 py-4 border border-gray-300 rounded-lg text-base text-gray-900 font-600 transition focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200"
                  />
                </div>

                <div>
                  <label className="block text-base font-700 text-gray-900 mb-3">{t('form.subject')}</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-6 py-4 border border-gray-300 rounded-lg text-base text-gray-900 font-600 transition focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200"
                    required
                  />
                </div>

                <div>
                  <label className="block text-base font-700 text-gray-900 mb-3">{t('form.message')}</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-6 py-4 border border-gray-300 rounded-lg text-base text-gray-900 font-600 transition focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200"
                    rows={6}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="w-full btn-primary py-4 text-lg font-700">
                  {t('form.submit')}
                </button>
              </form>
            </div>

            <div className="space-y-8 fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="card">
                <h3 className="text-3xl font-black mb-8 text-gray-900">{t('info.title')}</h3>
                <div className="space-y-6 text-gray-700 text-base font-600 leading-relaxed">
                  <p>{t('info.email')}</p>
                  <p>{t('info.phone')}</p>
                  <p>{t('info.address')}</p>
                  <p>{t('info.hours')}</p>
                </div>
              </div>

              <div className="card border-l-4 border-red-600 bg-gradient-to-br from-red-50 to-transparent hover:shadow-lg">
                <h3 className="text-2xl font-black mb-6 text-red-600">{t('volunteer.title')}</h3>
                <p className="text-gray-700 text-base mb-8 leading-relaxed font-600">{t('volunteer.description')}</p>
                <button className="btn-primary w-full py-3 text-base font-700">{t('volunteer.button')}</button>
              </div>

              <div className="card border-l-4 border-blue-600 bg-gradient-to-br from-blue-50 to-transparent hover:shadow-lg">
                <h3 className="text-2xl font-black mb-6 text-blue-600">{t('follow.title')}</h3>
                <p className="text-gray-700 text-base mb-8 leading-relaxed font-600">{t('follow.description')}</p>
                <div className="flex gap-4">
                  <a href="#" className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center text-white font-black text-lg hover:shadow-lg transition duration-300 hover:scale-110">
                    f
                  </a>
                  <a href="#" className="w-14 h-14 bg-gradient-to-br from-sky-500 to-sky-600 rounded-lg flex items-center justify-center text-white font-black text-lg hover:shadow-lg transition duration-300 hover:scale-110">
                    𝕏
                  </a>
                  <a href="#" className="w-14 h-14 bg-gradient-to-br from-pink-600 to-red-600 rounded-lg flex items-center justify-center text-white font-black text-lg hover:shadow-lg transition duration-300 hover:scale-110">
                    📷
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
