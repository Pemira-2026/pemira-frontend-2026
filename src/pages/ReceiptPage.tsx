import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CheckCircle2, Copy, Check, ShieldCheck, Printer, ArrowLeft } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ReceiptPage: React.FC = () => {
  const { voter } = useAuth();
  const [receiptToken, setReceiptToken] = useState<string>('');
  const [receiptTime, setReceiptTime] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const savedReceipt = localStorage.getItem('pemira_last_receipt') || 'VOTE-RCPT-A79B3E8C12FA90B1-18F2E4A9';
    const savedTime = localStorage.getItem('pemira_receipt_timestamp') || new Date().toISOString();
    setReceiptToken(savedReceipt);
    setReceiptTime(savedTime);

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.5 },
    });
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(receiptToken);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </Link>
      </div>

      {/* Main Receipt Card */}
      <div className="glass-panel rounded-3xl border border-emerald-500/30 shadow-2xl p-6 sm:p-10 relative overflow-hidden">
        {/* Decorative corner accent */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="text-center pb-8 border-b border-slate-800">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mx-auto flex items-center justify-center mb-4 shadow-glow-emerald">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            Bukti Hak Suara Sah Masuk
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-3">
            Tanda Terima Digital PEMIRA 2026
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Dokumen ini membuktikan bahwa Anda telah menunaikan hak suara Anda secara sah dan tercatat di kotak suara digital.
          </p>
        </div>

        {/* Cryptographic Token Box */}
        <div className="my-8 p-5 rounded-2xl bg-slate-900 border border-indigo-500/30">
          <div className="flex items-center justify-between text-xs text-indigo-400 font-semibold mb-2">
            <span>KODE TANDA TERIMA (HMAC-SHA256 TOKEN):</span>
            <span className="text-[10px] text-slate-500 font-mono">NON-LINKABLE RECEIPT</span>
          </div>
          <div className="flex items-center justify-between gap-3 bg-navy-950 p-3.5 rounded-xl border border-slate-800">
            <span className="code-font text-sm sm:text-base font-bold text-emerald-400 break-all tracking-wider">
              {receiptToken}
            </span>
            <button
              onClick={handleCopy}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg transition-colors shrink-0"
              title="Salin Kode"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Detail Metadata */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pb-8 border-b border-slate-800">
          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-slate-400 block mb-0.5">Nama Pemilih:</span>
            <span className="text-white font-bold">{voter?.fullName || 'Mahasiswa Aktif'}</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-slate-400 block mb-0.5">Nomor Induk Mahasiswa (NIM):</span>
            <span className="text-white font-mono font-bold">{voter?.nim || '13523001'}</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-slate-400 block mb-0.5">Jurusan / Program Studi:</span>
            <span className="text-white font-bold">{voter?.major || 'Teknik Informatika'}</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-slate-400 block mb-0.5">Waktu Pencoblosan:</span>
            <span className="text-white font-mono font-bold">
              {new Date(receiptTime).toLocaleString('id-ID')}
            </span>
          </div>
        </div>

        {/* Zero-Linkability Security Notice */}
        <div className="mt-6 p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-slate-300 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-white">Jaminan Kerahasiaan Suara:</strong> Token ini hanya membuktikan bahwa Anda telah menggunakan hak suara, dan <em>sama sekali tidak menyimpan atau mengungkap pilihan paslon Anda</em> kepada siapa pun.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={handlePrint}
            className="w-full sm:w-1/2 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak / Simpan PDF</span>
          </button>
          <Link
            to={`/verify-receipt?code=${encodeURIComponent(receiptToken)}`}
            className="w-full sm:w-1/2 py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-glow transition-all flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Cek Verifikasi Publik</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
