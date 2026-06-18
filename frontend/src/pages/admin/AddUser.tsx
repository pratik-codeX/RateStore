import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../../../components/Navbar';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { userSchema } from '../../../utils/validationSchemas';
import { z } from 'zod';
import api from '../../../services/api';
import { toast } from 'react-toastify';

const addUserSchema = userSchema.extend({
  role: z.enum(['admin', 'user', 'store_owner'])
});

type AddUserForm = z.infer<typeof addUserSchema>;

const AddUser = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<AddUserForm>({
    resolver: zodResolver(addUserSchema),
    defaultValues: { role: 'user' }
  });

  const onSubmit = async (data: AddUserForm) => {
    try {
      await api.post('/admin/users', data);
      toast.success('User added successfully');
      navigate('/admin/users');
    } catch (error: any) {
      if (error.response?.data?.errors) {
        error.response.data.errors.forEach((err: any) => toast.error(err.msg));
      } else {
        toast.error(error.response?.data?.message || 'Failed to add user');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto p-6 mt-6 bg-white rounded-lg shadow">
        <div className="flex justify-between items-center mb-6 pb-4 border-b">
          <h1 className="text-2xl font-bold text-gray-800">Add New User</h1>
          <Link to="/admin/users" className="text-sm text-gray-500 hover:text-gray-700">← Back to Users</Link>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input type="text" {...register('name')} className={`w-full border rounded p-2 outline-none ${errors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'}`} />
            {errors.name && <span className="text-red-500 text-xs mt-1 block">{errors.name.message}</span>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input type="email" {...register('email')} className={`w-full border rounded p-2 outline-none ${errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'}`} />
            {errors.email && <span className="text-red-500 text-xs mt-1 block">{errors.email.message}</span>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input type="password" {...register('password')} placeholder="8-16 chars, 1 uppercase, 1 special char" className={`w-full border rounded p-2 outline-none ${errors.password ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'}`} />
            {errors.password && <span className="text-red-500 text-xs mt-1 block">{errors.password.message}</span>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address (Optional)</label>
            <textarea rows={3} {...register('address')} className={`w-full border rounded p-2 outline-none ${errors.address ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'}`} />
            {errors.address && <span className="text-red-500 text-xs mt-1 block">{errors.address.message}</span>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
            <select {...register('role')} className={`w-full border rounded p-2 outline-none bg-white ${errors.role ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'}`}>
              <option value="user">User</option>
              <option value="store_owner">Store Owner</option>
              <option value="admin">Admin</option>
            </select>
            {errors.role && <span className="text-red-500 text-xs mt-1 block">{errors.role.message}</span>}
          </div>
          <div className="pt-4">
            <button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 text-white font-medium rounded py-2.5 hover:bg-blue-700 disabled:opacity-50 transition-colors">
              {isSubmitting ? 'Adding...' : 'Create User'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddUser;
