import React, { useEffect, useState } from 'react';
import { Users, Store, Star, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { SkeletonCard } from '../../components/ui/Skeleton';
import api from '../../services/api';

interface DashboardStats {
  totalUsers: number;
  totalStores: number;
  totalRatings: number;
}

const CountUp: React.FC<{ end: number; duration?: number }> = ({ end, duration = 1.5 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [end, duration]);

  return <span>{count}</span>;
};

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/admin/dashboard');
        setStats(response.data.data);
      } catch (error) {
        console.error('Failed to fetch dashboard stats', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (!stats && isLoading) {
    return (
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Good morning, Admin. Here is what's happening today.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SkeletonCard height="130px" />
          <SkeletonCard height="130px" />
          <SkeletonCard height="130px" />
        </div>
      </motion.div>
    );
  }

  if (!stats) return null;

  const statCards = [
    { label: 'Total Users', value: stats.totalUsers, icon: <Users className="w-6 h-6 text-blue-600" />, bg: 'bg-blue-100', accent: 'text-blue-600' },
    { label: 'Total Stores', value: stats.totalStores, icon: <Store className="w-6 h-6 text-purple-600" />, bg: 'bg-purple-100', accent: 'text-purple-600' },
    { label: 'Total Ratings', value: stats.totalRatings, icon: <Star className="w-6 h-6 text-amber-600" />, bg: 'bg-amber-100', accent: 'text-amber-600' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Good morning, Admin. Here is what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((card, i) => (
          <div key={i} className="stat-card">
            <div className="flex justify-between items-start">
              <div className={`p-3 rounded-xl ${card.bg}`}>{card.icon}</div>
              <div className="flex items-center gap-1 text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                <TrendingUp className="w-3 h-3" /> +12%
              </div>
            </div>
            <div className="mt-4">
              <h3 className="text-gray-500 text-sm font-medium">{card.label}</h3>
              <p className={`text-3xl font-bold mt-1 ${card.accent}`}>
                <CountUp end={card.value} />
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
