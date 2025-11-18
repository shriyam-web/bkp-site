'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { members } from '@/data/members';

type Level = 'national' | 'state' | 'district';

export default function Members() {
  const { t } = useTranslation(['members']);
  const [selectedLevel, setSelectedLevel] = useState<Level>('national');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState('all');

  const states = ['all', ...new Set(members.filter(m => m.state).map(m => m.state))];
  const filtered = members.filter(
    (m) =>
      m.level === selectedLevel &&
      (selectedState === 'all' || m.state === selectedState) &&
      (m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.role.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <main className="w-full">
      <section className="hero bg-gradient-to-r from-blue-600 to-red-600">
        <h1 className="text-5xl font-bold">{t('title')}</h1>
        <p className="text-xl mt-4">{t('description')}</p>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-10 flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => setSelectedLevel('national')}
              className={`px-6 py-2 rounded-full font-medium transition ${
                selectedLevel === 'national'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-200 hover:bg-gray-300'
              }`}
            >
              {t('national')}
            </button>
            <button
              onClick={() => setSelectedLevel('state')}
              className={`px-6 py-2 rounded-full font-medium transition ${
                selectedLevel === 'state'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-200 hover:bg-gray-300'
              }`}
            >
              {t('state')}
            </button>
            <button
              onClick={() => setSelectedLevel('district')}
              className={`px-6 py-2 rounded-full font-medium transition ${
                selectedLevel === 'district'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-200 hover:bg-gray-300'
              }`}
            >
              {t('district')}
            </button>
          </div>

          <div className="mb-10 grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder={t('search')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            />
            {selectedLevel !== 'national' && (
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg"
              >
                {states.map((state) => (
                  <option key={state} value={state}>
                    {state === 'all' ? t('allRegions') : state}
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((member) => (
              <div key={member.id} className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <div className="h-40 bg-gradient-to-r from-red-600 to-blue-600"></div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                  <p className="text-red-600 font-semibold mb-2">{member.role}</p>
                  {member.state && <p className="text-sm text-gray-600 mb-1">{member.state}</p>}
                  {member.district && <p className="text-sm text-gray-600 mb-3">{member.district}</p>}
                  <p className="text-sm text-gray-500">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
