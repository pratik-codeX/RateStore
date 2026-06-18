import React, { useEffect, useState } from 'react';
import api from '../../../services/api';
import Navbar from '../../../components/Navbar';
import { Users, Store, Star } from 'lucide-react';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/dashboard')
      .then(res => setStats(res.data.data))
      .catch(err => toast.error('Failed to load dashboard stats'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6 flex items-center">
            <div className="p-4 bg-blue-100 rounded-full text-blue-600 mr-4">
              <Users size={32} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium uppercase">Total Users</p>
              <p className="text-3xl font-bold text-gray-900">{stats.totalUsers}</p>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6 flex items-center">
            <div className="p-4 bg-green-100 rounded-full text-green-600 mr-4">
              <Store size={32} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium uppercase">Total Stores</p>
              <p className="text-3xl font-bold text-gray-900">{stats.totalStores}</p>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6 flex items-center">
            <div className="p-4 bg-yellow-100 rounded-full text-yellow-600 mr-4">
              <Star size={32} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium uppercase">Total Ratings</p>
              <p className="text-3xl font-bold text-gray-900">{stats.totalRatings}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
