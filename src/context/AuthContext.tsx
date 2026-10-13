import React, { createContext, useContext, useState, useEffect } from 'react';
import type { VoterProfile } from '../types';
import { api } from '../services/api';

interface AuthContextType {
  voter: VoterProfile | null;
  token: string | null;
  isLoading: boolean;
  loginWithToken: (token: string) => Promise<void>;
  devLogin: (payload: { email: string; nim: string; name: string; major: string }) => Promise<void>;
  logout: () => void;
  refreshVoter: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [voter, setVoter] = useState<VoterProfile | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('pemira_voter_token'));
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchProfile = async () => {
    try {
      const profile = await api.getMe();
      setVoter(profile);
    } catch {
      localStorage.removeItem('pemira_voter_token');
      setToken(null);
      setVoter(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchProfile();
    } else {
      setIsLoading(false);
    }
  }, [token]);

  const loginWithToken = async (newToken: string) => {
    localStorage.setItem('pemira_voter_token', newToken);
    setToken(newToken);
    setIsLoading(true);
    await fetchProfile();
  };

  const devLogin = async (payload: { email: string; nim: string; name: string; major: string }) => {
    setIsLoading(true);
    try {
      const res = await api.mockLogin(payload);
      localStorage.setItem('pemira_voter_token', res.token);
      setToken(res.token);
      setVoter(res.voter);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('pemira_voter_token');
    localStorage.removeItem('pemira_last_receipt');
    setToken(null);
    setVoter(null);
  };

  const refreshVoter = async () => {
    if (token) {
      await fetchProfile();
    }
  };

  return (
    <AuthContext.Provider
      value={{
        voter,
        token,
        isLoading,
        loginWithToken,
        devLogin,
        logout,
        refreshVoter,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
