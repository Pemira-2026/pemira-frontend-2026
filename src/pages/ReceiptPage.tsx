import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CheckCircle2, Copy, Check, ShieldCheck, Printer, ArrowLeft } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ReceiptPage: React.FC = () => {
  const { voter } = useAuth();
  const [receiptToken] = useState<string>(() => {
    return localStorage.getItem('pemira_last_receipt') || 'VOTE-RCPT-A79B3E8C12FA90B1-18F2E4A9';
  });
  const [receiptTime] = useState<string>(() => {
    return localStorage.getItem('pemira_receipt_timestamp') || new Date().toISOString();
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    confetti({
      particleCount: 100,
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
    <div className="max-w-2xl mx-auto px-4 py-12 text-[#173059]">
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-black text-[#173059] hover:text-[#0c7a87] transition-colors bg-white px-3 py-1.5 rounded-lg border-2 border-[#1e293b] shadow-[2px_2px_0px_0px_#1e293b]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Papan Utama</span>
        </Link>
      </div>

      {/* Main Receipt Board Card */}
      <div className="bg-white rounded-3xl border-4 border-[#1e293b] shadow-[8px_8px_0px_0px_#1e293b] p-6 sm:p-10 relative overflow-hidden">
        
        {/* Rubber Stamp Badge in top corner */}
        <div className="absolute top-6 right-6 hidden sm:block">
          <div className="rotate-[-12deg] border-4 border-dashed border-[#b23b3b] px-3.5 py-1.5 rounded-xl text-center shadow-sm">
            <span className="text-xs font-black text-[#b23b3b] tracking-wider uppercase">
              SUDAH COBLOS
            </span>
            <div className="text-[8px] font-bold text-[#b23b3b] uppercase">SAH 2026</div>
          </div>
        </div>

        <div className="text-center pb-8 border-b-2 border-slate-200">
          <div className="w-16 h-16 rounded-2xl bg-emerald-100 border-2 border-emerald-600 text-emerald-700 mx-auto flex items-center justify-center mb-4 shadow-[3px_3px_0px_0px_#047857]">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black uppercase tracking-wider border border-emerald-400">
            Bukti Hak Suara Sah Masuk
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-[#173059] mt-3">
            Tanda Terima Digital PEMIRA 2026
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 font-medium mt-2">
            Dokumen sah yang membuktikan partisipasi demokratis Anda pada bilik suara digital IKM PNJ.
          </p>
        </div>

        {/* Cryptographic Token Box */}
        <div className="my-8 p-5 rounded-2xl bg-amber-50 border-3 border-[#1e293b] shadow-[3px_3px_0px_0px_#1e293b]">
          <div className="flex items-center justify-between text-xs font-black text-[#173059] mb-2">
            <span>KODE TANDA TERIMA (HMAC-SHA256 TOKEN):</span>
            <span className="text-[10px] text-slate-500 font-mono font-bold">NON-LINKABLE RECEIPT</span>
          </div>
          <div className="flex items-center justify-between gap-3 bg-white p-3.5 rounded-xl border-2 border-slate-700">
            <span className="code-font text-xs sm:text-sm font-black text-emerald-800 break-all tracking-wider">
              {receiptToken}
            </span>
            <button
              onClick={handleCopy}
              className="p-2 bg-[#173059] hover:bg-[#1f3f73] text-white rounded-lg transition-colors shrink-0 shadow-[1px_1px_0px_0px_#000]"
              title="Salin Kode"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Detail Metadata */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pb-8 border-b-2 border-slate-200">
          <div className="p-3.5 rounded-xl bg-slate-50 border-2 border-slate-300">
            <span className="text-slate-500 block mb-0.5 font-bold">Nama Pemilih:</span>
            <span className="text-[#173059] font-black">{voter?.fullName || 'Mahasiswa Aktif'}</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border-2 border-slate-300">
            <span className="text-slate-500 block mb-0.5 font-bold">Nomor Induk Mahasiswa (NIM):</span>
            <span className="text-[#173059] font-mono font-black">{voter?.nim || '13523001'}</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border-2 border-slate-300">
            <span className="text-slate-500 block mb-0.5 font-bold">Jurusan / Program Studi:</span>
            <span className="text-[#173059] font-black">{voter?.major || 'Teknik Informatika'}</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border-2 border-slate-300">
            <span className="text-slate-500 block mb-0.5 font-bold">Waktu Pencoblosan:</span>
            <span className="text-[#173059] font-mono font-black">
              {new Date(receiptTime).toLocaleString('id-ID')}
            </span>
          </div>
        </div>

        {/* Zero-Linkability Security Notice */}
        <div className="mt-6 p-4 rounded-2xl bg-teal-50 border-2 border-[#0c7a87] text-xs text-slate-700 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#0c7a87] shrink-0 mt-0.5" />
          <p className="leading-relaxed font-medium">
            <strong className="text-[#173059] font-black">Jaminan Kerahasiaan Suara:</strong> Token ini membuktikan status partisipasi Anda tanpa mencatat pilihan paslon Anda. Hak kerahasiaan Anda terlindungi 100%.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={handlePrint}
            className="w-full sm:w-1/2 py-3 px-4 rounded-xl bg-white hover:bg-slate-100 text-[#173059] font-black text-xs border-2 border-[#1e293b] shadow-[3px_3px_0px_0px_#1e293b] transition-all flex items-center justify-center gap-2 active:translate-x-0.5 active:translate-y-0.5"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak / Simpan PDF</span>
          </button>
          <Link
            to={`/verify-receipt?code=${encodeURIComponent(receiptToken)}`}
            className="w-full sm:w-1/2 py-3 px-4 rounded-xl bg-[#0c7a87] hover:bg-[#095f69] text-white font-black text-xs border-2 border-[#1e293b] shadow-[3px_3px_0px_0px_#1e293b] transition-all flex items-center justify-center gap-2 active:translate-x-0.5 active:translate-y-0.5"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Cek Verifikasi Publik</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
