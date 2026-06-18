import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../../components/Navbar';
import SortableHeader from '../../../components/SortableHeader';
import api from '../../../services/api';
import { toast } from 'react-toastify';

const UsersList = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [filters, setFilters] = useState({ name: '', email: '', role: '' });
  const [sort, setSort] = useState({ key: 'name', order: 'asc' });
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  const fetchUsers = () => {
    const params = {
      ...filters,
      sortBy: sort.key,
      order: sort.order,
      page: pagination.page,
      limit: pagination.limit
    };
    api.get('/admin/users', { params })
      .then(res => {
        setUsers(res.data.data.users);
        setPagination(p => ({ ...p, total: res.data.data.total }));
      })
      .catch(() => toast.error('Failed to load users'));
  };

  useEffect(() => {
    fetchUsers();
  }, [filters, sort, pagination.page]);

  const handleSort = (key: string, order: string) => {
    setSort({ key, order });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Manage Users</h1>
          <Link to="/admin/users/add" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">Add User</Link>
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
          <select 
            className="border border-gray-300 rounded px-3 py-2 flex-1 focus:ring-blue-500 focus:border-blue-500 outline-none"
            value={filters.role} onChange={e => setFilters({...filters, role: e.target.value})}
          >
            <option value="">All Roles</option>
            <option value="user">User</option>
            <option value="store_owner">Store Owner</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <SortableHeader label="Name" columnKey="name" currentSort={sort.key} currentOrder={sort.order} onSort={handleSort} />
                  <SortableHeader label="Email" columnKey="email" currentSort={sort.key} currentOrder={sort.order} onSort={handleSort} />
                  <SortableHeader label="Address" columnKey="address" currentSort={sort.key} currentOrder={sort.order} onSort={handleSort} />
                  <SortableHeader label="Role" columnKey="role" currentSort={sort.key} currentOrder={sort.order} onSort={handleSort} />
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {users.map(user => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
                    <td className="px-6 py-4 text-sm text-gray-500 truncate max-w-xs" title={user.address}>{user.address || '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium uppercase ${
                        user.role === 'admin' ? 'bg-red-100 text-red-800' :
                        user.role === 'store_owner' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {user.role.replace('_', ' ')}
                      </span>
                    </td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-gray-500">No users found.</td>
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

export default UsersList;
