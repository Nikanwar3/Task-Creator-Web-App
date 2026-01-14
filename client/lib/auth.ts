'use client';

import Cookies from 'js-cookie';
import { authAPI } from './api';

export const setAuthToken = (token: string) => {
  Cookies.set('token', token, { expires: 7 }); // 7 days
};

export const removeAuthToken = () => {
  Cookies.remove('token');
};

export const getAuthToken = (): string | undefined => {
  return Cookies.get('token');
};

export const isAuthenticated = (): boolean => {
  return !!getAuthToken();
};

export const login = async (email: string, password: string) => {
  const response = await authAPI.login({ email, password });
  if (response.success && response.token) {
    setAuthToken(response.token);
    return response;
  }
  throw new Error(response.message || 'Login failed');
};

export const register = async (name: string, email: string, password: string) => {
  const response = await authAPI.register({ name, email, password });
  if (response.success && response.token) {
    setAuthToken(response.token);
    return response;
  }
  throw new Error(response.message || 'Registration failed');
};

export const logout = async () => {
  try {
    await authAPI.logout();
  } catch (error) {
    console.error('Logout error:', error);
  } finally {
    removeAuthToken();
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
  }
};

