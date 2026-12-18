import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import { ShieldCheck, Search, CheckCircle2, AlertCircle, ArrowLeft } from 'lucide-react';
import { Button, Panel } from '../components/ui';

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
        <Button to="/" variant="outline" size="sm">
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Papan Utama</span>
        </Button>
      </div>

      <Panel size="lg" className="p-6 sm:p-8">
        <div className="w-14 h-14 rounded-2xl bg-teal border-2 border-ink text-white mx-auto flex items-center justify-center mb-4 shadow-board-xs">
          <ShieldCheck className="w-8 h-8" />
        </div>

        <h1 className="text-xl sm:text-2xl font-black text-ink text-center">
          Verifikasi Bukti Tanda Terima Suara
        </h1>
        <p className="text-xs text-muted text-center mt-2 font-medium">
          Masukkan token bukti suara HMAC Anda untuk memvalidasi bahwa hak suara Anda telah resmi
          masuk ke kotak suara digital.
        </p>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="mt-6">
          <label htmlFor="receipt-code" className="sr-only">
            Kode tanda terima suara
          </label>
          <div className="relative">
            <input
              id="receipt-code"
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Contoh: VOTE-RCPT-A79B3E8C12FA90B1-..."
              required
              className="w-full px-4 py-3.5 pr-12 rounded-2xl bg-paper-2 border-2 border-line-soft text-sm text-ink code-font placeholder:text-muted-soft font-semibold focus:border-ink"
            />
            <button
              type="submit"
              disabled={loading}
              aria-label="Periksa kode tanda terima"
              className="absolute right-2.5 top-2.5 p-2 bg-ink hover:bg-ink-deep disabled:opacity-50 text-white rounded-xl transition-all shadow-board-xs"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
          <Button
            type="submit"
            variant="teal"
            size="lg"
            fullWidth
            disabled={loading}
            className="mt-3 whitespace-normal text-center leading-snug"
          >
            {loading ? 'Memverifikasi...' : 'Cek Status Tanda Terima'}
          </Button>
        </form>

        {/* Hasil verifikasi */}
        {result && (
          <div
            role="status"
            className="mt-6 p-5 rounded-2xl bg-success-soft border-3 border-success shadow-board-sm-success"
          >
            <div className="flex items-center gap-2.5 text-success font-black text-sm">
              <CheckCircle2 className="w-5 h-5" />
              <span>STATUS: SUARA SAH TERVERIFIKASI</span>
            </div>
            <p className="mt-2 text-xs text-ink-soft font-medium leading-relaxed">{result.status}</p>
            <div className="mt-3 p-2.5 rounded-xl bg-white border-2 border-success-line text-xs code-font text-success font-bold break-all">
              {result.receipt}
            </div>
            <div className="mt-3 text-right">
              <span className="stamp-rubber text-[10px]">VERIFIED 2026</span>
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div
            role="alert"
            className="mt-6 p-5 rounded-2xl bg-danger-soft border-3 border-danger text-danger text-xs flex items-start gap-2.5 shadow-board-sm-danger"
          >
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <strong className="block font-black">Verifikasi Gagal</strong>
              <span className="font-medium">{error}</span>
            </div>
          </div>
        )}
      </Panel>
    </div>
  );
};
