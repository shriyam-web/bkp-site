'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function Membership() {
  const { t } = useTranslation(['membership']);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    dob: '',
    address: '',
    state: '',
    district: '',
    community: '',
    bio: '',
    acceptTerms: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.acceptTerms) {
      setSubmitted(true);
      console.log('Membership form submitted:', formData);
      setTimeout(() => setSubmitted(false), 5000);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        dob: '',
        address: '',
        state: '',
        district: '',
        community: '',
        bio: '',
        acceptTerms: false,
      });
    }
  };

  return (
    <main className="w-full">
      <section className="hero bg-gradient-to-r from-red-600 to-blue-600">
        <h1 className="text-5xl font-bold">{t('title')}</h1>
        <p className="text-xl mt-4">{t('subtitle')}</p>
      </section>

      <div className="py-2 bg-yellow-50 text-yellow-800 text-center">{t('banner')}</div>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="mb-10 p-6 bg-blue-50 rounded-lg border-l-4 border-blue-600">
            <h2 className="text-2xl font-bold mb-4">{t('benefits.title')}</h2>
            <ul className="space-y-2">
              {(t('benefits.items', { returnObjects: true }) as any[]).map((item: string, index: number) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {submitted && (
            <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-800 rounded">
              {t('form.success')}
            </div>
          )}

          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-bold mb-2">{t('form.fullName')}</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">{t('form.email')}</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-bold mb-2">{t('form.phone')}</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">{t('form.dob')}</label>
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-bold mb-2">{t('form.address')}</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-bold mb-2">{t('form.state')}</label>
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                >
                  <option value="">Select State</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="Delhi">Delhi</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">{t('form.district')}</label>
                <input
                  type="text"
                  name="district"
                  value={formData.district}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-bold mb-2">{t('form.community')}</label>
                <input
                  type="text"
                  name="community"
                  value={formData.community}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  placeholder="Optional"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-bold mb-2">{t('form.bio')}</label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                rows={4}
                placeholder="Optional"
              ></textarea>
            </div>

            <div className="mb-6">
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  name="acceptTerms"
                  checked={formData.acceptTerms}
                  onChange={handleChange}
                  className="w-5 h-5"
                />
                <span className="text-sm">{t('form.acceptTerms')}</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full btn-primary"
              disabled={!formData.acceptTerms}
            >
              {t('form.submit')}
            </button>
          </form>

          <div className="mt-12 p-6 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 italic text-center">{t('terms')}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
