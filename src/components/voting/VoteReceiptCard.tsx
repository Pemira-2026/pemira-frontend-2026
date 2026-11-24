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
  timestamp,
}) => {
  const displayTimestamp = timestamp || 'Waktu Pemilihan Resmi';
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
      className="w-full max-w-2xl mx-auto bg-white rounded-3xl border-3 border-[#212e5d] shadow-[8px_8px_0px_0px_#212e5d] overflow-hidden text-[#212e5d] font-sans print:shadow-none print:border-2 print:border-black"
    >
      {/* Top Banner Ribbon */}
      <div className="bg-[#efefef] px-6 py-5 text-center relative overflow-hidden border-b-2 border-[#c8d1d9] print:bg-[#efefef]">
        {/* Dot pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
            backgroundSize: '18px 18px',
          }}
        />
        <div className="relative flex items-center justify-center gap-2 mb-1">
          <CheckCircle2 className="w-8 h-8 text-[#dca92b] stroke-[2.5]" />
          <span className="font-mono text-xs uppercase tracking-widest bg-[#dca92b] text-[#212e5d] px-2.5 py-0.5 rounded border-2 border-white/30 font-black">
            SUARA RESMI TERREKAM
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-[#212e5d] tracking-wide uppercase relative">
          Tanda Terima Digital PEMIRA 2026
        </h2>
        <p className="text-xs sm:text-sm text-[#57607e] font-medium max-w-lg mx-auto mt-1 relative">
          Dokumen ini membuktikan bahwa Anda telah menunaikan hak suara Anda secara sah dan tercatat di kotak suara digital.
        </p>
      </div>

      <div className="p-6 sm:p-8 space-y-6 bg-[#efefef]">
        {/* Token Box */}
        <div className="bg-white p-5 rounded-2xl border-2 border-[#212e5d] shadow-[3px_3px_0px_0px_#212e5d] relative group print:border-slate-400">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-[#00828a] print:text-emerald-800 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" />
              Kode Tanda Terima (HMAC-SHA256 Token)
            </span>
            <span className="text-[9px] font-mono bg-[#dca92b] text-[#212e5d] px-2 py-0.5 rounded border border-[#212e5d] font-bold">
              NON-LINKABLE RECEIPT
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 bg-[#efefef] p-3 rounded-xl border-2 border-[#c8d1d9] print:bg-white">
            <span className="font-mono text-sm sm:text-base md:text-lg font-black text-[#212e5d] tracking-wider break-all select-all print:text-black">
              {receiptToken}
            </span>
            <button
              onClick={handleCopy}
              title="Salin kode tanda terima"
              className={`p-2.5 rounded-xl transition-all shrink-0 cursor-pointer border-2 active:translate-x-0.5 active:translate-y-0.5 print:hidden ${
                copied
                  ? 'bg-[#00828a] text-white border-[#212e5d] shadow-[1px_1px_0px_0px_#212e5d]'
                  : 'bg-white hover:bg-[#dca92b] text-[#212e5d] border-[#212e5d] shadow-[2px_2px_0px_0px_#212e5d]'
              }`}
            >
              {copied ? <Check className="w-5 h-5 stroke-[3]" /> : <Copy className="w-5 h-5" />}
            </button>
          </div>

          {copied && (
            <span className="text-[11px] font-bold text-[#00828a] mt-2 block print:hidden">
              ✓ Kode tanda terima berhasil disalin ke papan klip!
            </span>
          )}
        </div>

        {/* Voter Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
          <div className="bg-white p-3.5 rounded-xl border-2 border-[#c8d1d9] shadow-[2px_2px_0px_0px_#c8d1d9] print:border-slate-300">
            <span className="text-[10px] font-bold text-[#57607e] uppercase block print:text-slate-600">
              Nama Pemilih:
            </span>
            <span className="text-sm font-black text-[#212e5d] print:text-black">{voterName}</span>
          </div>

          <div className="bg-white p-3.5 rounded-xl border-2 border-[#c8d1d9] shadow-[2px_2px_0px_0px_#c8d1d9] print:border-slate-300">
            <span className="text-[10px] font-bold text-[#57607e] uppercase block print:text-slate-600">
              Nomor Induk Mahasiswa (NIM):
            </span>
            <span className="text-sm font-black text-[#212e5d] print:text-black">{nim}</span>
          </div>

          <div className="bg-white p-3.5 rounded-xl border-2 border-[#c8d1d9] shadow-[2px_2px_0px_0px_#c8d1d9] print:border-slate-300">
            <span className="text-[10px] font-bold text-[#57607e] uppercase block print:text-slate-600">
              Jurusan / Program Studi:
            </span>
            <span className="text-sm font-black text-[#212e5d] print:text-black">{major}</span>
          </div>

          <div className="bg-white p-3.5 rounded-xl border-2 border-[#c8d1d9] shadow-[2px_2px_0px_0px_#c8d1d9] print:border-slate-300">
            <span className="text-[10px] font-bold text-[#57607e] uppercase block print:text-slate-600">
              Waktu Pencoblosan:
            </span>
            <span className="text-sm font-black text-[#212e5d] font-mono print:text-black">{displayTimestamp}</span>
          </div>
        </div>

        {/* Security & Zero-Linkability Guarantee */}
        <div className="p-4 rounded-2xl bg-white border-2 border-[#00828a] shadow-[3px_3px_0px_0px_#00828a] flex items-start gap-3.5 print:bg-slate-50 print:border-slate-300">
          <ShieldCheck className="w-5 h-5 text-[#00828a] shrink-0 mt-0.5 print:text-cyan-800" />
          <div className="text-xs space-y-1">
            <div className="font-black text-[#212e5d] print:text-cyan-900">
              Jaminan Kerahasiaan Pilihan (Zero-Linkability)
            </div>
            <p className="text-[#57607e] leading-relaxed print:text-slate-700">
              Token ini hanya membuktikan partisipasi sah Anda pada pemilu ini, dan secara matematis <strong className="text-[#212e5d]">sama sekali tidak menyimpan atau mengungkap paslon pilihan Anda</strong> kepada siapa pun.
            </p>
          </div>
        </div>

        {/* Action Buttons (Hidden when printing) */}
        <div className="pt-2 flex flex-col sm:flex-row gap-3 print:hidden">
          <button
            onClick={handlePrint}
            className="flex-1 py-3 px-4 rounded-xl bg-white hover:bg-[#efefef] text-[#212e5d] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border-2 border-[#212e5d] shadow-[2px_2px_0px_0px_#212e5d] transition-all cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak / Simpan PDF</span>
          </button>

          <Link
            to="/verify-receipt"
            className="flex-1 py-3 px-4 rounded-xl bg-[#00828a] hover:bg-[#006e74] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border-2 border-[#212e5d] shadow-[2px_2px_0px_0px_#212e5d] transition-all cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Cek Verifikasi Publik</span>
          </Link>

          <Link
            to="/"
            className="py-3 px-4 rounded-xl bg-[#dca92b] hover:bg-[#c49520] text-[#212e5d] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 border-2 border-[#212e5d] shadow-[2px_2px_0px_0px_#212e5d] transition-all cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
          >
            <Home className="w-4 h-4" />
            <span>Beranda</span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
