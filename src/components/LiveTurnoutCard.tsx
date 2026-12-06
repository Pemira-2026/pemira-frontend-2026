import React, { useEffect, useState } from 'react';
import { Users } from 'lucide-react';
import { api } from '../services/api';
import type { PublicTurnout } from '../types';

// Segarkan hitungan tiap 5 detik (angka agregat, beban ringan).
const POLL_INTERVAL_MS = 5000;

/**
 * Kartu hitungan partisipasi real-time untuk papan utama.
 * Menampilkan berapa mahasiswa yang sudah mencoblos dari total DPT.
 * Sumber data: GET /api/v1/public/turnout (tanpa autentikasi) — hanya
 * angka agregat, perolehan suara per paslon tidak pernah ditampilkan.
 */
export const LiveTurnoutCard: React.FC = () => {
  const [turnout, setTurnout] = useState<PublicTurnout | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const data = await api.getPublicTurnout();
        if (cancelled) return;
        setTurnout(data);
        setFailed(false);
      } catch {
        if (cancelled) return;
        setFailed(true);
      }
    };

    load();
    const timer = setInterval(load, POLL_INTERVAL_MS);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, []);

  const voted = turnout?.votedCount ?? 0;
  const total = turnout?.totalVoters ?? 0;
  const notVoted = turnout?.notVoted ?? 0;
  const percentage = turnout?.percentage ?? 0;
  const loading = turnout === null && !failed;
  const barWidth = total > 0 ? Math.min(100, (voted / total) * 100) : 0;

  return (
    <div className="mt-8 max-w-md mx-auto bg-white rounded-2xl p-5 border-3 border-[#212e5d] shadow-[4px_4px_0px_0px_#212e5d]">
      {/* Header + indikator live */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-xs font-black text-[#212e5d] uppercase tracking-wider">
          <Users className="w-4 h-4 text-[#00828a]" />
          <span className="font-bebas text-sm tracking-wider">SUARA MASUK REAL-TIME</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#9f5550] opacity-60"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#9f5550]"></span>
          </span>
          <span className="font-bebas text-xs tracking-wider text-[#9f5550]">LIVE</span>
        </div>
      </div>

      {/* Angka utama */}
      <div className="flex items-end justify-center gap-2">
        <span className="text-4xl sm:text-5xl font-black font-mono text-[#212e5d] leading-none">
          {loading ? '—' : voted.toLocaleString('id-ID')}
        </span>
        <span className="text-sm font-bold text-[#57607e] pb-1">
          / {loading ? '—' : total.toLocaleString('id-ID')} DPT
        </span>
      </div>

      <p className="mt-2 text-center text-xs font-bold text-[#57607e] uppercase tracking-wider">
        Mahasiswa Sudah Mencoblos ({loading ? '—' : `${percentage.toFixed(2)}%`})
      </p>

      {/* Progress bar partisipasi */}
      <div className="mt-3 h-4 rounded-full border-2 border-[#212e5d] bg-[#efefef] overflow-hidden">
        <div
          className="h-full bg-[#00828a] transition-all duration-500"
          style={{ width: `${barWidth}%` }}
        />
      </div>

      <div className="mt-2 flex items-center justify-between text-[11px] font-bold">
        <span className="text-[#00828a]">Hadir: {loading ? '—' : voted.toLocaleString('id-ID')}</span>
        <span className="text-[#9f5550]">Belum: {loading ? '—' : notVoted.toLocaleString('id-ID')}</span>
      </div>

      {failed && (
        <p className="mt-2 text-center text-[11px] font-bold text-[#9f5550]">
          Gagal memuat statistik real-time — mencoba lagi otomatis
        </p>
      )}
    </div>
  );
};