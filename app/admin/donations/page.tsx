'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { donations } from '@/data/donations';

export default function AdminDonations() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [donationsList] = useState(donations);

  useEffect(() => {
    const auth = localStorage.getItem('adminAuth');
    if (!auth) {
      router.push('/admin/login');
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  if (!isAuthenticated) return null;

  const totalDonations = donationsList.reduce((sum, d) => sum + d.amount, 0);
  const completedDonations = donationsList.filter(d => d.status === 'completed').length;

  return (
    <main className="flex">
      <AdminSidebar />
      <div className="ml-64 flex-1 p-8 bg-gray-50">
        <h1 className="text-3xl font-bold mb-8">Donations Management</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm mb-2">Total Donations</p>
            <p className="text-3xl font-bold text-red-600">₹{totalDonations}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm mb-2">Completed</p>
            <p className="text-3xl font-bold text-green-600">{completedDonations}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm mb-2">Average Donation</p>
            <p className="text-3xl font-bold text-blue-600">₹{Math.round(totalDonations / completedDonations)}</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-bold">Donor</th>
                <th className="px-6 py-3 text-left text-sm font-bold">Amount</th>
                <th className="px-6 py-3 text-left text-sm font-bold">Method</th>
                <th className="px-6 py-3 text-left text-sm font-bold">Status</th>
                <th className="px-6 py-3 text-left text-sm font-bold">Date</th>
              </tr>
            </thead>
            <tbody>
              {donationsList.map((donation) => (
                <tr key={donation.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-3">{donation.donorName}</td>
                  <td className="px-6 py-3 font-bold">₹{donation.amount}</td>
                  <td className="px-6 py-3 capitalize">{donation.paymentMethod}</td>
                  <td className="px-6 py-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      donation.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {donation.status}
                    </span>
                  </td>
                  <td className="px-6 py-3">{donation.date.toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
