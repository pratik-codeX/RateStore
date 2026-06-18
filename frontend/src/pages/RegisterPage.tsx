import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../services/api';
import { userSchema } from '../utils/validationSchemas';

type RegisterForm = z.infer<typeof userSchema>;

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterForm>({
    resolver: zodResolver(userSchema)
  });

  const onSubmit = async (data: RegisterForm) => {
    try {
      const response = await api.post('/auth/register', data);
      toast.success(response.data.message);
      navigate('/login');
    } catch (error: any) {
      if (error.response?.data?.errors) {
         error.response.data.errors.forEach((err: any) => toast.error(err.msg));
      } else {
         toast.error(error.response?.data?.message || 'Registration failed');
      }
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', fontFamily: 'sans-serif' }}>
      <h2>Create an Account</h2>
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>Full Name</label>
          <input type="text" {...register('name')} style={{ width: '100%', padding: '10px' }} />
          {errors.name && <span style={{ color: 'red', fontSize: '12px' }}>{errors.name.message}</span>}
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>Email</label>
          <input type="email" {...register('email')} style={{ width: '100%', padding: '10px' }} />
          {errors.email && <span style={{ color: 'red', fontSize: '12px' }}>{errors.email.message}</span>}
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>Password</label>
          <input type="password" {...register('password')} style={{ width: '100%', padding: '10px' }} />
          {errors.password && <span style={{ color: 'red', fontSize: '12px' }}>{errors.password.message}</span>}
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>Address (Optional)</label>
          <textarea {...register('address')} style={{ width: '100%', padding: '10px', minHeight: '60px' }} />
          {errors.address && <span style={{ color: 'red', fontSize: '12px' }}>{errors.address.message}</span>}
        </div>
        <button type="submit" disabled={isSubmitting} style={{ padding: '12px', background: '#28a745', color: '#fff', border: 'none', cursor: 'pointer' }}>
          {isSubmitting ? 'Registering...' : 'Register'}
        </button>
      </form>
      <p style={{ marginTop: '20px', textAlign: 'center' }}>
        Already have an account? <Link to="/login">Login here</Link>
      </p>
    </div>
  );
};

export default RegisterPage;
