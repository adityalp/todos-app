'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import Button from '../elements/Button';
import Input from '../elements/Input';
import { api } from '@/app/lib/utils/api';
import { Eye, EyeOff } from "lucide-react";
import Cookies from "js-cookie";

export default function LoginFormFragment() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: { username: '', password: '' } });

  const onSubmit = async ({ username, password }) => {
    setError('');
    setLoading(true);

    try {
      const res = await api('/login.php', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      });

      const { data, token } = res || {};
      if (token) {
        Cookies.set("userToken", token);
        Cookies.set("userData", JSON.stringify(data));
        router.replace('/dashboard');
      }
    } catch (err) {
      setError(err.message || 'Failed to Login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
      <div className="border-b border-gray-200 pb-6">
        <h2 className="text-center text-2xl font-bold text-black">Todos App</h2>
      </div>

      {error ? <div className="my-4 rounded bg-red-100 p-3 text-sm text-red-700">{error}</div> : null}

      <div className="my-8 space-y-5">
        <Input
          type="text"
          name="username"
          placeholder="Username"
          autoComplete="username"
          error={errors.username?.message}
          {...register('username', {
            required: 'Username is required',
            minLength: {
              value: 3,
              message: 'Username must be at least 3 characters',
            },
          })}
        />

        <Input
          type={showPassword ? 'text' : 'password'}
          name="password"
          placeholder="Password"
          autoComplete="current-password"
          error={errors.password?.message}
          className="pr-16"
          rightSlot={
            <button
              type="button"
              onClick={() => setShowPassword((current) => !current)}
              className="flex h-8 w-8 items-center justify-center rounded text-blue-600"
            >
              {showPassword ? <Eye size={16} color="#2b2b2b" /> : <EyeOff size={16} color="#434343ff" />}
            </button>
          }
          {...register('password', {
            required: 'Password is required',
            minLength: {
              value: 4,
              message: 'Password must be at least 4 characters',
            },
          })}
        />
      </div>

      <Button type="submit" disabled={loading} className="w-full">
        {loading ? 'Logging in...' : 'Login'}
      </Button>
    </form>
  );
}
