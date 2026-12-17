import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

interface AdminAuthContextValue {
  token: string | null;
  adminId: string | null;
  isAuthenticated: boolean;
  authConfigured: boolean | null;
  envManaged: boolean;
  checkingStatus: boolean;
  refreshStatus: () => Promise<void>;
  loginWithCredentials: (adminId: string, password: string) => Promise<void>;
  setupFirstAdmin: (adminId: string, password: string) => Promise<void>;
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextValue>({
  token: null,
  adminId: null,
  isAuthenticated: false,
  authConfigured: null,
  envManaged: false,
  checkingStatus: true,
  refreshStatus: async () => {},
  loginWithCredentials: async () => {},
  setupFirstAdmin: async () => {},
  logout: () => {},
});

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Held strictly in React JS memory (never localStorage or sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [adminId, setAdminId] = useState<string | null>(null);
  const [authConfigured, setAuthConfigured] = useState<boolean | null>(null);
  const [envManaged, setEnvManaged] = useState(false);
  const [checkingStatus, setCheckingStatus] = useState(true);

  const refreshStatus = useCallback(async () => {
    setCheckingStatus(true);
    try {
      const res = await fetch('/api/admin/auth/status', { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as { configured: boolean; envManaged: boolean };
        setAuthConfigured(Boolean(data.configured));
        setEnvManaged(Boolean(data.envManaged));
      }
    } catch (err) {
      console.warn('Could not check admin auth status:', err);
    } finally {
      setCheckingStatus(false);
    }
  }, []);

  useEffect(() => {
    refreshStatus();
  }, [refreshStatus]);

  const loginWithCredentials = useCallback(async (id: string, password: string) => {
    const res = await fetch('/api/admin/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ adminId: id, password }),
    });
    const data = (await res.json()) as { token?: string; adminId?: string; error?: string };
    if (!res.ok || !data.token) {
      throw new Error(data.error || 'Invalid Admin ID or Password.');
    }
    setToken(data.token);
    setAdminId(data.adminId || id);
  }, []);

  const setupFirstAdmin = useCallback(async (id: string, password: string) => {
    const res = await fetch('/api/admin/auth/setup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ adminId: id, password }),
    });
    const data = (await res.json()) as { token?: string; adminId?: string; error?: string };
    if (!res.ok || !data.token) {
      if (res.status === 409) {
        await refreshStatus();
      }
      throw new Error(data.error || 'Could not configure admin account.');
    }
    setToken(data.token);
    setAdminId(data.adminId || id);
    setAuthConfigured(true);
  }, [refreshStatus]);

  const logout = useCallback(() => {
    setToken(null);
    setAdminId(null);
  }, []);

  return (
    <AdminAuthContext.Provider
      value={{
        token,
        adminId,
        isAuthenticated: Boolean(token),
        authConfigured,
        envManaged,
        checkingStatus,
        refreshStatus,
        loginWithCredentials,
        setupFirstAdmin,
        logout,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export function useAdminAuth() {
  return useContext(AdminAuthContext);
}
