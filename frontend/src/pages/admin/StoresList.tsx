import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Plus, Store as StoreIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { Table, type Column } from '../../components/ui/Table';
import { Button } from '../../components/ui/Button';
import { SearchInput } from '../../components/ui/SearchInput';
import { StarRating } from '../../components/ui/StarRating';
import api from '../../services/api';

interface Store {
  id: string;
  name: string;
  email: string;
  address: string;
  averageRating: number | null;
  totalRatings: number;
}

export const StoresList: React.FC = () => {
  const navigate = useNavigate();
  const [stores, setStores] = useState<Store[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  const [searchParams, setSearchParams] = useSearchParams();
  const sortKey = (searchParams.get('sortBy') as Extract<keyof Store, string>) || 'name';
  const sortOrder = (searchParams.get('order') as 'asc' | 'desc') || 'asc';

  useEffect(() => {
    const fetchStores = async () => {
      setIsLoading(true);
      try {
        const response = await api.get('/admin/stores');
        setStores(response.data.data.stores || []);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStores();
  }, []);

  const handleSort = (key: Extract<keyof Store, string>) => {
    let newOrder: 'asc' | 'desc' = 'asc';
    if (sortKey === key) {
      newOrder = sortOrder === 'asc' ? 'desc' : 'asc';
    }
    setSearchParams({ sortBy: key, order: newOrder });
  };

  const filteredAndSortedStores = useMemo(() => {
    let result = stores.filter((s) => 
      s.name.toLowerCase().includes(search.toLowerCase()) || 
      s.address.toLowerCase().includes(search.toLowerCase())
    );

    result.sort((a, b) => {
      const aVal = a[sortKey] || '';
      const bVal = b[sortKey] || '';
      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [stores, search, sortKey, sortOrder]);

  const columns: Column<any>[] = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'address', label: 'Address', sortable: true },
    { key: 'ratingDisplay', label: 'Average Rating', sortable: false },
    { key: 'totalRatings', label: 'Total Ratings', sortable: true },
  ];

  const tableData = filteredAndSortedStores.map((s) => ({
    ...s,
    ratingDisplay: s.averageRating !== null && s.averageRating !== undefined ? (
      <div className="flex items-center gap-2">
        <StarRating value={Math.round(s.averageRating)} size="sm" />
        <span className="text-sm font-semibold text-gray-700">{Number(s.averageRating).toFixed(1)}</span>
      </div>
    ) : (
      <span className="text-gray-400 italic">No ratings</span>
    ),
  }));

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Stores</h1>
          <p className="text-gray-500 mt-1">Manage all registered stores in the system</p>
        </div>
        <Button onClick={() => navigate('/admin/add-store')} icon={<Plus className="w-4 h-4" />}>
          Add Store
        </Button>
      </div>

      <div className="flex mb-4">
        <SearchInput value={search} onChange={setSearch} placeholder="Search stores by name or address..." />
      </div>

      <Table
        columns={columns}
        data={tableData}
        onSort={handleSort as any}
        sortKey={sortKey}
        sortOrder={sortOrder}
        isLoading={isLoading}
        emptyIcon={<StoreIcon className="w-12 h-12" />}
        emptyMessage="No stores yet. Add the first one."
      />
    </motion.div>
  );
};
