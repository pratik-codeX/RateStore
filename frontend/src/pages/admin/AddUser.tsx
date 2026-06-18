import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Lock, MapPin, Shield, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import api from '../../services/api';
import clsx from 'clsx';

const adminUserSchema = z.object({
  name: z.string().min(20, 'Name must be at least 20 characters').max(60),
  email: z.string().email('Valid email required'),
  password: z.string().min(8, 'Min 8 chars').max(16, 'Max 16 chars').regex(/[A-Z]/, 'Needs uppercase').regex(/[!@#$%^&*]/, 'Needs special char'),
  address: z.string().max(400).optional(),
  role: z.enum(['admin', 'user', 'store_owner']),
});

type FormValues = z.infer<typeof adminUserSchema>;

export const AddUser: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(adminUserSchema),
    defaultValues: { role: 'user' }
  });

  const onSubmit = async (data: FormValues) => {
    setIsLoading(true);
    try {
      await api.post('/admin/users', data);
      toast.success('User created successfully');
      reset();
      navigate('/admin/users');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to create user');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-[560px] mx-auto w-full">
      <button onClick={() => navigate('/admin/users')} className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-brand-600 transition-colors bg-white px-3 py-1.5 rounded-lg border border-gray-200 shadow-sm w-fit">
        <ArrowLeft className="w-4 h-4" /> Back to Users
      </button>

      <div className="mb-4 text-center">
        <h1 className="text-3xl font-bold text-gray-900">Add New User</h1>
        <p className="text-gray-500 mt-1">Provision a new account with specific role privileges</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="card space-y-3.5" autoComplete="off">
        <Input label="Full Name" placeholder="Must be exactly 20-60 characters..." icon={<User className="w-5 h-5" />} {...register('name')} error={errors.name?.message} autoComplete="off" />
        <Input label="Email Address" placeholder="name@example.com" icon={<Mail className="w-5 h-5" />} {...register('email')} error={errors.email?.message} autoComplete="off" />
        <Input type="password" label="Password" placeholder="Strong password" icon={<Lock className="w-5 h-5" />} {...register('password')} error={errors.password?.message} autoComplete="new-password" />
        
        <div className="flex flex-col">
          <label className="label">Address (Optional)</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <textarea className={clsx('input-field pl-10 resize-none h-16', errors.address && 'input-error')} placeholder="Full address" {...register('address')} />
          </div>
          {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
        </div>

        <div className="flex flex-col">
          <label className="label">System Role</label>
          <div className="relative">
            <Shield className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
            <select className={clsx('input-field pl-10 appearance-none', errors.role && 'input-error')} {...register('role')}>
              <option value="user">Standard User</option>
              <option value="store_owner">Store Owner</option>
              <option value="admin">System Administrator</option>
            </select>
          </div>
          {errors.role && <p className="text-red-500 text-xs mt-1">{errors.role.message}</p>}
        </div>

        <div className="pt-4 flex justify-end gap-3 border-t border-gray-100">
          <Button type="button" variant="ghost" onClick={() => navigate('/admin/users')}>Cancel</Button>
          <Button type="submit" loading={isLoading}>Create User</Button>
        </div>
      </form>
    </motion.div>
  );
};
