/** Jadwal pembukaan pemilihan (waktu absolut, UTC):
 *  Jumat, 18 Desember 2026 pukul 00.00 WIB (UTC+7). */
export const ELECTION_OPEN_UTC = Date.UTC(2026, 11, 17, 17, 0, 0);

/** Jadwal penutupan pemilihan (waktu absolut, UTC):
 *  Sabtu, 19 Desember 2026 pukul 23.59.59 WIB (UTC+7). */
export const ELECTION_CLOSE_UTC = Date.UTC(2026, 11, 19, 16, 59, 59);

export type ElectionPhase = 'upcoming' | 'open' | 'closed';

export function getElectionPhase(nowMs: number): ElectionPhase {
  if (nowMs >= ELECTION_CLOSE_UTC) return 'closed';
  if (nowMs >= ELECTION_OPEN_UTC) return 'open';
  return 'upcoming';
}

/** Ubah selisih milidetik menjadi jam/menit/detik (tidak pernah negatif). */
export function formatDuration(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  return {
    hours: Math.floor(totalSeconds / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

/** Format jadwal dalam zona Asia/Jakarta: "Jumat, 18 Desember 2026 • 00.00 WIB". */
export function formatSchedule(ms: number): string {
  const date = new Date(ms);
  const tanggal = date.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  });
  const jam = date.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Jakarta',
  });
  return `${tanggal} • ${jam} WIB`;
}
