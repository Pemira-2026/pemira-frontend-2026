import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { ShieldCheck, Search, CheckCircle2, AlertCircle, ArrowLeft } from 'lucide-react';

export const VerifyReceiptPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [code, setCode] = useState(searchParams.get('code') || '');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ valid: boolean; receipt: string; status: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const verifyCode = useCallback(async (tokenCode: string) => {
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
  }, []);

  useEffect(() => {
    const initialCode = searchParams.get('code');
    if (initialCode) {
      verifyCode(initialCode);
    }
  }, [searchParams, verifyCode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    verifyCode(code);
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-14">
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-black text-[#173059] hover:text-[#0c7a87] transition-colors bg-white px-3 py-1.5 rounded-lg border-2 border-[#1e293b] shadow-[2px_2px_0px_0px_#1e293b]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Papan Utama</span>
        </Link>
      </div>

      <div className="bg-white rounded-3xl border-4 border-[#1e293b] p-6 sm:p-8 shadow-[6px_6px_0px_0px_#1e293b] text-[#173059]">
        <div className="w-14 h-14 rounded-2xl bg-[#0c7a87] border-2 border-[#1e293b] text-white mx-auto flex items-center justify-center mb-4 shadow-[2px_2px_0px_0px_#1e293b]">
          <ShieldCheck className="w-8 h-8" />
        </div>
        
        <h1 className="text-xl sm:text-2xl font-black text-[#173059] text-center">
          Verifikasi Bukti Tanda Terima Suara
        </h1>
        <p className="text-xs text-slate-600 text-center mt-2 font-medium">
          Masukkan token bukti suara HMAC Anda untuk memvalidasi bahwa hak suara Anda telah resmi masuk ke kotak suara digital.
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
              className="w-full px-4 py-3.5 pr-12 rounded-2xl bg-slate-50 border-2 border-slate-400 text-sm text-[#173059] code-font placeholder:text-slate-400 font-semibold focus:outline-none focus:border-[#173059]"
            />
            <button
              type="submit"
              disabled={loading}
              className="absolute right-2.5 top-2.5 p-2 bg-[#173059] hover:bg-[#1f3f73] disabled:opacity-50 text-white rounded-xl transition-all shadow-[1px_1px_0px_0px_#000]"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-3 py-3 rounded-2xl bg-[#0c7a87] hover:bg-[#095f69] disabled:opacity-50 text-white font-black text-sm border-2 border-[#1e293b] shadow-[3px_3px_0px_0px_#1e293b] transition-all active:translate-x-0.5 active:translate-y-0.5"
          >
            {loading ? 'Memverifikasi...' : 'Cek Status Tanda Terima'}
          </button>
        </form>

        {/* Result Display */}
        {result && (
          <div className="mt-6 p-5 rounded-2xl bg-emerald-50 border-3 border-emerald-600 shadow-[3px_3px_0px_0px_#047857] animate-in fade-in">
            <div className="flex items-center gap-2.5 text-emerald-800 font-black text-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>STATUS: SUARA SAH TERVERIFIKASI</span>
            </div>
            <p className="mt-2 text-xs text-slate-700 font-medium leading-relaxed">{result.status}</p>
            <div className="mt-3 p-2.5 rounded-xl bg-white border-2 border-emerald-500 text-xs code-font text-emerald-900 font-bold break-all">
              {result.receipt}
            </div>
            <div className="mt-3 text-right">
              <span className="stamp-rubber text-[10px]">VERIFIED 2026</span>
            </div>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="mt-6 p-5 rounded-2xl bg-rose-50 border-3 border-rose-600 text-rose-800 text-xs flex items-start gap-2.5 shadow-[3px_3px_0px_0px_#b91c1c]">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-600" />
            <div>
              <strong className="block font-black">Verifikasi Gagal</strong>
              <span className="font-medium">{error}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
