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
  Home,
} from 'lucide-react';
import { Badge, Button } from '../ui';

interface VoteReceiptCardProps {
  receiptToken: string;
  voterName: string;
  nim: string;
  major: string;
  timestamp?: string;
}

/**
 * Kartu tanda terima digital — satu-satunya desain tanda terima di aplikasi ini
 * (dipakai oleh halaman "/receipt" maupun setelah pencoblosan).
 */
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

  const metaItems = [
    { label: 'Nama Pemilih', value: voterName, mono: false },
    { label: 'Nomor Induk Mahasiswa (NIM)', value: nim, mono: true },
    { label: 'Jurusan / Program Studi', value: major, mono: false },
    { label: 'Waktu Pencoblosan', value: displayTimestamp, mono: true },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', damping: 20, stiffness: 200 }}
      className="w-full bg-white rounded-3xl border-4 border-ink shadow-board-xl overflow-hidden text-ink print:shadow-none print:border-2 print:border-black"
    >
      {/* Banner atas */}
      <div className="bg-paper px-6 py-5 text-center relative overflow-hidden border-b-2 border-line print:bg-paper">
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
            backgroundSize: '18px 18px',
          }}
          aria-hidden="true"
        />
        <div className="relative flex items-center justify-center gap-2 mb-2">
          <CheckCircle2 className="w-7 h-7 text-gold stroke-[2.5]" />
          <Badge tone="gold" size="md">
            Suara Resmi Terrekam
          </Badge>
        </div>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-ink tracking-wide uppercase relative">
          Tanda Terima Digital PEMIRA 2026
        </h2>
        <p className="text-xs sm:text-sm text-muted font-medium max-w-lg mx-auto mt-1 relative">
          Dokumen ini membuktikan bahwa Anda telah menunaikan hak suara Anda secara sah dan
          tercatat di kotak suara digital.
        </p>
      </div>

      <div className="p-6 sm:p-8 space-y-6 bg-paper">
        {/* Token tanda terima */}
        <div className="bg-white p-5 rounded-2xl border-2 border-ink shadow-board-sm relative print:border-ink-soft">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-teal flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" />
              Kode Tanda Terima (HMAC-SHA256 Token)
            </span>
            <span className="text-[9px] font-mono bg-gold text-ink px-2 py-0.5 rounded border-2 border-ink font-bold">
              NON-LINKABLE RECEIPT
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 bg-paper-2 p-3 rounded-xl border-2 border-line print:bg-white">
            <span className="font-mono text-sm sm:text-base md:text-lg font-black text-ink tracking-wider break-all select-all print:text-black">
              {receiptToken}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              title="Salin kode tanda terima"
              aria-label="Salin kode tanda terima"
              className={`p-2.5 rounded-xl transition-all shrink-0 cursor-pointer border-2 active:translate-x-0.5 active:translate-y-0.5 print:hidden ${
                copied
                  ? 'bg-teal text-white border-ink shadow-board-xs'
                  : 'bg-white hover:bg-gold text-ink border-ink shadow-board-xs'
              }`}
            >
              {copied ? <Check className="w-5 h-5 stroke-[3]" /> : <Copy className="w-5 h-5" />}
            </button>
          </div>

          {copied && (
            <span className="text-[11px] font-bold text-teal mt-2 block print:hidden" role="status">
              ✓ Kode tanda terima berhasil disalin ke papan klip!
            </span>
          )}
        </div>

        {/* Metadata pemilih */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
          {metaItems.map((item) => (
            <div
              key={item.label}
              className="bg-white p-3.5 rounded-xl border-2 border-line shadow-board-xs-line print:border-ink-soft"
            >
              <span className="text-[10px] font-bold text-muted uppercase block">{item.label}</span>
              <span className={`text-sm font-black text-ink ${item.mono ? 'font-mono' : ''}`}>
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {/* Jaminan kerahasiaan */}
        <div className="p-4 rounded-2xl bg-white border-2 border-teal shadow-board-sm-teal flex items-start gap-3.5 print:border-ink-soft">
          <ShieldCheck className="w-5 h-5 text-teal shrink-0 mt-0.5" />
          <div className="text-xs space-y-1">
            <div className="font-black text-ink">Jaminan Kerahasiaan Pilihan (Zero-Linkability)</div>
            <p className="text-muted leading-relaxed">
              Token ini hanya membuktikan partisipasi sah Anda pada pemilu ini, dan secara
              matematis{' '}
              <strong className="text-ink">
                sama sekali tidak menyimpan atau mengungkap paslon pilihan Anda
              </strong>{' '}
              kepada siapa pun.
            </p>
          </div>
        </div>

        {/* Aksi */}
        <div className="pt-2 flex flex-col sm:flex-row gap-3 print:hidden">
          <Button variant="outline" onClick={handlePrint} className="flex-1">
            <Printer className="w-4 h-4" />
            <span>Cetak / Simpan PDF</span>
          </Button>

          <Button to="/verify-receipt" variant="teal" className="flex-1">
            <ExternalLink className="w-4 h-4" />
            <span>Cek Verifikasi Publik</span>
          </Button>

          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gold text-ink font-black text-xs uppercase tracking-wider border-2 border-ink shadow-board-xs transition-all hover:bg-gold-deep active:translate-x-0.5 active:translate-y-0.5"
          >
            <Home className="w-4 h-4" />
            <span>Beranda</span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
