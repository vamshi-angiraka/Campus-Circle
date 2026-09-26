import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getAccessToken, setAccessToken, clearAccessToken } from '../utils/storage';
import { getCurrentUser } from '../services/userService';
import * as authService from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => getAccessToken());
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(getAccessToken()));

  const refreshCurrentUser = useCallback(async () => {
    if (!getAccessToken()) {
      setCurrentUser(null);
      return null;
    }
    try {
      const user = await getCurrentUser();
      setCurrentUser(user);
      return user;
    } catch {
      // api.js interceptor already handles 401 (clears token + redirects);
      // any other failure just means we don't have a profile to show yet.
      setCurrentUser(null);
      return null;
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    if (token) {
      setLoading(true);
      refreshCurrentUser().finally(() => {
        if (!cancelled) setLoading(false);
      });
    } else {
      setLoading(false);
    }
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = useCallback((accessToken) => {
    setAccessToken(accessToken);
    setToken(accessToken);
  }, []);

  const logout = useCallback(async () => {
    try {
      if (getAccessToken()) await authService.logout();
    } catch {
      // best-effort: proceed to clear local state regardless of server result
    } finally {
      clearAccessToken();
      setToken(null);
      setCurrentUser(null);
    }
  }, []);

  const value = useMemo(
    () => ({
      token,
      isAuthenticated: Boolean(token),
      currentUser,
      loading,
      login,
      logout,
      refreshCurrentUser,
    }),
    [token, currentUser, loading, login, logout, refreshCurrentUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
