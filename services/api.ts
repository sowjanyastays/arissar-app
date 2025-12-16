/**
 * API Service Configuration
 * Handles all HTTP requests to the backend API with authentication
 */
import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import * as SecureStore from 'expo-secure-store';

// API Configuration
const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

// Token storage keys
const ACCESS_TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';

/**
 * Secure token storage using Expo SecureStore
 */
export const TokenStorage = {
  async setTokens(accessToken: string, refreshToken: string): Promise<void> {
    await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, accessToken);
    await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, refreshToken);
  },

  async getAccessToken(): Promise<string | null> {
    return await SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
  },

  async getRefreshToken(): Promise<string | null> {
    return await SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
  },

  async clearTokens(): Promise<void> {
    await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
    await SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY);
  },
};

/**
 * Create axios instance with default configuration
 */
const apiClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request interceptor to add authentication token
 */
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const token = await TokenStorage.getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response interceptor to handle token refresh
 */
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value?: unknown) => void;
  reject: (reason?: unknown) => void;
}> = [];

const processQueue = (error: Error | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve();
    }
  });
  failedQueue = [];
};

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then(() => {
            return apiClient(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = await TokenStorage.getRefreshToken();

      if (!refreshToken) {
        await TokenStorage.clearTokens();
        isRefreshing = false;
        return Promise.reject(error);
      }

      try {
        const response = await axios.post(`${API_URL}/auth/refresh`, null, {
          headers: {
            Authorization: `Bearer ${refreshToken}`,
          },
        });

        const { access_token, refresh_token } = response.data;
        await TokenStorage.setTokens(access_token, refresh_token);

        processQueue();
        isRefreshing = false;

        return apiClient(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError as Error);
        await TokenStorage.clearTokens();
        isRefreshing = false;
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

/**
 * API Service with typed methods
 */
export const api = {
  // Authentication
  auth: {
    async register(data: {
      email: string;
      username: string;
      password: string;
      full_name?: string;
    }) {
      const response = await apiClient.post('/auth/register', data);
      return response.data;
    },

    async login(email: string, password: string) {
      const response = await apiClient.post('/auth/login', { email, password });
      const { access_token, refresh_token } = response.data;
      await TokenStorage.setTokens(access_token, refresh_token);
      return response.data;
    },

    async logout() {
      await TokenStorage.clearTokens();
    },

    async getCurrentUser() {
      const response = await apiClient.get('/auth/me');
      return response.data;
    },

    async refreshToken() {
      const response = await apiClient.post('/auth/refresh');
      const { access_token, refresh_token } = response.data;
      await TokenStorage.setTokens(access_token, refresh_token);
      return response.data;
    },
  },

  // Users
  users: {
    async getUser(userId: number) {
      const response = await apiClient.get(`/users/${userId}`);
      return response.data;
    },

    async updateUser(
      userId: number,
      data: {
        email?: string;
        username?: string;
        full_name?: string;
        password?: string;
      }
    ) {
      const response = await apiClient.put(`/users/${userId}`, data);
      return response.data;
    },

    async deleteUser(userId: number) {
      const response = await apiClient.delete(`/users/${userId}`);
      return response.data;
    },
  },
};

export default apiClient;
