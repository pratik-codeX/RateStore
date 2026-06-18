import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../../components/Navbar';
import SortableHeader from '../../../components/SortableHeader';
import StarRating from '../../../components/StarRating';
import api from '../../../services/api';
import { toast } from 'react-toastify';

const StoresList = () => {
  const [stores, setStores] = useState<any[]>([]);
  const [filters, setFilters] = useState({ name: '', email: '', address: '' });
  const [sort, setSort] = useState({ key: 'name', order: 'asc' });
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  const fetchStores = () => {
    const params = {
      ...filters,
      sortBy: sort.key,
      order: sort.order,
      page: pagination.page,
      limit: pagination.limit
    };
    api.get('/admin/stores', { params })
      .then(res => {
        setStores(res.data.data.stores);
        setPagination(p => ({ ...p, total: res.data.data.total }));
      })
      .catch(() => toast.error('Failed to load stores'));
  };

  useEffect(() => {
    fetchStores();
  }, [filters, sort, pagination.page]);

  const handleSort = (key: string, order: string) => {
    setSort({ key, order });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Manage Stores</h1>
          <Link to="/admin/stores/add" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">Add Store</Link>
        </div>

        <div className="bg-white p-4 rounded-lg shadow mb-6 flex space-x-4">
          <input 
            type="text" placeholder="Filter by Name" 
            className="border border-gray-300 rounded px-3 py-2 flex-1 focus:ring-blue-500 focus:border-blue-500 outline-none"
            value={filters.name} onChange={e => setFilters({...filters, name: e.target.value})}
          />
          <input 
            type="text" placeholder="Filter by Email" 
            className="border border-gray-300 rounded px-3 py-2 flex-1 focus:ring-blue-500 focus:border-blue-500 outline-none"
            value={filters.email} onChange={e => setFilters({...filters, email: e.target.value})}
          />
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <SortableHeader label="Store Name" columnKey="name" currentSort={sort.key} currentOrder={sort.order} onSort={handleSort} />
                  <SortableHeader label="Email" columnKey="email" currentSort={sort.key} currentOrder={sort.order} onSort={handleSort} />
                  <SortableHeader label="Address" columnKey="address" currentSort={sort.key} currentOrder={sort.order} onSort={handleSort} />
                  <SortableHeader label="Rating" columnKey="rating" currentSort={sort.key} currentOrder={sort.order} onSort={handleSort} />
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {stores.map(store => (
                  <tr key={store.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{store.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{store.email}</td>
                    <td className="px-6 py-4 text-sm text-gray-500 truncate max-w-xs" title={store.address}>{store.address || '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex items-center space-x-2">
                        <StarRating rating={store.averageRating} />
                        <span className="font-medium text-gray-800">{store.averageRating}</span>
                      </div>
                    </td>
                  </tr>
                ))}
                {stores.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-gray-500">No stores found.</td>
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

export default StoresList;
