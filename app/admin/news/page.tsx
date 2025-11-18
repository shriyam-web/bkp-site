'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { newsArticles } from '@/data/news';
import { useTranslation } from 'react-i18next';

export default function AdminNews() {
  const router = useRouter();
  const { t } = useTranslation(['admin']);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [news, setNews] = useState(newsArticles);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem('adminAuth');
    if (!auth) {
      router.push('/admin/login');
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  if (!isAuthenticated) return null;

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this news?')) {
      setNews(news.filter(n => n.id !== id));
    }
  };

  return (
    <main className="flex">
      <AdminSidebar />
      <div className="ml-64 flex-1 p-8 bg-gray-50">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">{t('news')}</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary"
          >
            {t('add')}
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h2 className="text-2xl font-bold mb-4">Add New News</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-2">Title (English)</label>
                <input type="text" className="w-full px-4 py-2 border rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Content</label>
                <textarea className="w-full px-4 py-2 border rounded-lg" rows={5}></textarea>
              </div>
              <button type="button" className="btn-primary">
                {t('save')}
              </button>
            </form>
          </div>
        )}

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-bold">Title</th>
                <th className="px-6 py-3 text-left text-sm font-bold">Category</th>
                <th className="px-6 py-3 text-left text-sm font-bold">Date</th>
                <th className="px-6 py-3 text-left text-sm font-bold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {news.map((item) => (
                <tr key={item.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-3">{item.title.en}</td>
                  <td className="px-6 py-3">{item.category}</td>
                  <td className="px-6 py-3">{item.createdAt.toLocaleDateString()}</td>
                  <td className="px-6 py-3">
                    <button className="text-blue-600 hover:text-blue-800 mr-3">{t('edit')}</button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      {t('delete')}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
