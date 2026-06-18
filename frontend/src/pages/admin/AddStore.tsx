import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Store, Mail, MapPin, Search, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import api from '../../services/api';
import clsx from 'clsx';

const storeSchema = z.object({
  name: z.string().min(20).max(60),
  email: z.string().email(),
  address: z.string().max(400),
  owner_id: z.string().min(1, 'Please select a store owner'),
});

type FormValues = z.infer<typeof storeSchema>;

interface Owner {
  id: string;
  name: string;
  email: string;
}

export const AddStore: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [owners, setOwners] = useState<Owner[]>([]);
  const navigate = useNavigate();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(storeSchema),
  });

  useEffect(() => {
    const fetchOwners = async () => {
      try {
        const response = await api.get('/admin/users?role=store_owner');
        setOwners(response.data.data.users || []);
      } catch (error) {
        toast.error('Failed to load store owners');
      }
    };
    fetchOwners();
  }, []);

  const onSubmit = async (data: FormValues) => {
    setIsLoading(true);
    try {
      await api.post('/admin/stores', data);
      toast.success('Store added successfully');
      reset();
      navigate('/admin/stores');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to add store');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-[560px] mx-auto w-full">
      <button onClick={() => navigate('/admin/stores')} className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-brand-600 transition-colors bg-white px-3 py-1.5 rounded-lg border border-gray-200 shadow-sm w-fit">
        <ArrowLeft className="w-4 h-4" /> Back to Stores
      </button>

      <div className="mb-4 text-center">
        <h1 className="text-3xl font-bold text-gray-900">Register New Store</h1>
        <p className="text-gray-500 mt-1">Add a new store entity and assign it to an owner</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="card space-y-3.5">
        <Input label="Store Name" placeholder="Must be exactly 20-60 characters..." icon={<Store className="w-5 h-5" />} {...register('name')} error={errors.name?.message} />
        <Input label="Store Email" placeholder="contact@store.com" icon={<Mail className="w-5 h-5" />} {...register('email')} error={errors.email?.message} />
        
        <div className="flex flex-col">
          <label className="label">Address</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <textarea className={clsx('input-field pl-10 resize-none h-16', errors.address && 'input-error')} placeholder="Physical store address" {...register('address')} />
          </div>
          {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
        </div>

        <div className="flex flex-col">
          <label className="label">Assign Store Owner</label>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
            <select className={clsx('input-field pl-10 appearance-none', errors.owner_id && 'input-error')} {...register('owner_id')}>
              <option value="">Select an owner...</option>
              {owners.map(owner => (
                <option key={owner.id} value={owner.id}>
                  {owner.name} ({owner.email})
                </option>
              ))}
            </select>
          </div>
          {errors.owner_id && <p className="text-red-500 text-xs mt-1">{errors.owner_id.message}</p>}
        </div>

        <div className="pt-4 flex justify-end gap-3 border-t border-gray-100">
          <Button type="button" variant="ghost" onClick={() => navigate('/admin/stores')}>Cancel</Button>
          <Button type="submit" loading={isLoading}>Register Store</Button>
        </div>
      </form>
    </motion.div>
  );
};
