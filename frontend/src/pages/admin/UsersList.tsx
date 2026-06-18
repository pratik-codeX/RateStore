import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Plus, ChevronLeft, ChevronRight, Users as UsersIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { Table, type Column } from '../../components/ui/Table';
import { Button } from '../../components/ui/Button';
import { SearchInput } from '../../components/ui/SearchInput';
import { Badge } from '../../components/ui/Badge';
import { StarRating } from '../../components/ui/StarRating';
import api from '../../services/api';

interface User {
  id: string;
  name: string;
  email: string;
  address: string;
  role: 'admin' | 'user' | 'store_owner';
  stores?: { ratings?: { rating: number }[] }[];
}

export const UsersList: React.FC = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [searchParams, setSearchParams] = useSearchParams();
  const sortKey = (searchParams.get('sortBy') as Extract<keyof User, string>) || 'name';
  const sortOrder = (searchParams.get('order') as 'asc' | 'desc') || 'asc';
  
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    const fetchUsers = async () => {
      setIsLoading(true);
      try {
        const response = await api.get('/admin/users');
        setUsers(response.data.data.users || []);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleSort = (key: Extract<keyof User, string>) => {
    let newOrder: 'asc' | 'desc' = 'asc';
    if (sortKey === key) {
      newOrder = sortOrder === 'asc' ? 'desc' : 'asc';
    }
    setSearchParams({ sortBy: key, order: newOrder });
  };

  const filteredAndSortedUsers = useMemo(() => {
    let result = users.filter((u) => 
      (u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())) &&
      (roleFilter === 'All' || u.role === roleFilter)
    );

    result.sort((a, b) => {
      const aVal = String(a[sortKey] || '').toLowerCase();
      const bVal = String(b[sortKey] || '').toLowerCase();
      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [users, search, roleFilter, sortKey, sortOrder]);

  const paginatedUsers = filteredAndSortedUsers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const totalPages = Math.ceil(filteredAndSortedUsers.length / itemsPerPage);

  const columns: Column<any>[] = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'address', label: 'Address', sortable: false },
    { key: 'roleBadge', label: 'Role', sortable: false },
    { key: 'rating', label: 'Avg Store Rating', sortable: false },
  ];

  const tableData = paginatedUsers.map((u) => {
    let avgRating = null;
    if (u.role === 'store_owner' && u.stores && u.stores.length > 0) {
      let total = 0, count = 0;
      u.stores.forEach(s => {
        s.ratings?.forEach(r => { total += r.rating; count++; });
      });
      avgRating = count > 0 ? total / count : null;
    }

    return {
      ...u,
      roleBadge: <Badge role={u.role} />,
      rating: avgRating ? (
        <div className="flex items-center gap-1">
          <StarRating value={Math.round(avgRating)} size="sm" /> 
          <span className="text-xs font-semibold text-gray-500">{avgRating.toFixed(1)}</span>
        </div>
      ) : u.role === 'store_owner' ? <span className="text-gray-400 italic">No ratings</span> : <span className="text-gray-300">-</span>,
    };
  });

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Users</h1>
          <p className="text-gray-500 mt-1">Manage system users and store owners</p>
        </div>
        <Button onClick={() => navigate('/admin/add-user')} icon={<Plus className="w-4 h-4" />}>
          Add User
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-4">
        <SearchInput value={search} onChange={setSearch} placeholder="Search users by name or email..." />
        <select 
          className="input-field w-full sm:w-48 appearance-none" 
          value={roleFilter} 
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          <option value="All">All Roles</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
          <option value="store_owner">Store Owner</option>
        </select>
      </div>

      <Table
        columns={columns}
        data={tableData}
        onSort={handleSort as any}
        sortKey={sortKey}
        sortOrder={sortOrder}
        isLoading={isLoading}
        emptyIcon={<UsersIcon className="w-12 h-12" />}
        emptyMessage="No users found. Adjust your filters."
      />

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-6">
          <Button variant="secondary" size="sm" disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>
            <ChevronLeft className="w-4 h-4" /> Prev
          </Button>
          <span className="text-sm font-medium text-gray-600">Page {currentPage} of {totalPages}</span>
          <Button variant="secondary" size="sm" disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>
            Next <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      )}
    </motion.div>
  );
};
