import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { ShieldCheck, Search, CheckCircle2, AlertCircle, ArrowLeft } from 'lucide-react';

export const VerifyReceiptPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [code, setCode] = useState(searchParams.get('code') || '');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ valid: boolean; receipt: string; status: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initialCode = searchParams.get('code');
    if (initialCode) {
      verifyCode(initialCode);
    }
  }, [searchParams]);

  const verifyCode = async (tokenCode: string) => {
    if (!tokenCode.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await api.verifyReceipt(tokenCode.trim());
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Token tidak valid atau tidak ditemukan di basis data.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    verifyCode(code);
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-16">
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </Link>
      </div>

      <div className="glass-panel rounded-3xl border border-indigo-500/30 p-6 sm:p-8 shadow-2xl">
        <div className="w-14 h-14 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 mx-auto flex items-center justify-center mb-4">
          <ShieldCheck className="w-7 h-7" />
        </div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-white text-center">
          Verifikasi Keabsahan Tanda Terima
        </h1>
        <p className="text-xs text-slate-400 text-center mt-2">
          Masukkan token bukti suara Anda untuk memverifikasi bahwa suara Anda tercatat sah di kotak suara digital.
        </p>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="mt-6">
          <div className="relative">
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Contoh: VOTE-RCPT-A79B3E8C12FA90B1-..."
              required
              className="w-full px-4 py-3.5 pr-12 rounded-2xl bg-slate-900 border border-slate-700 text-sm text-white code-font placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              disabled={loading}
              className="absolute right-2 top-2 p-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-3 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-sm shadow-glow transition-all"
          >
            {loading ? 'Memverifikasi...' : 'Cek Status Tanda Terima'}
          </button>
        </form>

        {/* Result Display */}
        {result && (
          <div className="mt-6 p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 animate-in fade-in">
            <div className="flex items-center gap-2.5 text-emerald-400 font-bold text-sm">
              <CheckCircle2 className="w-5 h-5" />
              <span>STATUS: SUARA SAH TERVERIFIKASI</span>
            </div>
            <p className="mt-2 text-xs text-slate-300 leading-relaxed">{result.status}</p>
            <div className="mt-3 p-2.5 rounded-xl bg-navy-950/80 border border-slate-800 text-xs code-font text-emerald-300 break-all">
              {result.receipt}
            </div>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="mt-6 p-5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <strong className="block font-bold">Verifikasi Gagal</strong>
              <span>{error}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
