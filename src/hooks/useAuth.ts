"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { checkAuth as checkAuthAction, logout as logoutAction, type User } from '@/app/auth/actions';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      setLoading(true);
      const result = await checkAuthAction();
      console.log('Auth check result:', result);
      setUser(result.user);
    } catch (error) {
      console.error('Auth check failed:', error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await logoutAction();
      setUser(null);
      router.push('/auth/login');
    } catch (error) {
      console.error('Logout failed:', error);
      setUser(null);
      router.push('/auth/login');
    }
  };

  return {
    user,
    loading,
    isAuthenticated: !!user,
    logout,
    refetch: checkAuth,
  };
}
