import React from 'react';
import { AlertTriangle, Home, LogIn } from 'lucide-react';
import { api } from '../services/api';
import { Badge, Button, Panel } from '../components/ui';

export const NotRegisteredPage: React.FC = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <Panel size="lg" className="max-w-md w-full p-8 text-center">
        <div className="w-16 h-16 rounded-2xl bg-warn-soft text-clay mx-auto flex items-center justify-center mb-5 shadow-board-sm border-2 border-ink">
          <AlertTriangle className="w-9 h-9 stroke-[2.5]" />
        </div>

        <Badge tone="clay" size="md" className="shadow-board-xs">
          AKSES DPT DITOLAK
        </Badge>

        <h1 className="text-2xl font-black mt-4 uppercase tracking-wide text-ink">
          Email Belum Terdaftar di DPT
        </h1>
        <p className="text-xs text-muted mt-3 leading-relaxed">
          Akun Google kampus yang Anda pilih belum tercatat dalam Daftar Pemilih Tetap (DPT) PEMIRA
          2026. Pastikan Anda masuk menggunakan email resmi mahasiswa PNJ (
          <strong>@stu.pnj.ac.id</strong>) atau hubungi panitia KPU apabila Anda berhak memilih.
        </p>

        <div className="mt-6 space-y-3">
          <Button href={api.getGoogleLoginUrl()} variant="teal" size="lg" fullWidth>
            <LogIn className="w-4 h-4" />
            <span>Coba Akun Kampus Lain</span>
          </Button>

          <Button to="/" variant="outline" size="lg" fullWidth>
            <Home className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </Button>
        </div>
      </Panel>
    </div>
  );
};
