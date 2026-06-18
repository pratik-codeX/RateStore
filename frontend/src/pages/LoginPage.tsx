import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export const LoginPage: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    try {
      const response = await api.post('/auth/login', data);
      const { token, user } = response.data.data;
      
      login(token, user);
      
      toast.success('Logged in successfully');
      
      if (user.role === 'admin') navigate('/admin');
      else if (user.role === 'store_owner') navigate('/store-owner/dashboard');
      else navigate('/stores');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Invalid credentials');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex w-full bg-surface-50">
      {/* Left Panel - Hidden on Mobile */}
      <div className="hidden lg:flex flex-1 bg-brand-600 relative overflow-hidden flex-col justify-center px-16 text-white">
        {/* CSS Only Overlapping Circles Pattern */}
        <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-brand-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50" />
        <div className="absolute top-[20%] right-[-10%] w-[35rem] h-[35rem] bg-brand-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50" />
        <div className="absolute bottom-[-10%] left-[20%] w-[35rem] h-[35rem] bg-brand-700 rounded-full mix-blend-multiply filter blur-3xl opacity-50" />
        
        <div className="relative z-10 max-w-xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-brand-600 font-bold text-2xl shadow-lg">
              R
            </div>
            <span className="text-4xl font-bold tracking-tight">RateStore</span>
          </div>
          <h1 className="text-5xl font-extrabold leading-tight mb-6">
            Discover and rate the best stores in your city
          </h1>
          <ul className="space-y-4 text-lg text-brand-50">
            {[
              'Real ratings from real users',
              'Instant store search',
              'Trusted by store owners'
            ].map((feature, i) => (
              <li key={i} className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-brand-200" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex flex-col justify-center px-6 sm:px-12 lg:px-24">
        {/* Mobile Header */}
        <div className="flex items-center gap-2 mb-12 lg:hidden">
          <div className="w-10 h-10 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-brand">
            R
          </div>
          <span className="text-2xl font-bold text-gray-900 tracking-tight">RateStore</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="w-full max-w-md mx-auto"
        >
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome back</h2>
            <p className="text-gray-500">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <Input
              label="Email Address"
              placeholder="name@example.com"
              icon={<Mail className="w-5 h-5" />}
              {...register('email')}
              error={errors.email?.message}
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                icon={<Lock className="w-5 h-5" />}
                {...register('password')}
                error={errors.password?.message}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[34px] p-1 text-gray-400 hover:text-gray-600 focus:outline-none"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            <Button type="submit" loading={isLoading} className="w-full justify-center mt-2" size="lg">
              Sign in
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-600">
            Don't have an account?{' '}
            <Link to="/register" className="font-semibold text-brand-600 hover:text-brand-700 hover:underline transition-all">
              Create one
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};
