import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Vote, CheckCircle2, AlertCircle, LogOut, ShieldCheck, User, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenDevModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDevModal }) => {
  const { voter, logout } = useAuth();
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 glass-panel border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo Brand */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center shadow-glow group-hover:scale-105 transition-transform">
            <Vote className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent">
                PEMIRA 2026
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded">
                E-VOTING
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">Sistem Pemilihan Raya Digital</p>
          </div>
        </Link>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
          <Link
            to="/"
            className="px-3.5 py-2 text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors"
          >
            Beranda
          </Link>
          <Link
            to="/booth"
            className="px-3.5 py-2 text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors flex items-center gap-1.5"
          >
            <span>Bilik Suara</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          </Link>
          <Link
            to="/verify-receipt"
            className="px-3.5 py-2 text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors flex items-center gap-1.5"
          >
            <ShieldCheck className="w-4 h-4 text-indigo-400" />
            <span>Verifikasi Suara</span>
          </Link>
        </nav>

        {/* Right Session Status */}
        <div className="flex items-center gap-3">
          {voter ? (
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2.5 p-1.5 pl-3 bg-slate-900/80 hover:bg-slate-800/90 border border-slate-700/60 rounded-full transition-colors"
              >
                <div className="text-right hidden sm:block">
                  <div className="text-xs font-semibold text-white leading-tight">{voter.fullName}</div>
                  <div className="text-[10px] text-slate-400 font-mono">{voter.nim}</div>
                </div>
                {voter.hasVoted ? (
                  <span className="flex items-center gap-1 text-[11px] px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full font-medium">
                    <CheckCircle2 className="w-3 h-3" />
                    <span className="hidden sm:inline">Sudah Coblos</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-[11px] px-2 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-full font-medium">
                    <AlertCircle className="w-3 h-3" />
                    <span className="hidden sm:inline">Belum Coblos</span>
                  </span>
                )}
                <div className="w-8 h-8 rounded-full bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-indigo-300 font-bold text-xs">
                  {voter.fullName.charAt(0)}
                </div>
              </button>

              {/* Profile Dropdown */}
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-64 glass-panel rounded-2xl shadow-2xl p-3 border border-slate-700/80 animate-in fade-in zoom-in-95 duration-150">
                  <div className="p-2 border-b border-slate-800">
                    <div className="font-semibold text-sm text-white">{voter.fullName}</div>
                    <div className="text-xs text-slate-400 font-mono">{voter.email}</div>
                    <div className="text-[11px] text-indigo-400 mt-1">{voter.major}</div>
                  </div>
                  <div className="pt-2 flex flex-col gap-1">
                    <Link
                      to="/booth"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800 rounded-lg"
                    >
                      <Vote className="w-4 h-4 text-indigo-400" />
                      Masuk Bilik Suara
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setProfileOpen(false);
                        navigate('/');
                      }}
                      className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-rose-400 hover:bg-rose-500/10 rounded-lg w-full text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      Keluar Sesi
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              {onOpenDevModal && (
                <button
                  onClick={onOpenDevModal}
                  className="px-3 py-1.5 text-xs font-medium text-indigo-300 hover:text-white bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 rounded-lg transition-all flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Dev Simulasi</span>
                </button>
              )}
              <Link
                to="/booth"
                className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-glow transition-all flex items-center gap-1.5"
              >
                <User className="w-4 h-4" />
                <span>Masuk Bilik</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
