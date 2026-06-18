import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { Lock } from 'lucide-react';
import { Modal } from './Modal';
import { Button } from './Button';
import { Input } from './Input';
import api from '../../services/api';

const pwdSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(8, 'Min 8 chars').regex(/[A-Z]/, 'Needs uppercase').regex(/[!@#$%^&*]/, 'Needs special char'),
  confirmPassword: z.string(),
}).refine(data => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword']
});

type PwdValues = z.infer<typeof pwdSchema>;

export const ChangePasswordModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<PwdValues>({
    resolver: zodResolver(pwdSchema)
  });

  const onSubmit = async (data: PwdValues) => {
    setIsLoading(true);
    try {
      await api.post('/auth/change-password', data);
      toast.success('Password changed successfully');
      reset();
      onClose();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to change password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Change Password" size="sm">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 pt-2">
        <Input type="password" label="Current Password" placeholder="••••••••" icon={<Lock className="w-5 h-5"/>} {...register('currentPassword')} error={errors.currentPassword?.message} />
        <Input type="password" label="New Password" placeholder="Strong password" icon={<Lock className="w-5 h-5"/>} {...register('newPassword')} error={errors.newPassword?.message} />
        <Input type="password" label="Confirm New Password" placeholder="Repeat strong password" icon={<Lock className="w-5 h-5"/>} {...register('confirmPassword')} error={errors.confirmPassword?.message} />
        
        <div className="flex justify-end gap-3 pt-4 mt-2 border-t border-gray-100">
          <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit" loading={isLoading}>Update Password</Button>
        </div>
      </form>
    </Modal>
  );
};
