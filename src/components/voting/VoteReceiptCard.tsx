import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  Copy, 
  Check, 
  Printer, 
  ShieldCheck, 
  Lock, 
  ExternalLink, 
  Home
} from 'lucide-react';

interface VoteReceiptCardProps {
  receiptToken: string;
  voterName: string;
  nim: string;
  major: string;
  timestamp?: string;
}

export const VoteReceiptCard: React.FC<VoteReceiptCardProps> = ({
  receiptToken,
  voterName,
  nim,
  major,
  timestamp = new Date().toLocaleString('id-ID'),
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(receiptToken);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', damping: 20, stiffness: 200 }}
      className="w-full max-w-2xl mx-auto bg-[#1C2541] rounded-3xl border-4 border-[#3A506B] shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden text-white font-sans print:shadow-none print:border-2 print:border-black print:text-black print:bg-white"
    >
      {/* Top Banner Ribbon */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 px-6 py-5 text-center relative overflow-hidden print:bg-emerald-700">
        <div className="flex items-center justify-center gap-2 mb-1">
          <CheckCircle2 className="w-8 h-8 text-white stroke-[2.5]" />
          <span className="font-mono text-xs uppercase tracking-widest bg-black/25 px-2.5 py-0.5 rounded-full border border-white/20 text-white font-bold">
            SUARA RESMI TERREKAM
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white tracking-wide uppercase">
          Tanda Terima Digital PEMIRA 2026
        </h2>
        <p className="text-xs sm:text-sm text-emerald-100 font-medium max-w-lg mx-auto mt-1">
          Dokumen ini membuktikan bahwa Anda telah menunaikan hak suara Anda secara sah dan tercatat di kotak suara digital.
        </p>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        {/* Token Box */}
        <div className="bg-[#0B132B] p-5 rounded-2xl border-2 border-emerald-500/50 shadow-inner relative group print:bg-slate-100 print:border-slate-400">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400 print:text-emerald-800 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" />
              Kode Tanda Terima (HMAC-SHA256 Token)
            </span>
            <span className="text-[9px] font-mono bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/20">
              NON-LINKABLE RECEIPT
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 bg-black/40 p-3 rounded-xl border border-white/10 print:bg-white">
            <span className="font-mono text-sm sm:text-base md:text-lg font-black text-emerald-300 tracking-wider break-all select-all print:text-black">
              {receiptToken}
            </span>
            <button
              onClick={handleCopy}
              title="Salin kode tanda terima"
              className="p-2.5 rounded-xl bg-white/10 hover:bg-emerald-500 hover:text-white text-emerald-300 transition-all shrink-0 cursor-pointer active:scale-95 print:hidden"
            >
              {copied ? <Check className="w-5 h-5 text-emerald-300 stroke-[3]" /> : <Copy className="w-5 h-5" />}
            </button>
          </div>

          {copied && (
            <span className="text-[11px] font-bold text-emerald-400 mt-2 block print:hidden">
              ✓ Kode tanda terima berhasil disalin ke papan klip!
            </span>
          )}
        </div>

        {/* Voter Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
          <div className="bg-[#0B132B]/60 p-3.5 rounded-xl border border-white/10 print:bg-slate-50 print:border-slate-300">
            <span className="text-[10px] font-bold text-slate-400 uppercase block print:text-slate-600">
              Nama Pemilih:
            </span>
            <span className="text-sm font-bold text-white print:text-black">{voterName}</span>
          </div>

          <div className="bg-[#0B132B]/60 p-3.5 rounded-xl border border-white/10 print:bg-slate-50 print:border-slate-300">
            <span className="text-[10px] font-bold text-slate-400 uppercase block print:text-slate-600">
              Nomor Induk Mahasiswa (NIM):
            </span>
            <span className="text-sm font-bold text-white print:text-black">{nim}</span>
          </div>

          <div className="bg-[#0B132B]/60 p-3.5 rounded-xl border border-white/10 print:bg-slate-50 print:border-slate-300">
            <span className="text-[10px] font-bold text-slate-400 uppercase block print:text-slate-600">
              Jurusan / Program Studi:
            </span>
            <span className="text-sm font-bold text-white print:text-black">{major}</span>
          </div>

          <div className="bg-[#0B132B]/60 p-3.5 rounded-xl border border-white/10 print:bg-slate-50 print:border-slate-300">
            <span className="text-[10px] font-bold text-slate-400 uppercase block print:text-slate-600">
              Waktu Pencoblosan:
            </span>
            <span className="text-sm font-bold text-white font-mono print:text-black">{timestamp}</span>
          </div>
        </div>

        {/* Security & Zero-Linkability Guarantee */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-[#0B132B] to-[#14213d] border border-cyan-500/30 flex items-start gap-3.5 print:bg-slate-50 print:border-slate-300">
          <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5 print:text-cyan-800" />
          <div className="text-xs space-y-1">
            <div className="font-bold text-cyan-300 print:text-cyan-900">
              Jaminan Kerahasiaan Pilihan (Zero-Linkability)
            </div>
            <p className="text-slate-300 leading-relaxed print:text-slate-700">
              Token ini hanya membuktikan partisipasi sah Anda pada pemilu ini, dan secara matematis <strong>sama sekali tidak menyimpan atau mengungkap paslon pilihan Anda</strong> kepada siapa pun.
            </p>
          </div>
        </div>

        {/* Action Buttons (Hidden when printing) */}
        <div className="pt-2 flex flex-col sm:flex-row gap-3 print:hidden">
          <button
            onClick={handlePrint}
            className="flex-1 py-3 px-4 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-slate-500 transition-all cursor-pointer active:scale-95 shadow-md"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak / Simpan PDF</span>
          </button>

          <Link
            to="/verify-receipt"
            className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95 shadow-md"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Cek Verifikasi Publik</span>
          </Link>

          <Link
            to="/"
            className="py-3 px-4 rounded-xl bg-[#0B132B] hover:bg-slate-900 text-slate-300 hover:text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-white/20 transition-all cursor-pointer active:scale-95"
          >
            <Home className="w-4 h-4" />
            <span>Beranda</span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
