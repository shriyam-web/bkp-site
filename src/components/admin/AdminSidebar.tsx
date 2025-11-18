'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useTranslation } from 'react-i18next';

export default function AdminSidebar() {
  const { t } = useTranslation(['admin']);
  const router = useRouter();
  const pathname = usePathname();

  const menuItems = [
    { href: '/admin/dashboard', label: t('dashboard'), icon: '📊' },
    { href: '/admin/news', label: t('news'), icon: '📰' },
    { href: '/admin/members', label: t('members'), icon: '👥' },
    { href: '/admin/gallery', label: t('gallery'), icon: '🖼️' },
    { href: '/admin/memberships', label: t('memberships'), icon: '✅' },
    { href: '/admin/donations', label: t('donations'), icon: '💝' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    localStorage.removeItem('adminUser');
    router.push('/admin/login');
  };

  return (
    <aside className="w-64 bg-gray-900 text-white h-screen fixed left-0 top-0 overflow-y-auto">
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-red-600 to-blue-600 rounded-lg flex items-center justify-center">
            <span className="font-bold">BKP</span>
          </div>
          <div>
            <h2 className="font-bold">{t('title')}</h2>
            <p className="text-xs text-gray-400">Admin Panel</p>
          </div>
        </div>
      </div>

      <nav className="p-4">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition ${
              pathname === item.href
                ? 'bg-red-600 text-white'
                : 'text-gray-300 hover:bg-gray-800'
            }`}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800">
        <button
          onClick={handleLogout}
          className="w-full py-2 px-4 bg-red-600 hover:bg-red-700 rounded-lg font-medium transition"
        >
          {t('logout')}
        </button>
      </div>
    </aside>
  );
}
