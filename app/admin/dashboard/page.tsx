'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { newsArticles } from '@/data/news';
import { members } from '@/data/members';
import { donations } from '@/data/donations';
import { memberships } from '@/data/memberships';

export default function AdminDashboard() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem('adminAuth');
    if (!auth) {
      router.push('/admin/login');
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  if (!isAuthenticated) return null;

  const stats = [
    { label: 'Total News', value: newsArticles.length, icon: '📰' },
    { label: 'Total Members', value: members.length, icon: '👥' },
    { label: 'Total Donations', value: `₹${donations.reduce((sum, d) => sum + d.amount, 0)}`, icon: '💝' },
    { label: 'Pending Memberships', value: memberships.filter(m => m.status === 'pending').length, icon: '⏳' },
  ];

  return (
    <main className="flex">
      <AdminSidebar />
      <div className="ml-64 flex-1 p-8 bg-gray-50">
        <h1 className="text-4xl font-bold mb-8">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-red-600">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Recent News</h2>
            <div className="space-y-3">
              {newsArticles.slice(0, 3).map((news) => (
                <div key={news.id} className="pb-3 border-b">
                  <p className="font-medium">{news.title.en}</p>
                  <p className="text-sm text-gray-500">{news.createdAt.toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Recent Donations</h2>
            <div className="space-y-3">
              {donations.slice(0, 3).map((donation) => (
                <div key={donation.id} className="pb-3 border-b">
                  <p className="font-medium">₹{donation.amount} - {donation.donorName}</p>
                  <p className="text-sm text-gray-500">{donation.date.toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
