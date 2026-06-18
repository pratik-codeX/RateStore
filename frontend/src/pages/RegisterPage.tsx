import React, { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, User, MapPin, Check, X, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import api from '../services/api';
import { userSchema } from '../utils/validationSchemas';
import { z } from 'zod';
import clsx from 'clsx';

type RegisterFormValues = z.infer<typeof userSchema>;

export const RegisterPage: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(userSchema),
    mode: 'onChange',
  });

  const nameValue = useWatch({ control, name: 'name', defaultValue: '' });
  const addressValue = useWatch({ control, name: 'address', defaultValue: '' });
  const passwordValue = useWatch({ control, name: 'password', defaultValue: '' });

  const onSubmit = async (data: RegisterFormValues) => {
    setIsLoading(true);
    try {
      await api.post('/auth/register', data);
      toast.success('Account created successfully!');
      navigate('/login');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  // Password Requirements
  const reqLength = passwordValue.length >= 8 && passwordValue.length <= 16;
  const reqUpper = /[A-Z]/.test(passwordValue);
  const reqSpecial = /[!@#$%^&*]/.test(passwordValue);
  
  let strength = 'weak';
  let strengthScore = 0;
  if (reqLength) strengthScore++;
  if (reqUpper) strengthScore++;
  if (reqSpecial) strengthScore++;

  if (passwordValue.length === 0) strength = 'none';
  else if (strengthScore === 3) strength = 'strong';
  else if (strengthScore === 2) strength = 'medium';

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-surface-50 py-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-[480px] card p-6 sm:p-8 relative"
      >
        <button onClick={() => navigate('/login')} className="absolute top-6 left-6 flex items-center justify-center p-2 text-gray-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center mb-6">
          <div className="w-12 h-12 bg-brand-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-brand mb-4">
            R
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Create your account</h1>
          <p className="text-gray-500 mt-1">Join RateStore today</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5" autoComplete="off">
          <div className="relative">
            <Input
              label="Full Name"
              placeholder="John Doe"
              icon={<User className="w-5 h-5" />}
              {...register('name')}
              error={errors.name?.message}
            />
            <span className="absolute top-0 right-1 text-xs text-gray-400 font-medium">
              {nameValue.length} / 60
            </span>
          </div>

          <Input
            label="Email Address"
            placeholder="john@example.com"
            icon={<Mail className="w-5 h-5" />}
            {...register('email')}
            error={errors.email?.message}
            autoComplete="off"
          />

          <div className="relative flex flex-col w-full">
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-sm font-medium text-gray-700">Address (Optional)</label>
              <span className="text-xs text-gray-400 font-medium">{addressValue?.length || 0} / 400</span>
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <textarea
                className={clsx(
                  'w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 transition-all focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none h-16',
                  errors.address && 'border-red-400 focus:ring-red-400'
                )}
                placeholder="Enter your full address..."
                {...register('address')}
              ></textarea>
            </div>
            {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
          </div>

          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              icon={<Lock className="w-5 h-5" />}
              {...register('password')}
              error={errors.password?.message}
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-[34px] p-1 text-gray-400 hover:text-gray-600 focus:outline-none"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>

            {/* Password Strength Indicator */}
            {passwordValue.length > 0 && (
              <div className="mt-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                <div className="flex gap-1.5 h-1.5 mb-3">
                  <div className={clsx('flex-1 rounded-full', strengthScore >= 1 ? (strength === 'weak' ? 'bg-red-500' : strength === 'medium' ? 'bg-amber-400' : 'bg-green-500') : 'bg-gray-200')} />
                  <div className={clsx('flex-1 rounded-full', strengthScore >= 2 ? (strength === 'medium' ? 'bg-amber-400' : 'bg-green-500') : 'bg-gray-200')} />
                  <div className={clsx('flex-1 rounded-full', strengthScore >= 3 ? 'bg-green-500' : 'bg-gray-200')} />
                </div>
                <div className="flex flex-col gap-1 text-xs">
                  <div className={clsx('flex items-center gap-1.5', reqLength ? 'text-green-600' : 'text-gray-500')}>
                    {reqLength ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />} 8-16 characters
                  </div>
                  <div className={clsx('flex items-center gap-1.5', reqUpper ? 'text-green-600' : 'text-gray-500')}>
                    {reqUpper ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />} Uppercase letter
                  </div>
                  <div className={clsx('flex items-center gap-1.5', reqSpecial ? 'text-green-600' : 'text-gray-500')}>
                    {reqSpecial ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />} Special character (!@#$%^&*)
                  </div>
                </div>
              </div>
            )}
          </div>

          <Button type="submit" loading={isLoading} className="w-full justify-center mt-4" size="lg">
            Create account
          </Button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-brand-600 hover:text-brand-700 hover:underline transition-all">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
};
