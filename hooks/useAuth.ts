/**
 * Authentication hook for React Native
 * Example usage of the API service
 */
import { useState, useEffect } from 'react';
import { api } from '@/services/api';
import { User } from '@/types/api';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Check if user is logged in on mount
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      setLoading(true);
      const currentUser = await api.auth.getCurrentUser();
      setUser(currentUser);
      setError(null);
    } catch (err) {
      setUser(null);
      // User is not logged in
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      setLoading(true);
      setError(null);
      await api.auth.login(email, password);
      const currentUser = await api.auth.getCurrentUser();
      setUser(currentUser);
      return true;
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Login failed');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async (
    email: string,
    username: string,
    password: string,
    fullName?: string
  ) => {
    try {
      setLoading(true);
      setError(null);
      await api.auth.register({
        email,
        username,
        password,
        full_name: fullName,
      });
      // Auto-login after registration
      await login(email, password);
      return true;
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Registration failed');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setLoading(true);
      await api.auth.logout();
      setUser(null);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Logout failed');
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (data: {
    email?: string;
    username?: string;
    full_name?: string;
    password?: string;
  }) => {
    if (!user) return false;

    try {
      setLoading(true);
      setError(null);
      const updatedUser = await api.users.updateUser(user.id, data);
      setUser(updatedUser);
      return true;
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Update failed');
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    loading,
    error,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    updateProfile,
    checkAuth,
  };
}
