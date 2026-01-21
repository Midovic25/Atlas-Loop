import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  type: 'buyer' | 'seller' | 'transporter';
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, type: User['type']) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string) => {
    // Simulate login - in production, this would call an API
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setUser({
      id: '1',
      name: email.split('@')[0],
      email,
      type: 'buyer',
    });
  };

  const register = async (name: string, email: string, password: string, type: User['type']) => {
    // Simulate registration - in production, this would call an API
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setUser({
      id: '1',
      name,
      email,
      type,
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
