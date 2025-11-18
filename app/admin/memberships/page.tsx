'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { memberships } from '@/data/memberships';

export default function AdminMemberships() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [membershipsList, setMembershipsList] = useState(memberships);

  useEffect(() => {
    const auth = localStorage.getItem('adminAuth');
    if (!auth) {
      router.push('/admin/login');
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  if (!isAuthenticated) return null;

  const handleApprove = (id: string) => {
    setMembershipsList(membershipsList.map(m => 
      m.id === id ? { ...m, status: 'approved', approvedDate: new Date() } : m
    ));
  };

  const handleReject = (id: string) => {
    setMembershipsList(membershipsList.map(m => 
      m.id === id ? { ...m, status: 'rejected' } : m
    ));
  };

  const pending = membershipsList.filter(m => m.status === 'pending');
  const approved = membershipsList.filter(m => m.status === 'approved');

  return (
    <main className="flex">
      <AdminSidebar />
      <div className="ml-64 flex-1 p-8 bg-gray-50">
        <h1 className="text-3xl font-bold mb-8">Memberships Management</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm mb-2">Total Applications</p>
            <p className="text-3xl font-bold">{membershipsList.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm mb-2">Approved</p>
            <p className="text-3xl font-bold text-green-600">{approved.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm mb-2">Pending</p>
            <p className="text-3xl font-bold text-yellow-600">{pending.length}</p>
          </div>
        </div>

        {pending.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4">Pending Applications</h2>
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-100 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-bold">Name</th>
                    <th className="px-6 py-3 text-left text-sm font-bold">State</th>
                    <th className="px-6 py-3 text-left text-sm font-bold">Date</th>
                    <th className="px-6 py-3 text-left text-sm font-bold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pending.map((membership) => (
                    <tr key={membership.id} className="border-b hover:bg-gray-50">
                      <td className="px-6 py-3">{membership.name}</td>
                      <td className="px-6 py-3">{membership.state}</td>
                      <td className="px-6 py-3">{membership.joinDate.toLocaleDateString()}</td>
                      <td className="px-6 py-3">
                        <button
                          onClick={() => handleApprove(membership.id)}
                          className="text-green-600 hover:text-green-800 mr-3 font-medium"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleReject(membership.id)}
                          className="text-red-600 hover:text-red-800 font-medium"
                        >
                          Reject
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div>
          <h2 className="text-xl font-bold mb-4">All Members</h2>
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-bold">Name</th>
                  <th className="px-6 py-3 text-left text-sm font-bold">Email</th>
                  <th className="px-6 py-3 text-left text-sm font-bold">State</th>
                  <th className="px-6 py-3 text-left text-sm font-bold">Status</th>
                </tr>
              </thead>
              <tbody>
                {membershipsList.map((membership) => (
                  <tr key={membership.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-3">{membership.name}</td>
                    <td className="px-6 py-3">{membership.email}</td>
                    <td className="px-6 py-3">{membership.state}</td>
                    <td className="px-6 py-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        membership.status === 'approved' ? 'bg-green-100 text-green-800' :
                        membership.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {membership.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
