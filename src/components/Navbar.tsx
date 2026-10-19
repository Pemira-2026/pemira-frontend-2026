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
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-4 border-[#212e5d] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        
        {/* Logo Brand: PEMIRA IKM PNJ */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-xl bg-[#00828a] border-2 border-[#212e5d] flex items-center justify-center shadow-[2px_2px_0px_0px_#212e5d] group-hover:rotate-6 transition-transform relative">
            <Vote className="w-6 h-6 text-white" />
            <span className="w-2 h-2 bg-[#9f5550] rounded-full absolute -top-1 -right-1 border border-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-anton text-2xl tracking-wide text-[#212e5d]">
                PEMIRA 2026
              </span>
            </div>
            <p className="text-[11px] text-[#57607e] font-bold tracking-wide">IKM POLITEKNIK NEGERI JAKARTA</p>
          </div>
        </Link>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-2 text-sm font-bold">
          <Link
            to="/"
            className="px-4 py-2 text-[#57607e] hover:text-[#212e5d] hover:bg-slate-100 rounded-xl transition-all"
          >
            Papan Utama
          </Link>
          <Link
            to="/booth"
            className="px-4 py-2 bg-[#efefef] hover:bg-white text-[#212e5d] border-2 border-[#212e5d] rounded-xl shadow-[2px_2px_0px_0px_#212e5d] transition-all flex items-center gap-1.5"
          >
            <span>Bilik Suara</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          </Link>
          <Link
            to="/verify-receipt"
            className="px-4 py-2 text-[#57607e] hover:text-[#212e5d] hover:bg-slate-100 rounded-xl transition-all flex items-center gap-1.5"
          >
            <ShieldCheck className="w-4 h-4 text-[#00828a]" />
            <span>Verifikasi Suara</span>
          </Link>
        </nav>

        {/* Right Session Status */}
        <div className="flex items-center gap-3">
          {voter ? (
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2.5 p-1.5 pl-3.5 bg-white hover:bg-slate-50 border-2 border-[#212e5d] rounded-full shadow-[2px_2px_0px_0px_#212e5d] transition-all"
              >
                <div className="text-right hidden sm:block">
                  <div className="text-xs font-black text-[#212e5d] leading-tight">{voter.fullName}</div>
                  <div className="text-[10px] text-[#57607e] font-mono font-bold">{voter.nim}</div>
                </div>
                {voter.hasVoted ? (
                  <span className="flex items-center gap-1 text-[11px] px-2 py-0.5 bg-emerald-100 text-emerald-800 border border-emerald-400 rounded-full font-bold">
                    <CheckCircle2 className="w-3 h-3" />
                    <span className="hidden sm:inline">Sudah Coblos</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-[11px] px-2 py-0.5 bg-amber-100 text-amber-800 border border-amber-400 rounded-full font-bold">
                    <AlertCircle className="w-3 h-3" />
                    <span className="hidden sm:inline">Pion Aktif</span>
                  </span>
                )}
                <div className="w-8 h-8 rounded-full bg-[#212e5d] border-2 border-white flex items-center justify-center text-white font-black text-xs shadow-inner">
                  {voter.fullName.charAt(0)}
                </div>
              </button>

              {/* Profile Dropdown */}
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-[4px_4px_0px_0px_#212e5d] p-3 border-3 border-[#212e5d] animate-in fade-in zoom-in-95 duration-150 z-50">
                  <div className="p-2 border-b-2 border-slate-200">
                    <div className="font-extrabold text-sm text-[#212e5d]">{voter.fullName}</div>
                    <div className="text-xs text-[#57607e] font-mono">{voter.email}</div>
                    <div className="text-[11px] font-bold text-[#00828a] mt-1">{voter.major}</div>
                  </div>
                  <div className="pt-2 flex flex-col gap-1">
                    <Link
                      to="/booth"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-[#212e5d] hover:bg-slate-100 rounded-lg"
                    >
                      <Vote className="w-4 h-4 text-[#00828a]" />
                      Masuk Bilik Suara
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setProfileOpen(false);
                        navigate('/');
                      }}
                      className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-[#9f5550] hover:bg-rose-50 rounded-lg w-full text-left"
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
                  className="px-3 py-2 text-xs font-black text-[#212e5d] hover:text-black bg-white hover:bg-slate-100 border-2 border-[#212e5d] rounded-xl shadow-[2px_2px_0px_0px_#212e5d] transition-all flex items-center gap-1.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#dca92b]" />
                  <span>Dev Simulasi</span>
                </button>
              )}
              <Link
                to="/booth"
                className="px-4 py-2 text-xs sm:text-sm font-bebas text-base tracking-wider text-white bg-[#212e5d] hover:bg-[#232f64] border-2 border-[#212e5d] rounded-xl shadow-[3px_3px_0px_0px_#212e5d] transition-all flex items-center gap-1.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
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
