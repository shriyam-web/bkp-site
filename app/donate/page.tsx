'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function Donate() {
  const { t } = useTranslation(['donate']);
  const [donationType, setDonationType] = useState('one-time');
  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  const [customAmount, setCustomAmount] = useState('');

  const amounts = [100, 500, 1000, 2000, 5000];

  return (
    <main className="w-full">
      <section className="hero">
        <div className="container max-w-4xl">
          <h1 className="text-white mb-4">{t('title')}</h1>
          <p className="text-xl md:text-2xl text-white font-light">{t('subtitle')}</p>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="container max-w-3xl">
          <p className="text-center text-gray-600 mb-16 text-lg">{t('description')}</p>

          <div className="card mb-12">
            <div className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-6">{t('modes')}</h3>
              <div className="flex gap-4">
                <button
                  onClick={() => setDonationType('one-time')}
                  className={`flex-1 py-3 px-4 rounded-lg font-600 text-sm uppercase tracking-wide transition ${
                    donationType === 'one-time'
                      ? 'bg-red-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {t('oneTime')}
                </button>
                <button
                  onClick={() => setDonationType('recurring')}
                  className={`flex-1 py-3 px-4 rounded-lg font-600 text-sm uppercase tracking-wide transition ${
                    donationType === 'recurring'
                      ? 'bg-red-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {t('recurring')}
                </button>
              </div>
            </div>

            <div className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-6">{t('selectAmount')}</h3>
              <div className="grid grid-cols-3 gap-4 mb-6">
                {amounts.map((amount) => (
                  <button
                    key={amount}
                    className="py-3 px-4 border-2 border-gray-300 rounded-lg hover:border-red-600 hover:bg-red-50 transition font-600 text-gray-900"
                  >
                    ₹{amount}
                  </button>
                ))}
              </div>
              <input
                type="number"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                placeholder={t('customAmount')}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg text-gray-900 font-500 transition focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
              />
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">{t('paymentMethods.razorpay')}</h3>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg text-gray-900 font-500 transition focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 mb-6"
              >
                <option value="razorpay">{t('paymentMethods.razorpay')}</option>
                <option value="upi">{t('paymentMethods.upi')}</option>
                <option value="bank">{t('paymentMethods.bank')}</option>
                <option value="offline">{t('paymentMethods.offline')}</option>
              </select>

              {paymentMethod === 'razorpay' && (
                <button className="w-full btn-primary py-3">
                  {t('razorpay')}
                </button>
              )}
            </div>

            {paymentMethod === 'upi' && (
              <div className="p-8 bg-gradient-to-br from-blue-50 to-transparent rounded-lg text-center border border-blue-200">
                <h4 className="font-bold text-lg text-gray-900 mb-4">{t('upi.title')}</h4>
                <div className="w-40 h-40 bg-gradient-to-br from-gray-300 to-gray-400 rounded-lg mx-auto mb-6"></div>
                <p className="text-gray-600 font-500">{t('upi.description')}</p>
              </div>
            )}

            {paymentMethod === 'bank' && (
              <div className="p-8 bg-gradient-to-br from-purple-50 to-transparent rounded-lg border border-purple-200">
                <h4 className="font-bold text-lg text-gray-900 mb-6">{t('bank.title')}</h4>
                <div className="space-y-3 text-sm font-500 text-gray-700">
                  <p>{t('bank.accountHolder')}</p>
                  <p>{t('bank.accountNumber')}</p>
                  <p>{t('bank.ifsc')}</p>
                  <p className="mb-4">{t('bank.bankName')}</p>
                  <p className="text-xs text-gray-600 italic">{t('bank.note')}</p>
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card border-l-4 border-blue-600 bg-gradient-to-br from-blue-50 to-transparent">
              <h3 className="font-bold text-lg text-gray-900 mb-6">{t('impact.title')}</h3>
              <ul className="space-y-3 text-sm font-500 text-gray-700">
                {(t('impact.items', { returnObjects: true }) as any[]).map((item: string, index: number) => (
                  <li key={index} className="flex gap-2">
                    <span className="text-blue-600 flex-shrink-0">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card border-l-4 border-green-600 bg-gradient-to-br from-green-50 to-transparent">
              <p className="text-sm mb-4 font-600 text-gray-900">{t('receipt')}</p>
              <p className="text-sm mb-4 font-500 text-gray-700">{t('taxBenefit')}</p>
              <p className="text-sm font-500 text-green-700">{t('privacy')}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
