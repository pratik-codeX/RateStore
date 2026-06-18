import React, { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Store, Mail, MapPin, Key, Star } from 'lucide-react';
import { Table, type Column } from '../../components/ui/Table';
import { StarRating } from '../../components/ui/StarRating';
import { ChangePasswordModal } from '../../components/ui/ChangePasswordModal';
import api from '../../services/api';

interface DashboardData {
  store: { name: string; email: string; address: string };
  averageRating: number;
  totalRatings: number;
  ratingBreakdown: { "1": number; "2": number; "3": number; "4": number; "5": number };
  usersWhoRated: { userName: string; userEmail: string; rating: number; ratedAt: string }[];
}

const CountUp: React.FC<{ end: number }> = ({ end }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1.5;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [end]);

  return <span>{count.toFixed(1)}</span>;
};

export const OwnerDashboard: React.FC = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isPwdModalOpen, setIsPwdModalOpen] = useState(false);

  const [sortKey, setSortKey] = useState<string>('ratedAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const response = await api.get('/store-owner/dashboard');
        setData(response.data.data);
      } catch (error) {
        console.error('Error fetching dashboard', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  const sortedUsers = useMemo(() => {
    if (!data) return [];
    let users = [...data.usersWhoRated];
    users.sort((a, b) => {
      let aVal: any = a[sortKey as keyof typeof a];
      let bVal: any = b[sortKey as keyof typeof b];
      if (sortKey === 'ratedAt') {
        aVal = new Date(aVal).getTime();
        bVal = new Date(bVal).getTime();
      }
      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
    return users;
  }, [data, sortKey, sortOrder]);

  if (!data && isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-48 bg-gray-200 animate-shimmer rounded-2xl w-full"></div>
        <div className="h-96 bg-gray-200 animate-shimmer rounded-2xl w-full"></div>
      </div>
    );
  }

  if (!data) {
    return <div className="text-gray-500 text-center py-12">No store linked to your account.</div>;
  }

  const customColumns: Column<any>[] = [
    { key: 'userName', label: 'User', sortable: true },
    { key: 'userEmail', label: 'Email', sortable: false },
    { key: 'rating', label: 'Rating', sortable: true },
    { key: 'ratedAt', label: 'Date', sortable: true },
  ];

  const tableData = sortedUsers.map((u, i) => ({
    id: i, // React key mapping helper
    ...u,
    userName: (
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-xs">
          {u.userName.charAt(0).toUpperCase()}
        </div>
        <span className="font-medium text-gray-900">{u.userName}</span>
      </div>
    ),
    rating: (
      <div className="flex items-center gap-1.5">
        <StarRating value={u.rating} size="sm" />
        <span className="text-gray-500 text-sm font-medium">{u.rating.toFixed(1)}</span>
      </div>
    ),
    ratedAt: new Date(u.ratedAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
  }));

  const getBarColor = (star: number) => {
    switch(star) {
      case 5: return 'bg-green-500';
      case 4: return 'bg-brand-500';
      case 3: return 'bg-amber-500';
      case 2: return 'bg-orange-500';
      case 1: return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
        <div className="space-y-1.5">
          <h1 className="text-3xl font-bold text-gray-900">{data.store.name}</h1>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1.5"><Mail className="w-4 h-4" /> {data.store.email}</span>
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {data.store.address}</span>
          </div>
        </div>
        <button 
          onClick={() => setIsPwdModalOpen(true)}
          className="flex items-center gap-2 text-sm font-medium text-brand-600 hover:text-brand-700 hover:bg-brand-50 px-3 py-2 rounded-lg transition-colors whitespace-nowrap"
        >
          <Key className="w-4 h-4" /> Change Password
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Store Summary Card */}
        <div className="card flex flex-col items-center justify-center py-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <Store className="w-32 h-32" />
          </div>
          <div className="relative z-10 flex flex-col items-center">
            <div className="text-6xl font-extrabold text-brand-600 mb-4 tracking-tighter">
              <CountUp end={data.averageRating} />
            </div>
            <StarRating value={Math.round(data.averageRating)} size="lg" />
            <p className="mt-4 text-gray-500 font-medium bg-gray-50 px-4 py-1.5 rounded-full text-sm">
              Based on {data.totalRatings} rating{data.totalRatings !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {/* Rating Breakdown Card */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Rating Breakdown</h3>
          <div className="space-y-4">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = data.ratingBreakdown[star.toString() as keyof typeof data.ratingBreakdown] || 0;
              const percentage = data.totalRatings > 0 ? (count / data.totalRatings) * 100 : 0;
              
              return (
                <div key={star} className="flex items-center gap-3">
                  <div className="flex items-center gap-1 text-sm font-medium text-gray-700 w-8">
                    {star} <Star className="w-3.5 h-3.5 fill-gray-400 text-gray-400" />
                  </div>
                  <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ duration: 1, ease: 'easeOut', delay: 0.1 * (5 - star) }}
                      className={`h-full rounded-full ${getBarColor(star)}`}
                    />
                  </div>
                  <div className="w-20 text-right text-sm font-medium text-gray-500">
                    {count} {count === 1 ? 'rating' : 'ratings'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Raters Table */}
      <div className="pt-4">
        <h2 className="text-xl font-bold text-gray-900 mb-4">People who rated your store</h2>
        <Table
          columns={customColumns}
          data={tableData}
          onSort={handleSort as any}
          sortKey={sortKey}
          sortOrder={sortOrder}
          emptyMessage="No ratings yet — share your store to get started!"
        />
      </div>

      <ChangePasswordModal isOpen={isPwdModalOpen} onClose={() => setIsPwdModalOpen(false)} />
    </motion.div>
  );
};
