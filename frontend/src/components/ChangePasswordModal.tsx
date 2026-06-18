import React from 'react';
import { X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { passwordChangeSchema } from '../utils/validationSchemas';
import { z } from 'zod';
import api from '../services/api';
import { toast } from 'react-toastify';

interface Props {
  onClose: () => void;
}

type PasswordChangeForm = z.infer<typeof passwordChangeSchema>;

const ChangePasswordModal: React.FC<Props> = ({ onClose }) => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<PasswordChangeForm>({
    resolver: zodResolver(passwordChangeSchema)
  });

  const onSubmit = async (data: PasswordChangeForm) => {
    try {
      await api.put('/auth/change-password', { currentPassword: data.currentPassword, newPassword: data.newPassword });
      toast.success('Password changed successfully');
      onClose();
    } catch (error: any) {
      if (error.response?.data?.errors) {
        error.response.data.errors.forEach((err: any) => toast.error(err.msg));
      } else {
        toast.error(error.response?.data?.message || 'Failed to change password');
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <X size={20} />
        </button>
        <h2 className="text-xl font-bold mb-4">Change Password</h2>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
            <input 
              type="password" 
              {...register('currentPassword')}
              className={`w-full border rounded-md p-2 outline-none ${errors.currentPassword ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'}`}
            />
            {errors.currentPassword && <span className="text-red-500 text-xs mt-1 block">{errors.currentPassword.message}</span>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
            <input 
              type="password" 
              {...register('newPassword')}
              className={`w-full border rounded-md p-2 outline-none ${errors.newPassword ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'}`}
              placeholder="8-16 chars, 1 uppercase, 1 special char"
            />
            {errors.newPassword && <span className="text-red-500 text-xs mt-1 block">{errors.newPassword.message}</span>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
            <input 
              type="password" 
              {...register('confirmPassword')}
              className={`w-full border rounded-md p-2 outline-none ${errors.confirmPassword ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'}`}
            />
            {errors.confirmPassword && <span className="text-red-500 text-xs mt-1 block">{errors.confirmPassword.message}</span>}
          </div>
          <div className="flex justify-end space-x-3 mt-6">
            <button type="button" onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">Cancel</button>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {isSubmitting ? 'Saving...' : 'Change Password'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChangePasswordModal;
