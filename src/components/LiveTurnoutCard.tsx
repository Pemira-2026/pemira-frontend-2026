import React, { useEffect, useState } from 'react';
import { Users } from 'lucide-react';
import { api } from '../services/api';
import type { PublicTurnout } from '../types';
import { Badge, Panel } from './ui';

// Segarkan hitungan tiap 5 detik (angka agregat, beban ringan).
const POLL_INTERVAL_MS = 5000;

/**
 * Kartu hitungan partisipasi real-time untuk papan utama.
 * Menampilkan berapa mahasiswa yang sudah mencoblos dari total DPT.
 * Sumber data: GET /api/v1/public/turnout (tanpa autentikasi) — hanya
 * angka agregat, perolehan suara per paslon tidak pernah ditampilkan.
 */
export const LiveTurnoutCard: React.FC<{ className?: string }> = ({ className = '' }) => {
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
  const percentage = turnout?.percentage ?? 0;
  const loading = turnout === null && !failed;
  const barWidth = total > 0 ? Math.min(100, (voted / total) * 100) : 0;

  return (
    <Panel className={`p-5 ${className}`}>
      {/* Header + indikator live */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-xs font-black text-ink uppercase tracking-wider">
          <Users className="w-4 h-4 text-teal" />
          <span className="font-title text-sm tracking-wider">SUARA MASUK REAL-TIME</span>
        </div>
        <Badge tone="clay" icon={<span className="w-1.5 h-1.5 rounded-full bg-clay animate-ping" />}>
          Live
        </Badge>
      </div>

      {/* Angka utama */}
      <div className="flex items-end justify-center gap-2">
        <span className="text-4xl sm:text-5xl font-black font-mono text-ink leading-none">
          {loading ? '—' : voted.toLocaleString('id-ID')}
        </span>
      </div>

      <p className="mt-2 text-center text-xs font-bold text-muted uppercase tracking-wider">
        Mahasiswa Sudah Mencoblos ({loading ? '—' : `${percentage.toFixed(2)}%`})
      </p>

      {/* Progress bar partisipasi */}
      <div className="mt-3 h-4 rounded-full border-2 border-ink bg-paper overflow-hidden">
        <div
          className="h-full bg-teal transition-all duration-500"
          style={{ width: `${barWidth}%` }}
        />
      </div>


      {failed && (
        <p className="mt-2 text-center text-[11px] font-bold text-clay">
          Gagal memuat statistik real-time — mencoba lagi otomatis
        </p>
      )}
    </Panel>
  );
};