import React, { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import StarRating from '../../components/StarRating';
import SortableHeader from '../../components/SortableHeader';
import api from '../../services/api';
import { toast } from 'react-toastify';

const OwnerDashboard = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState({ key: 'createdAt', order: 'desc' });

  const fetchDashboard = () => {
    api.get('/store-owner/dashboard', { params: { sortBy: sort.key, order: sort.order } })
      .then(res => setData(res.data.data))
      .catch(err => {
        if (err.response?.status === 404) {
          setData(null);
        } else {
          toast.error('Failed to load dashboard');
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchDashboard();
  }, [sort]);

  const handleSort = (key: string, order: string) => {
    setSort({ key, order });
  };

  if (loading) return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <div className="flex-1 flex justify-center items-center">
        <p className="text-gray-500">Loading dashboard...</p>
      </div>
    </div>
  );

  if (!data) return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto p-6 text-center mt-20 bg-white rounded-lg shadow-sm border py-16">
        <h2 className="text-2xl font-bold text-gray-800">No Store Linked</h2>
        <p className="text-gray-500 mt-2">There is currently no store linked to your account. Please contact an administrator.</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Store Dashboard</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 lg:col-span-2 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <svg className="w-48 h-48" fill="currentColor" viewBox="0 0 24 24"><path d="M21 3H3C1.895 3 1 3.895 1 5V19C1 20.104 1.895 21 3 21H21C22.104 21 23 20.104 23 19V5C23 3.895 22.104 3 21 3ZM21 19H3V5H21V19ZM16.5 13H15V11H16.5C17.328 11 18 10.328 18 9.5C18 8.672 17.328 8 16.5 8H13V16H15V14H16.5C17.328 14 18 13.328 18 12.5C18 11.672 17.328 11 16.5 11V13ZM15 9.5V11H16.5V9.5H15Z"/></svg>
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl font-extrabold text-gray-900">{data.store.name}</h2>
              <p className="text-gray-500 mt-2 flex items-center"><span className="mr-2">✉️</span> {data.store.email}</p>
              <div className="mt-6 bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">Store Address</p>
                <p className="text-gray-700">{data.store.address || 'No address provided'}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl shadow-md p-8 text-white flex flex-col items-center justify-center text-center">
            <p className="text-blue-100 uppercase tracking-widest font-semibold text-xs mb-3">Overall Rating</p>
            <div className="text-7xl font-extrabold mb-2 tracking-tighter">
              {data.averageRating}
            </div>
            <div className="flex space-x-1 mb-4 opacity-90 scale-110">
              <StarRating rating={data.averageRating} />
            </div>
            <p className="text-blue-100 font-medium bg-blue-900/30 px-4 py-1.5 rounded-full">Based on {data.totalRatings} reviews</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50">
            <h3 className="text-lg font-bold text-gray-800">Recent Customer Ratings</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <SortableHeader label="Customer Name" columnKey="name" currentSort={sort.key} currentOrder={sort.order} onSort={handleSort} />
                  <SortableHeader label="Email Address" columnKey="email" currentSort={sort.key} currentOrder={sort.order} onSort={handleSort} />
                  <SortableHeader label="Rating Given" columnKey="rating" currentSort={sort.key} currentOrder={sort.order} onSort={handleSort} />
                  <SortableHeader label="Date Rated" columnKey="createdAt" currentSort={sort.key} currentOrder={sort.order} onSort={handleSort} />
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {data.usersWhoRated.map((r: any, idx: number) => (
                  <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{r.userName}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{r.userEmail}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex items-center space-x-2 bg-gray-50 inline-flex px-3 py-1.5 rounded-full border border-gray-100">
                        <StarRating rating={r.rating} />
                        <span className="font-bold text-gray-700 ml-1">{r.rating}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-medium">
                      {new Date(r.ratedAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                    </td>
                  </tr>
                ))}
                {data.usersWhoRated.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-gray-400">
                      <p className="text-lg mb-1">No ratings yet.</p>
                      <p className="text-sm">When customers rate your store, they will appear here.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;
