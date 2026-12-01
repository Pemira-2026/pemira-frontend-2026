import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Home, LogIn } from 'lucide-react';
import { api } from '../services/api';

export const NotRegisteredPage: React.FC = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border-3 border-[#212e5d] shadow-[8px_8px_0px_0px_#212e5d] text-center">
        <div className="w-16 h-16 rounded-2xl bg-amber-100 text-[#9f5550] mx-auto flex items-center justify-center mb-5 shadow-[3px_3px_0px_0px_#212e5d] border-2 border-[#212e5d]">
          <AlertTriangle className="w-9 h-9 stroke-[2.5]" />
        </div>

        <span className="text-[10px] font-black uppercase tracking-widest bg-[#9f5550] text-white px-3 py-1 rounded border-2 border-[#212e5d] shadow-[2px_2px_0px_0px_#212e5d]">
          AKSES DPT DITOLAK
        </span>

        <h1 className="text-2xl font-black mt-4 uppercase tracking-wide text-[#212e5d]">
          Email Belum Terdaftar di DPT
        </h1>
        <p className="text-xs text-[#57607e] mt-3 leading-relaxed">
          Akun Google kampus yang Anda pilih belum tercatat dalam Daftar Pemilih Tetap (DPT) PEMIRA 2026.
          Pastikan Anda masuk menggunakan email resmi mahasiswa PNJ (<strong>@stu.pnj.ac.id</strong>) atau hubungi panitia KPU apabila Anda berhak memilih.
        </p>

        <div className="mt-6 space-y-3">
          <a
            href={api.getGoogleLoginUrl()}
            className="w-full py-3.5 px-4 rounded-2xl bg-[#00828a] hover:bg-[#006e74] text-white font-bold text-sm tracking-wide flex items-center justify-center gap-2 border-2 border-[#212e5d] shadow-[3px_3px_0px_0px_#212e5d] transition-all active:translate-x-0.5 active:translate-y-0.5"
          >
            <LogIn className="w-4 h-4" />
            <span>Coba Akun Kampus Lain</span>
          </a>

          <Link
            to="/"
            className="w-full py-3 px-4 rounded-2xl bg-white hover:bg-[#efefef] text-[#212e5d] font-bold text-xs tracking-wider border-2 border-[#212e5d] shadow-[3px_3px_0px_0px_#212e5d] flex items-center justify-center gap-2 transition-all active:translate-x-0.5 active:translate-y-0.5"
          >
            <Home className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
