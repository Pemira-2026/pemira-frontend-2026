import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Vote, Shield, KeyRound, Sparkles, ArrowRight, CheckCircle, Clock } from 'lucide-react';

interface HomePageProps {
  onOpenDevModal?: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenDevModal }) => {
  const { voter } = useAuth();
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 28, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative overflow-hidden pb-16">
      {/* Background Decorative Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-indigo-600/15 via-indigo-900/5 to-transparent blur-3xl pointer-events-none -z-10" />

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-6 animate-pulse">
          <Sparkles className="w-3.5 h-3.5" />
          <span>PEMIRA DIGITAL KAMPUS 2026 RESMI BERLANGSUNG</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Gunakan Hak Suaramu. <br />
          <span className="bg-gradient-to-r from-indigo-400 via-indigo-300 to-teal-300 bg-clip-text text-transparent">
            Aman, Rahasia & Terverifikasi Kriptografis.
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Sistem e-voting generasi baru berstandar <strong className="text-slate-200">Zero-Linkability</strong>.
          Pilihan Anda dijamin 100% anonim dan tidak dapat dilacak oleh siapa pun, termasuk administrator sistem.
        </p>

        {/* Live Countdown Card */}
        <div className="mt-10 max-w-md mx-auto glass-card rounded-2xl p-4 border border-indigo-500/20 shadow-glow">
          <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2">
            <Clock className="w-4 h-4" />
            <span>Sisa Waktu Pemilihan Hari Ini</span>
          </div>
          <div className="flex items-center justify-center gap-4 text-white">
            <div className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-indigo-300">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="text-[10px] text-slate-400 uppercase">Jam</span>
            </div>
            <span className="text-2xl font-mono text-slate-600">:</span>
            <div className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-indigo-300">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="text-[10px] text-slate-400 uppercase">Menit</span>
            </div>
            <span className="text-2xl font-mono text-slate-600">:</span>
            <div className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-indigo-300">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
              <span className="text-[10px] text-slate-400 uppercase">Detik</span>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/booth"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-base shadow-glow transition-all flex items-center justify-center gap-2 group"
          >
            <Vote className="w-5 h-5" />
            <span>{voter?.hasVoted ? 'Lihat Bukti Coblos' : 'Masuk ke Bilik Suara'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          {onOpenDevModal && !voter && (
            <button
              onClick={onOpenDevModal}
              className="w-full sm:w-auto px-6 py-4 rounded-2xl glass-card text-indigo-300 hover:text-white hover:bg-slate-800 font-semibold text-sm transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span>Coba Simulasi Akun (Dev)</span>
            </button>
          )}

          <Link
            to="/verify-receipt"
            className="w-full sm:w-auto px-6 py-4 rounded-2xl glass-card text-slate-300 hover:text-white hover:bg-slate-800 font-semibold text-sm transition-all flex items-center justify-center gap-2"
          >
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>Cek Validitas Bukti Suara</span>
          </Link>
        </div>
      </section>

      {/* 3 Pillars of Security & Luber Jurdil */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Prinsip Asas Luber & Jurdil Digital</h2>
          <p className="mt-2 text-sm text-slate-400">Teknologi kriptografi yang menjamin transparansi tanpa mengorbankan privasi</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card glass-card-hover p-6 rounded-3xl">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-4">
              <KeyRound className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Zero-Linkability Mutlak</h3>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              Tabel pemilih dan kotak suara dipisah total tanpa relasi Foreign Key. Pilihan paslon Anda tidak dapat dihubungkan ke identitas Anda oleh siapa pun.
            </p>
          </div>

          <div className="glass-card glass-card-hover p-6 rounded-3xl">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Tanda Terima Kriptografis</h3>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              Setelah mencoblos, Anda memperoleh token HMAC-SHA256 digital sebagai bukti sah bahwa hak suara Anda telah masuk ke kotak suara tanpa membuka siapa paslon pilihan Anda.
            </p>
          </div>

          <div className="glass-card glass-card-hover p-6 rounded-3xl">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-4">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Anti-Coblos Ganda Atomik</h3>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              Dilindungi penguncian terdistribusi Redis dan transaksi basis data atomik. Satu akun hanya diizinkan mencoblos tepat 1 kali dalam jendela pemilihan.
            </p>
          </div>
        </div>
      </section>

      {/* 4 Steps How to Vote */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-slate-800">
          <h2 className="text-xl sm:text-2xl font-bold text-white text-center mb-8">
            Alur 4 Langkah Pencoblosan
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-xl bg-indigo-600/30 text-indigo-400 border border-indigo-500/30 font-bold flex items-center justify-center shrink-0">
                1
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">Autentikasi SSO Kampus</h4>
                <p className="text-xs text-slate-400 mt-1">Masuk dengan akun Google resmi mahasiswa untuk mencocokkan identitas pada DPT.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-xl bg-indigo-600/30 text-indigo-400 border border-indigo-500/30 font-bold flex items-center justify-center shrink-0">
                2
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">Pilih Pasangan Calon</h4>
                <p className="text-xs text-slate-400 mt-1">Tinjau visi, misi, dan program kerja, lalu tentukan pilihan paslon untuk BEM, MPM, & HMJ.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-xl bg-indigo-600/30 text-indigo-400 border border-indigo-500/30 font-bold flex items-center justify-center shrink-0">
                3
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">Verifikasi Manusia (Turnstile)</h4>
                <p className="text-xs text-slate-400 mt-1">Selesaikan verifikasi bot untuk menjamin keamanan dari serangan skrip otomatis.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-xl bg-indigo-600/30 text-indigo-400 border border-indigo-500/30 font-bold flex items-center justify-center shrink-0">
                4
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">Simpan Tanda Terima</h4>
                <p className="text-xs text-slate-400 mt-1">Unduh atau simpan token tanda terima digital Anda sebagai bukti resmi keikutsertaan.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
