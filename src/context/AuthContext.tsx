'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import Cookies from 'js-cookie';

type AuthContextType = {
  isLoggedIn: boolean;
  role: string | null;
  token: string | null;
  login: (token: string, role: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [role, setRole] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const savedRole = Cookies.get('role');
    const savedToken = Cookies.get('token');
    if (savedRole && savedToken) {
      setRole(savedRole);
      setToken(savedToken);
    }
  }, []);

  const login = (newToken: string, newRole: string) => {
    Cookies.set('token', newToken);
    Cookies.set('role', newRole);
    setRole(newRole);
    setToken(newToken);
  };

  const logout = () => {
    Cookies.remove('token');
    Cookies.remove('role');
    setRole(null);
    setToken(null);
  };

  const isLoggedIn = !!token && !!role;

  return (
    <AuthContext.Provider value={{ isLoggedIn, role, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
