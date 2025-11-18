'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { members } from '@/data/members';

export default function AdminMembers() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [membersList] = useState(members);

  useEffect(() => {
    const auth = localStorage.getItem('adminAuth');
    if (!auth) {
      router.push('/admin/login');
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  if (!isAuthenticated) return null;

  return (
    <main className="flex">
      <AdminSidebar />
      <div className="ml-64 flex-1 p-8 bg-gray-50">
        <h1 className="text-3xl font-bold mb-8">Members Management</h1>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-bold">Name</th>
                <th className="px-6 py-3 text-left text-sm font-bold">Role</th>
                <th className="px-6 py-3 text-left text-sm font-bold">Level</th>
                <th className="px-6 py-3 text-left text-sm font-bold">Region</th>
                <th className="px-6 py-3 text-left text-sm font-bold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {membersList.map((member) => (
                <tr key={member.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-3">{member.name}</td>
                  <td className="px-6 py-3">{member.role}</td>
                  <td className="px-6 py-3 capitalize">{member.level}</td>
                  <td className="px-6 py-3">{member.state || member.district || '-'}</td>
                  <td className="px-6 py-3">
                    <button className="text-blue-600 hover:text-blue-800 mr-3">Edit</button>
                    <button className="text-red-600 hover:text-red-800">Delete</button>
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
