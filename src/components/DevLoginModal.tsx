import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { X, Sparkles, UserCheck, Shield } from 'lucide-react';

interface DevLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const SAMPLE_STUDENTS = [
  {
    name: 'Andi Pratama',
    nim: '13523001',
    email: '13523001@stu.pnj.ac.id',
    major: 'Teknik Informatika dan Komputer',
  },
  {
    name: 'Bella Safitri',
    nim: '13523002',
    email: '13523002@stu.pnj.ac.id',
    major: 'Teknik Elektro',
  },
  {
    name: 'Citra Kirana',
    nim: '13523003',
    email: '13523003@stu.pnj.ac.id',
    major: 'Akuntansi',
  },
];

export const DevLoginModal: React.FC<DevLoginModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { devLogin } = useAuth();
  const [email, setEmail] = useState(SAMPLE_STUDENTS[0].email);
  const [nim, setNim] = useState(SAMPLE_STUDENTS[0].nim);
  const [name, setName] = useState(SAMPLE_STUDENTS[0].name);
  const [major, setMajor] = useState(SAMPLE_STUDENTS[0].major);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSelectSample = (sample: typeof SAMPLE_STUDENTS[0]) => {
    setEmail(sample.email);
    setNim(sample.nim);
    setName(sample.name);
    setMajor(sample.major);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await devLogin({ email, nim, name, major });
      onClose();
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setError(err.message || 'Gagal login simulasi dev');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg glass-panel rounded-3xl border border-indigo-500/30 shadow-2xl p-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Dev Simulation Login</h3>
              <p className="text-xs text-slate-400">Uji coba bilik suara instan tanpa Google OAuth</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="mt-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs">
            {error}
          </div>
        )}

        {/* Quick Sample Selector */}
        <div className="mt-4">
          <label className="text-xs font-semibold text-slate-300 block mb-2">Pilih Akun Sampel DPT Cepat:</label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {SAMPLE_STUDENTS.map((s) => (
              <button
                key={s.nim}
                type="button"
                onClick={() => handleSelectSample(s)}
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  nim === s.nim
                    ? 'bg-indigo-600/20 border-indigo-500 text-white'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <div className="text-xs font-bold truncate">{s.name}</div>
                <div className="text-[10px] text-indigo-400 font-mono mt-0.5">{s.nim}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Custom Form */}
        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div>
            <label className="text-xs font-medium text-slate-400 block mb-1">Nama Mahasiswa</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">NIM</label>
              <input
                type="text"
                value={nim}
                onChange={(e) => setNim(e.target.value)}
                required
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">Jurusan</label>
              <input
                type="text"
                value={major}
                onChange={(e) => setMajor(e.target.value)}
                required
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-400 block mb-1">Email Kampus</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="pt-3">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-sm rounded-xl shadow-glow transition-all flex items-center justify-center gap-2"
            >
              <UserCheck className="w-4 h-4" />
              <span>{loading ? 'Menghubungkan...' : 'Masuk Sesi Simulasi'}</span>
            </button>
          </div>
        </form>

        <div className="mt-4 p-2.5 rounded-xl bg-slate-900/40 border border-slate-800 text-[11px] text-slate-500 flex items-center gap-2">
          <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Simulasi ini menggunakan algoritma Zero-Linkability yang sama dengan produksi.</span>
        </div>
      </div>
    </div>
  );
};
