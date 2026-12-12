import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Vote,
  CheckCircle2,
  AlertCircle,
  LogOut,
  ShieldCheck,
  User,
  Sparkles,
  Menu,
  X,
} from 'lucide-react';
import { Badge } from './ui';

interface NavbarProps {
  onOpenDevModal?: () => void;
}

const NAV_ITEMS = [
  { to: '/', label: 'Papan Utama' },
  { to: '/booth', label: 'Bilik Suara', live: true },
  { to: '/verify-receipt', label: 'Verifikasi Suara', icon: ShieldCheck },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenDevModal }) => {
  const { voter, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  // Tutup dropdown saat klik di luar atau tekan Escape
  useEffect(() => {
    if (!profileOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setProfileOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [profileOpen]);

  const isActive = (to: string) => location.pathname === to;

  const navLinkClass = (to: string) =>
    [
      'px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5',
      isActive(to)
        ? 'bg-paper text-ink border-2 border-ink shadow-board-xs'
        : 'text-muted hover:text-ink hover:bg-mist',
    ].join(' ');

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-4 border-ink shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-3">
        {/* Logo Brand: PEMIRA IKM PNJ */}
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <img
            src="https://i.imgur.com/q7A3B9A.jpeg"
            alt="Logo PEMIRA 2026"
            referrerPolicy="no-referrer"
            className="w-11 h-11 sm:w-12 sm:h-12 object-contain rounded-xl group-hover:scale-105 transition-transform shrink-0"
          />
          <div>
            <span className="font-anton text-xl sm:text-2xl tracking-wide text-ink block leading-none">
              PEMIRA 2026
            </span>
            <p className="text-[10px] sm:text-[11px] text-muted font-bold tracking-wide mt-0.5">
              IKM POLITEKNIK NEGERI JAKARTA
            </p>
          </div>
        </Link>

        {/* Navigasi desktop */}
        <nav className="hidden md:flex items-center gap-2 text-sm">
          {NAV_ITEMS.map((item) => (
            <Link key={item.to} to={item.to} className={navLinkClass(item.to)}>
              {item.icon && <item.icon className="w-4 h-4 text-teal" />}
              <span>{item.label}</span>
              {item.live && (
                <span className="w-2 h-2 rounded-full bg-success animate-pulse" aria-hidden="true" />
              )}
            </Link>
          ))}
        </nav>

        {/* Status sesi */}
        <div className="flex items-center gap-2 sm:gap-3">
          {voter ? (
            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((prev) => !prev)}
                aria-expanded={profileOpen}
                aria-haspopup="menu"
                className="flex items-center gap-2.5 p-1.5 pl-3.5 bg-white hover:bg-paper-2 border-2 border-ink rounded-full shadow-board-xs transition-all"
              >
                <div className="text-right hidden sm:block">
                  <div className="text-xs font-black text-ink leading-tight">{voter.fullName}</div>
                  <div className="text-[10px] text-muted font-mono font-bold">{voter.nim}</div>
                </div>

                {voter.hasVoted ? (
                  <Badge tone="success" icon={<CheckCircle2 className="w-3 h-3" />}>
                    <span className="hidden sm:inline">Sudah Coblos</span>
                    <span className="sm:hidden">Coblos</span>
                  </Badge>
                ) : (
                  <Badge tone="warn" icon={<AlertCircle className="w-3 h-3" />}>
                    <span className="hidden sm:inline">Pion Aktif</span>
                    <span className="sm:hidden">Aktif</span>
                  </Badge>
                )}

                <span className="w-8 h-8 rounded-full bg-ink border-2 border-white flex items-center justify-center text-white font-black text-xs">
                  {voter.fullName.charAt(0)}
                </span>
              </button>

              {/* Dropdown profil */}
              {profileOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-board p-3 border-3 border-ink z-50"
                >
                  <div className="p-2 border-b-2 border-line-light">
                    <div className="font-extrabold text-sm text-ink">{voter.fullName}</div>
                    <div className="text-xs text-muted font-mono break-all">{voter.email}</div>
                    <div className="text-[11px] font-bold text-teal mt-1">{voter.major}</div>
                  </div>
                  <div className="pt-2 flex flex-col gap-1">
                    <Link
                      to="/booth"
                      role="menuitem"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-ink hover:bg-mist rounded-lg"
                    >
                      <Vote className="w-4 h-4 text-teal" />
                      Masuk Bilik Suara
                    </Link>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        logout();
                        setProfileOpen(false);
                        navigate('/');
                      }}
                      className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-clay hover:bg-danger-soft rounded-lg w-full text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      Keluar Sesi
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              {onOpenDevModal && (
                <button
                  type="button"
                  onClick={onOpenDevModal}
                  className="px-3 py-2 text-xs font-black text-ink bg-white hover:bg-mist border-2 border-ink rounded-xl shadow-board-xs transition-all flex items-center gap-1.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                >
                  <Sparkles className="w-3.5 h-3.5 text-gold" />
                  <span>Dev Simulasi</span>
                </button>
              )}
              <Link
                to="/booth"
                className="px-4 py-2 text-sm font-bebas text-base tracking-wider text-white bg-ink hover:bg-ink-deep border-2 border-ink rounded-xl shadow-board-sm transition-all flex items-center gap-1.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
              >
                <User className="w-4 h-4" />
                <span>Masuk Bilik</span>
              </Link>
            </div>
          )}

          {/* Tombol menu mobile */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="md:hidden p-2.5 bg-white border-2 border-ink rounded-xl shadow-board-xs text-ink"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {mobileOpen && (
        <div className="md:hidden border-t-2 border-line bg-paper-2 px-4 py-4 space-y-2 shadow-board">
          <nav className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={navLinkClass(item.to)}
              >
                {item.icon && <item.icon className="w-4 h-4 text-teal" />}
                <span>{item.label}</span>
                {item.live && (
                  <span className="w-2 h-2 rounded-full bg-success animate-pulse" aria-hidden="true" />
                )}
              </Link>
            ))}
          </nav>

          <div className="pt-3 mt-2 border-t-2 border-line-light space-y-2">
            {voter ? (
              <div className="flex items-center gap-3 px-1">
                <span className="w-9 h-9 rounded-full bg-ink text-white font-black flex items-center justify-center text-sm">
                  {voter.fullName.charAt(0)}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-black text-ink truncate">{voter.fullName}</div>
                  <div className="text-[11px] text-muted font-mono">{voter.nim}</div>
                </div>
              </div>
            ) : (
              <Link
                to="/booth"
                onClick={() => setMobileOpen(false)}
                className="w-full py-3 text-sm font-bebas text-base tracking-wider text-white bg-ink border-2 border-ink rounded-xl shadow-board-sm flex items-center justify-center gap-2"
              >
                <User className="w-4 h-4" />
                <span>Masuk Bilik Suara</span>
              </Link>
            )}

            {onOpenDevModal && !voter && (
              <button
                type="button"
                onClick={onOpenDevModal}
                className="w-full py-2.5 text-xs font-black text-ink bg-white border-2 border-ink rounded-xl shadow-board-xs flex items-center justify-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-gold" />
                <span>Dev Simulasi</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
