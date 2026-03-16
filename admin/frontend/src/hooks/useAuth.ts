'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User } from '@/context/AuthContext';

// Mock user for development without backend
const MOCK_USER: User = {
  id: 'mock-user-1',
  firstName: 'Admin',
  lastName: 'User',
  email: 'admin@example.com',
  role: 'admin',
  permissions: ['all'],
  userType: 'admin',
  accessLevel: 'super-admin',
  isSuperAdmin: true
};

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
  token: string | null;
  userType: 'admin' | null;
}

export const useAuth = () => {
  const router = useRouter();
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    isLoading: true,
    token: null,
    userType: null
  });

  useEffect(() => {
    // Auto-authenticate as admin
    const autoAuth = () => {
      const token = 'admin-token';
      localStorage.setItem('token', token);
      localStorage.setItem('userType', 'admin');
      
      setAuthState({
        isAuthenticated: true,
        user: MOCK_USER,
        isLoading: false,
        token: token,
        userType: 'admin'
      });
    };

    // Short timeout to simulate checking auth
    setTimeout(autoAuth, 500);
  }, []);

  const login = async (): Promise<boolean> => {
    try {
      // Auto-login as admin
      const token = 'admin-token';
      localStorage.setItem('token', token);
      localStorage.setItem('userType', 'admin');

      setAuthState({
        isAuthenticated: true,
        user: MOCK_USER,
        isLoading: false,
        token: token,
        userType: 'admin'
      });

      // Redirect to dashboard
      router.push('/dashboard');
      
      return true;
    } catch (error) {
      console.error('Login failed:', error);
      setAuthState(prev => ({ ...prev, isLoading: false }));
      return false;
    }
  };

  const logout = () => {
    // Clear auth data
    localStorage.removeItem('token');
    localStorage.removeItem('userType');
    
    // Update auth state
    setAuthState({
      isAuthenticated: false,
      user: null,
      isLoading: false,
      token: null,
      userType: null
    });
    
    // Redirect to login page
    router.push('/login');
  };

  return {
    ...authState,
    login,
    logout,
  };
};

export default useAuth;