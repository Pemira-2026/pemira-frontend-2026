import React, { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const AuthCallbackPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { loginWithToken } = useAuth();

  useEffect(() => {
    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
    const token = hashParams.get('token') || searchParams.get('token');
    if (token) {
      window.history.replaceState(null, '', '/auth/callback');
      loginWithToken(token).then(() => {
        navigate('/booth');
      });
    } else {
      navigate('/');
    }
  }, [searchParams, loginWithToken, navigate]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center" role="status" aria-live="polite">
      <div className="w-12 h-12 rounded-2xl border-4 border-teal border-t-transparent animate-spin mb-4" />
      <p className="text-sm font-semibold text-muted">Menyinkronkan sesi login SSO kampus...</p>
    </div>
  );
};
