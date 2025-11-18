'use client';

import { useTranslation } from 'react-i18next';
import { members } from '@/data/members';

export default function About() {
  const { t } = useTranslation(['about', 'common']);
  const nationalMembers = members.filter(m => m.level === 'national');

  return (
    <main className="w-full">
      <section className="hero">
        <div className="container max-w-4xl">
          <h1 className="text-white mb-6 text-5xl md:text-6xl font-black tracking-tight">{t('hero')}</h1>
          <p className="text-xl md:text-2xl text-white font-normal leading-relaxed opacity-95">{t('title')}</p>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-white">
        <div className="container max-w-3xl">
          <div className="mb-24">
            <h2 className="text-4xl md:text-5xl font-black mb-10 text-gray-900 tracking-tight">{t('vision.title')}</h2>
            <p className="text-xl text-gray-700 leading-relaxed font-normal">{t('vision.content')}</p>
          </div>

          <div className="mb-24">
            <h2 className="text-4xl md:text-5xl font-black mb-10 text-gray-900 tracking-tight">{t('mission.title')}</h2>
            <p className="text-xl text-gray-700 leading-relaxed font-normal">{t('mission.content')}</p>
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-black mb-14 text-gray-900 tracking-tight">{t('coreValues.title')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {(t('coreValues.values', { returnObjects: true }) as any[]).map((value: any, index: number) => (
                <div key={index} className="card border-l-4 border-red-600 hover:border-red-700 fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <h3 className="text-2xl font-black text-gray-900 mb-4">{value.name}</h3>
                  <p className="text-gray-700 text-lg leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-gray-50">
        <div className="container">
          <div className="text-center mb-20">
            <h2 className="section-title gradient-text mb-6">
              {t('leadership.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">{t('leadership.subtitle')}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {nationalMembers.map((member, index) => (
              <div key={member.id} className="card fade-in-up overflow-hidden hover:shadow-xl" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="h-56 bg-gradient-to-br from-red-500 to-blue-600 rounded-lg mb-8"></div>
                <h3 className="text-2xl font-black text-gray-900 mb-3">{member.name}</h3>
                <p className="text-red-600 font-black text-sm mb-6 uppercase tracking-widest">{member.role}</p>
                <p className="text-gray-700 leading-relaxed mb-8 text-base">{member.bio}</p>
                {member.email && (
                  <a href={`mailto:${member.email}`} className="text-red-600 hover:text-red-700 text-base font-700 transition inline-block">
                    {member.email}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
