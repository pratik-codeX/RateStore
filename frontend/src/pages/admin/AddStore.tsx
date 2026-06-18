import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../../../components/Navbar';
import api from '../../../services/api';
import { toast } from 'react-toastify';

const AddStore = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', address: '', owner_id: '' });
  const [owners, setOwners] = useState<any[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Fetch store owners for the dropdown
    api.get('/admin/users', { params: { role: 'store_owner', limit: 100 } })
      .then(res => setOwners(res.data.data.users))
      .catch(() => toast.error('Failed to load store owners'));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await api.post('/admin/stores', formData);
      toast.success('Store added successfully');
      navigate('/admin/stores');
    } catch (error: any) {
      if (error.response?.data?.errors) {
        error.response.data.errors.forEach((err: any) => toast.error(err.msg));
      } else {
        toast.error(error.response?.data?.message || 'Failed to add store');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto p-6 mt-6 bg-white rounded-lg shadow">
        <div className="flex justify-between items-center mb-6 pb-4 border-b">
          <h1 className="text-2xl font-bold text-gray-800">Add New Store</h1>
          <Link to="/admin/stores" className="text-sm text-gray-500 hover:text-gray-700">← Back to Stores</Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Store Name</label>
            <input required type="text" className="w-full border border-gray-300 rounded p-2 focus:ring-blue-500 focus:border-blue-500 outline-none" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Store Email</label>
            <input required type="email" className="w-full border border-gray-300 rounded p-2 focus:ring-blue-500 focus:border-blue-500 outline-none" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <textarea required className="w-full border border-gray-300 rounded p-2 focus:ring-blue-500 focus:border-blue-500 outline-none" rows={3} value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Assign Owner (Store Owner Role Only)</label>
            <select className="w-full border border-gray-300 rounded p-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white" value={formData.owner_id} onChange={e => setFormData({...formData, owner_id: e.target.value})}>
              <option value="">Select an Owner (Optional)</option>
              {owners.map(owner => (
                <option key={owner.id} value={owner.id}>{owner.name} ({owner.email})</option>
              ))}
            </select>
          </div>
          <div className="pt-4">
            <button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 text-white font-medium rounded py-2.5 hover:bg-blue-700 disabled:opacity-50 transition-colors">
              {isSubmitting ? 'Adding...' : 'Create Store'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStore;
