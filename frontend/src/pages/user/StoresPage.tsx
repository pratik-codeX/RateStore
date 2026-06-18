import React, { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import StarRating from '../../components/StarRating';
import RatingModal from '../../components/RatingModal';
import api from '../../services/api';
import { toast } from 'react-toastify';

const StoresPage = () => {
  const [stores, setStores] = useState<any[]>([]);
  const [filters, setFilters] = useState({ name: '', address: '' });
  const [sort, setSort] = useState({ key: 'name', order: 'asc' });
  const [ratingModal, setRatingModal] = useState<{ isOpen: boolean; storeId: string; storeName: string; existingRating: number | null }>({
    isOpen: false, storeId: '', storeName: '', existingRating: null
  });

  const fetchStores = () => {
    api.get('/stores', { params: { ...filters, sortBy: sort.key, order: sort.order, limit: 50 } })
      .then(res => setStores(res.data.data.stores))
      .catch(() => toast.error('Failed to load stores'));
  };

  useEffect(() => {
    fetchStores();
  }, [filters, sort]);

  const openRatingModal = (storeId: string, storeName: string, existingRating: number | null) => {
    setRatingModal({ isOpen: true, storeId, storeName, existingRating });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 space-y-4 md:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Discover Stores</h1>
            <p className="text-gray-500 mt-1">Find and rate your favorite stores</p>
          </div>
          <div className="flex w-full md:w-auto">
            <select 
              className="border border-gray-300 rounded px-4 py-2 bg-white shadow-sm w-full md:w-auto focus:ring-blue-500 focus:border-blue-500 outline-none"
              value={`${sort.key}-${sort.order}`} 
              onChange={e => {
                const [key, order] = e.target.value.split('-');
                setSort({ key, order });
              }}
            >
              <option value="name-asc">Sort by Name (A-Z)</option>
              <option value="name-desc">Sort by Name (Z-A)</option>
              <option value="rating-desc">Highest Rated First</option>
              <option value="rating-asc">Lowest Rated First</option>
            </select>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 mb-8 flex flex-col md:flex-row gap-4">
          <input 
            type="text" placeholder="Search by Store Name..." 
            className="border border-gray-300 rounded px-4 py-2 flex-1 focus:ring-blue-500 focus:border-blue-500 outline-none"
            value={filters.name} onChange={e => setFilters({...filters, name: e.target.value})}
          />
          <input 
            type="text" placeholder="Search by Address..." 
            className="border border-gray-300 rounded px-4 py-2 flex-1 focus:ring-blue-500 focus:border-blue-500 outline-none"
            value={filters.address} onChange={e => setFilters({...filters, address: e.target.value})}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {stores.map(store => (
            <div key={store.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 truncate" title={store.name}>{store.name}</h3>
              <p className="text-gray-500 text-sm mt-2 mb-4 flex-1 line-clamp-2">{store.address || 'No address provided'}</p>
              
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                <div>
                  <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-1">Overall Rating</p>
                  <div className="flex items-center space-x-2">
                    <StarRating rating={store.averageRating} />
                    <span className="font-bold text-gray-700 text-sm">{store.averageRating}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 bg-blue-50/50 p-4 rounded-lg flex items-center justify-between border border-blue-100/50">
                <div>
                  <p className="text-[10px] text-blue-400 uppercase font-bold tracking-wider mb-1">Your Rating</p>
                  {store.userRating ? (
                     <div className="flex items-center"><StarRating rating={store.userRating} /></div>
                  ) : (
                    <span className="text-sm text-gray-400 italic">Not rated yet</span>
                  )}
                </div>
                <button 
                  onClick={() => openRatingModal(store.id, store.name, store.userRating)}
                  className={`px-4 py-1.5 rounded text-sm font-medium transition-colors border ${
                    store.userRating 
                      ? 'bg-white border-blue-600 text-blue-600 hover:bg-blue-50' 
                      : 'bg-blue-600 border-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {store.userRating ? 'Update Rating' : 'Rate Store'}
                </button>
              </div>
            </div>
          ))}
          
          {stores.length === 0 && (
            <div className="col-span-full py-16 flex flex-col items-center justify-center text-gray-500 bg-white rounded-xl border border-gray-100 border-dashed">
              <p className="text-lg font-medium">No stores found</p>
              <p className="text-sm">Try adjusting your search filters.</p>
            </div>
          )}
        </div>
      </div>
      
      {ratingModal.isOpen && (
        <RatingModal 
          storeId={ratingModal.storeId} 
          storeName={ratingModal.storeName} 
          existingRating={ratingModal.existingRating} 
          onClose={() => setRatingModal({ ...ratingModal, isOpen: false })}
          onSuccess={fetchStores}
        />
      )}
    </div>
  );
};

export default StoresPage;
