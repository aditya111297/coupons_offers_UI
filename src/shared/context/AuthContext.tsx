'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export interface User {
  id: string;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  avatar_url?: string;
  role?: string;
  is_staff?: boolean;
}

export interface ClickActivity {
  id: string;
  coupon_id: string;
  title: string;
  store_name: string;
  store_logo?: string;
  is_coupon: boolean;
  code?: string;
  discount?: string;
  clicked_at: string;
}

export interface UserStats {
  total_coupons_used: number;
  total_offers_used: number;
  total_clicks: number;
  total_savings: string;
  recent_clicks: ClickActivity[];
}

const DEFAULT_STATS: UserStats = {
  total_coupons_used: 0,
  total_offers_used: 0,
  total_clicks: 0,
  total_savings: '₹0',
  recent_clicks: [],
};

interface AuthContextType {
  user: User | null;
  token: string | null;
  stats: UserStats;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  loginWithGoogle: (credential: string) => Promise<{ success: boolean; error?: string; user?: User }>;
  loginWithOAuth: (
    provider: string,
    payload?: {
      email?: string;
      name?: string;
      phone?: string;
      uid?: string;
      avatar_url?: string;
      access_token?: string;
    }
  ) => Promise<{ success: boolean; error?: string; user?: User }>;
  sendOtp: (
    destination: string,
    channel?: 'whatsapp' | 'sms' | 'email'
  ) => Promise<{ success: boolean; error?: string; code_hint?: string; message?: string }>;
  verifyOtp: (
    destination: string,
    code: string,
    channel?: 'whatsapp' | 'sms' | 'email',
    name?: string
  ) => Promise<{ success: boolean; error?: string; user?: User }>;
  loginWithMagicLink: (email: string) => Promise<{ success: boolean; error?: string }>;
  loginWithDemo: () => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  recordClick: (payload: {
    coupon_id?: string;
    title?: string;
    store_name?: string;
    store_logo?: string;
    is_coupon?: boolean;
    code?: string;
    discount?: string;
  }) => Promise<void>;
  refreshStats: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  stats: DEFAULT_STATS,
  loading: true,
  login: async () => ({ success: false }),
  register: async () => ({ success: false }),
  loginWithGoogle: async () => ({ success: false }),
  loginWithOAuth: async () => ({ success: false }),
  sendOtp: async () => ({ success: false }),
  verifyOtp: async () => ({ success: false }),
  loginWithMagicLink: async () => ({ success: false }),
  loginWithDemo: async () => ({ success: false }),
  logout: () => {},
  recordClick: async () => {},
  refreshStats: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [stats, setStats] = useState<UserStats>(DEFAULT_STATS);
  const [loading, setLoading] = useState(true);

  const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';

  const refreshStats = useCallback(async (authToken?: string) => {
    const activeToken = authToken || token;
    try {
      const res = await fetch(`${BASE_URL}/auth/activity/stats`, {
        headers: activeToken ? { Authorization: `Bearer ${activeToken}` } : {},
      });
      if (res.ok) {
        const data = await res.json();
        if (data.stats) {
          setStats(data.stats);
        }
      }
    } catch (err) {
      console.warn('Failed to fetch user activity stats:', err);
    }
  }, [BASE_URL, token]);

  // Load user session on initial client mount
  useEffect(() => {
    try {
      const savedToken = localStorage.getItem('dealquest_token');
      const savedUser = localStorage.getItem('dealquest_user');
      if (savedToken && savedUser) {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        setToken(savedToken);
        refreshStats(savedToken);
      }
    } catch {
      // Ignore JSON parse errors
    } finally {
      setLoading(false);
    }
  }, [refreshStats]);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.detail || 'Invalid email or password' };
      }

      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('dealquest_token', data.token);
      localStorage.setItem('dealquest_user', JSON.stringify(data.user));

      await refreshStats(data.token);
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'Login request failed' };
    }
  };

  const register = async (name: string, email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch(`${BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), password }),
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.detail || 'Registration failed' };
      }

      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('dealquest_token', data.token);
      localStorage.setItem('dealquest_user', JSON.stringify(data.user));

      await refreshStats(data.token);
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'Registration request failed' };
    }
  };

  const loginWithGoogle = async (credential: string): Promise<{ success: boolean; error?: string; user?: User }> => {
    try {
      const res = await fetch(`${BASE_URL}/auth/google-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credential }),
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.detail || 'Google authentication failed' };
      }

      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('dealquest_token', data.token);
      localStorage.setItem('dealquest_user', JSON.stringify(data.user));

      await refreshStats(data.token);
      return { success: true, user: data.user };
    } catch (err: any) {
      return { success: false, error: err.message || 'Google authentication request failed' };
    }
  };

  const loginWithOAuth = async (
    provider: string,
    payload?: {
      email?: string;
      name?: string;
      phone?: string;
      uid?: string;
      avatar_url?: string;
      access_token?: string;
    }
  ): Promise<{ success: boolean; error?: string; user?: User }> => {
    try {
      const endpoint = `${BASE_URL}/auth/${provider}-login`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload || {}),
      }).catch(async () => {
        // Fallback to generic oauth-login route
        return fetch(`${BASE_URL}/auth/oauth-login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ provider, ...payload }),
        });
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.detail || `${provider} authentication failed` };
      }

      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('dealquest_token', data.token);
      localStorage.setItem('dealquest_user', JSON.stringify(data.user));

      await refreshStats(data.token);
      return { success: true, user: data.user };
    } catch (err: any) {
      return { success: false, error: err.message || `${provider} login failed` };
    }
  };

  const sendOtp = async (
    destination: string,
    channel: 'whatsapp' | 'sms' | 'email' = 'whatsapp'
  ): Promise<{ success: boolean; error?: string; code_hint?: string; message?: string }> => {
    try {
      const res = await fetch(`${BASE_URL}/auth/otp/send`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ destination: destination.trim(), channel }),
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.detail || 'Failed to send verification code' };
      }

      return {
        success: true,
        message: data.message,
        code_hint: data.code_hint,
      };
    } catch (err: any) {
      return { success: false, error: err.message || 'Failed to send OTP' };
    }
  };

  const verifyOtp = async (
    destination: string,
    code: string,
    channel: 'whatsapp' | 'sms' | 'email' = 'whatsapp',
    name?: string
  ): Promise<{ success: boolean; error?: string; user?: User }> => {
    try {
      const res = await fetch(`${BASE_URL}/auth/otp/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          destination: destination.trim(),
          code: code.trim(),
          channel,
          name: name?.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.detail || 'Invalid verification code' };
      }

      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('dealquest_token', data.token);
      localStorage.setItem('dealquest_user', JSON.stringify(data.user));

      await refreshStats(data.token);
      return { success: true, user: data.user };
    } catch (err: any) {
      return { success: false, error: err.message || 'Verification failed' };
    }
  };

  const loginWithMagicLink = async (email: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch(`${BASE_URL}/auth/magic-link`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.detail || 'Magic link generation failed' };
      }

      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('dealquest_token', data.token);
      localStorage.setItem('dealquest_user', JSON.stringify(data.user));

      await refreshStats(data.token);
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'Magic link request failed' };
    }
  };

  const loginWithDemo = async (): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch(`${BASE_URL}/auth/demo-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.detail || 'Demo login failed' };
      }

      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('dealquest_token', data.token);
      localStorage.setItem('dealquest_user', JSON.stringify(data.user));

      await refreshStats(data.token);
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'Demo login failed' };
    }
  };

  const logout = () => {
    if (token) {
      fetch(`${BASE_URL}/auth/logout`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
    }
    setUser(null);
    setToken(null);
    setStats(DEFAULT_STATS);
    localStorage.removeItem('dealquest_token');
    localStorage.removeItem('dealquest_user');
  };

  const recordClick = async (payload: {
    coupon_id?: string;
    title?: string;
    store_name?: string;
    store_logo?: string;
    is_coupon?: boolean;
    code?: string;
    discount?: string;
  }) => {
    // Optimistically update local stats immediately
    setStats((prev) => {
      const isCoupon = Boolean(payload.is_coupon);
      const newClicks = prev.total_clicks + 1;
      const newCoupons = isCoupon ? prev.total_coupons_used + 1 : prev.total_coupons_used;
      const newOffers = !isCoupon ? prev.total_offers_used + 1 : prev.total_offers_used;

      const newEntry: ClickActivity = {
        id: `clk_${Date.now()}`,
        coupon_id: payload.coupon_id || 'deal',
        title: payload.title || 'Special Deal',
        store_name: payload.store_name || 'Featured Store',
        store_logo: payload.store_logo,
        is_coupon: isCoupon,
        code: payload.code || '',
        discount: payload.discount || 'Deal Activated',
        clicked_at: new Date().toISOString(),
      };

      return {
        ...prev,
        total_clicks: newClicks,
        total_coupons_used: newCoupons,
        total_offers_used: newOffers,
        recent_clicks: [newEntry, ...prev.recent_clicks].slice(0, 30),
      };
    });

    // Sync to backend API
    try {
      await fetch(`${BASE_URL}/auth/activity/click`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.warn('Failed to record click activity to API:', err);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        stats,
        loading,
        login,
        register,
        loginWithGoogle,
        loginWithOAuth,
        sendOtp,
        verifyOtp,
        loginWithMagicLink,
        loginWithDemo,
        logout,
        recordClick,
        refreshStats,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

