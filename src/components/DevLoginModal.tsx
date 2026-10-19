import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { X, Sparkles, UserCheck } from 'lucide-react';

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-3xl border-4 border-[#1e293b] shadow-[8px_8px_0px_0px_#1e293b] p-6 text-[#173059]">
        <div className="flex items-center justify-between pb-4 border-b-2 border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#0c7a87] text-white border-2 border-[#1e293b] shadow-[1px_1px_0px_0px_#1e293b]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-[#173059]">Dev Simulation Login</h3>
              <p className="text-xs text-slate-500 font-medium">Uji coba pion pemilih instan tanpa Google OAuth</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-500 hover:text-black hover:bg-slate-100 rounded-xl border border-slate-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="mt-4 p-3 rounded-xl bg-rose-50 border-2 border-rose-300 text-rose-700 text-xs font-bold">
            {error}
          </div>
        )}

        {/* Quick Sample Selector */}
        <div className="mt-4">
          <label className="text-xs font-black text-slate-700 block mb-2 uppercase tracking-wider">
            Pilih Pion Mahasiswa Sampel (DPT):
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {SAMPLE_STUDENTS.map((s) => (
              <button
                key={s.nim}
                type="button"
                onClick={() => handleSelectSample(s)}
                className={`p-2.5 rounded-xl border-2 text-left transition-all ${
                  nim === s.nim
                    ? 'bg-amber-100 border-[#1e293b] shadow-[2px_2px_0px_0px_#1e293b] font-bold'
                    : 'bg-slate-50 border-slate-300 text-slate-600 hover:border-slate-500'
                }`}
              >
                <div className="text-xs font-black text-[#173059] truncate">{s.name}</div>
                <div className="text-[10px] text-[#0c7a87] font-mono font-bold mt-0.5">{s.nim}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Custom Form */}
        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">Nama Mahasiswa</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border-2 border-slate-300 text-sm text-slate-800 font-semibold focus:outline-none focus:border-[#173059]"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">NIM</label>
              <input
                type="text"
                value={nim}
                onChange={(e) => setNim(e.target.value)}
                required
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border-2 border-slate-300 text-sm text-slate-800 font-mono font-semibold focus:outline-none focus:border-[#173059]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Jurusan</label>
              <input
                type="text"
                value={major}
                onChange={(e) => setMajor(e.target.value)}
                required
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border-2 border-slate-300 text-sm text-slate-800 font-semibold focus:outline-none focus:border-[#173059]"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">Email Kampus (@stu.pnj.ac.id)</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border-2 border-slate-300 text-sm text-slate-800 font-mono font-semibold focus:outline-none focus:border-[#173059]"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border-2 border-slate-300 text-xs font-bold text-slate-600 hover:bg-slate-100"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 rounded-xl bg-[#173059] hover:bg-[#1f3f73] text-white text-xs font-black border-2 border-[#1e293b] shadow-[2px_2px_0px_0px_#1e293b] flex items-center gap-1.5 active:translate-x-0.5 active:translate-y-0.5"
            >
              <UserCheck className="w-4 h-4" />
              <span>{loading ? 'Memproses...' : 'Aktifkan Pion Pemilih'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
