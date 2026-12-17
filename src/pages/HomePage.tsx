import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Vote,
  Shield,
  KeyRound,
  ArrowRight,
  CheckCircle,
  Clock,
  Lock,
  FileCheck,
  ChevronRight,
} from 'lucide-react';
import { PemiraBoardJourney } from '../components/PemiraBoardJourney';
import { LiveTurnoutCard } from '../components/LiveTurnoutCard';
import { Badge, Button, Panel } from '../components/ui';

/** Kontainer standar seluruh halaman: lebar & padding yang sama. */
const CONTAINER = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8';

/** Jadwal pembukaan pemilihan (waktu absolut, UTC) sehingga sama untuk semua zona waktu:
 *  Jumat, 18 Desember 2026 pukul 00.00 WIB (UTC+7) = Kamis 17 Desember 2026 17:00 UTC. */
const ELECTION_OPEN_UTC = Date.UTC(2026, 11, 17, 17, 0, 0);

/** Lama masa pemilihan berlangsung setelah pembukaan (hari). */
const VOTING_PERIOD_DAYS = 1;

/** Jadwal penutupan pemilihan: 2 hari setelah pembukaan. */
const ELECTION_CLOSE_UTC = ELECTION_OPEN_UTC + VOTING_PERIOD_DAYS * 24 * 60 * 60 * 1000;

/** Ubah selisih milidetik menjadi jam/menit/detik (tidak pernah negatif). */
const formatDuration = (ms: number) => {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  return {
    hours: Math.floor(totalSeconds / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
};

/** Format jadwal dalam zona Asia/Jakarta: "Kamis, 17 Desember 2026 • 15.00 WIB". */
const formatSchedule = (ms: number) => {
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
};

export const HomePage: React.FC = () => {
  const { voter } = useAuth();

  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Fase: sebelum buka -> menghitung mundur pembukaan, sesudah buka -> penutupan.
  const phase: 'upcoming' | 'open' | 'closed' =
    now >= ELECTION_CLOSE_UTC
      ? 'closed'
      : now >= ELECTION_OPEN_UTC
      ? 'open'
      : 'upcoming';

  const remainingMs =
    phase === 'upcoming'
      ? ELECTION_OPEN_UTC - now
      : phase === 'open'
      ? ELECTION_CLOSE_UTC - now
      : 0;

  const { hours, minutes, seconds } = formatDuration(remainingMs);

  const timeCells = [
    { label: 'Jam', value: hours },
    { label: 'Menit', value: minutes },
    { label: 'Detik', value: seconds, accent: true },
  ];

  const countdownLabel =
    phase === 'upcoming'
      ? 'PEMILIHAN DIBUKA DALAM'
      : phase === 'open'
      ? 'PEMILIHAN DITUTUP DALAM'
      : 'PEMILIHAN TELAH DITUTUP';

  const scheduleNote =
    phase === 'upcoming'
      ? `Buka ${formatSchedule(ELECTION_OPEN_UTC)}`
      : phase === 'open'
      ? `Ditutup ${formatSchedule(ELECTION_CLOSE_UTC)}`
      : 'Silakan tunggu pengumuman hasil akhir.';

  return (
    <div className="relative overflow-hidden pb-20 text-ink">
      {/* Strip dekoratif atas */}
      <div className="bg-ink h-2.5 w-full border-b-2 border-ink-deep" aria-hidden="true" />

      {/* ================= HERO ================= */}
      <section className={`${CONTAINER} pt-8 sm:pt-12 text-center`}>
        <h1 className="font-anton text-[4vw] sm:text-3xl lg:text-6xl tracking-normal sm:tracking-wide text-ink leading-[1.1] uppercase">
          Gunakan Hak Suaramu. <br />
          <span className="relative inline-block mt-2">
            <span className="relative z-10 text-teal">Aman, Rahasia & Terverifikasi</span>
            {/* Mobile: bar sepenuhnya DI BAWAH kalimat (top = baseline + ~1px), font 4vw.
                sm: kembalikan bottom-2/h-4 persis seperti desktop yang sudah aman. */}
            <span className="absolute top-[0.95em] left-0 w-full h-[0.35em] sm:top-auto sm:bottom-2 sm:h-4 bg-gold -z-0 rounded-sm rotate-[-0.5deg]" />
          </span>
        </h1>

        <div className="mt-8">
          <PemiraBoardJourney />
        </div>

        {/* Hitung mundur + partisipasi real-time sejajar horizontal, ukuran kotak sama */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch max-w-6xl mx-auto">
          <Panel className="w-full p-5">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Clock className="w-4 h-4 text-clay" />
              <span className="font-title text-sm tracking-wider text-ink">{countdownLabel}</span>
            </div>

            <div className="flex items-center justify-center gap-2 sm:gap-3">
              {timeCells.map((cell, index) => (
                <React.Fragment key={cell.label}>
                  {index > 0 && <span className="text-2xl font-black text-line">:</span>}
                  <div className="flex flex-col items-center bg-paper px-3 py-2 rounded-xl border-2 border-line min-w-[60px]">
                    <span
                      className={`text-xl sm:text-2xl lg:text-3xl font-black font-mono ${
                        cell.accent && phase !== 'closed' ? 'text-clay' : 'text-ink'
                      }`}
                    >
                      {String(cell.value).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] text-muted font-bold uppercase">{cell.label}</span>
                  </div>
                </React.Fragment>
              ))}
            </div>

            <p className="mt-3 text-center text-[11px] font-semibold text-muted">{scheduleNote}</p>
          </Panel>

          {/* Hitungan partisipasi real-time */}
          <LiveTurnoutCard className="mx-0 max-w-none w-full" />
        </div>

        {/* Tombol aksi utama */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button to="/booth" variant="primary" size="md" className="w-full sm:w-auto">
            <Vote className="w-5 h-5 text-gold" />
            <span>{voter?.hasVoted ? 'LIHAT BUKTI COBLOS' : 'MASUK KE BILIK SUARA'}</span>
            <ArrowRight className="w-4 h-4" />
          </Button>

          <Button to="/verify-receipt" variant="teal" size="md" className="w-full sm:w-auto">
            <Shield className="w-4 h-4" />
            <span>CEK VALIDITAS BUKTI SUARA</span>
          </Button>
        </div>
      </section>

      {/* ================= 3 ATURAN EMAS ================= */}
      <section className={`${CONTAINER} mt-12 sm:mt-20`}>
        <div className="text-center mb-10">
          <Badge tone="gold" size="md" className="mb-3 shadow-board-xs">
            Standar Integritas
          </Badge>
          <h2 className="font-anton text-2xl sm:text-3xl text-ink uppercase tracking-wide">
            3 Aturan Emas Papan Pemilihan
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              number: '01',
              tone: 'teal',
              icon: <KeyRound className="w-4 h-4 text-gold" />,
              title: 'Zero-Linkability Mutlak',
              body:
                'Tabel pemilih dan kotak suara dipisah total tanpa relasi Foreign Key. Pilihan paslon Anda tidak dapat dihubungkan ke identitas Anda oleh siapa pun.',
              footer: 'Garansi Anonimitas 100%',
              footerClass: 'text-teal',
            },
            {
              number: '02',
              tone: 'gold',
              icon: <FileCheck className="w-4 h-4 text-ink" />,
              title: 'Tanda Terima Kriptografis',
              body:
                'Setelah mencoblos, Anda memperoleh token digital sebagai bukti sah bahwa hak suara Anda telah masuk ke kotak suara tanpa membuka siapa paslon pilihan Anda.',
              footer: 'Token Digital Unik & Teruji',
              footerClass: 'text-success',
            },
            {
              number: '03',
              tone: 'clay',
              icon: <Lock className="w-4 h-4 text-gold" />,
              title: 'Anti-Coblos Ganda Atomik',
              body:
                'Dilindungi penguncian terdistribusi Redis dan transaksi basis data atomik. Satu akun mahasiswa hanya diizinkan mencoblos tepat 1 kali dalam jendela pemilihan.',
              footer: 'Penguncian Real-time Redis',
              footerClass: 'text-clay',
            },
          ].map((card) => (
            <Panel
              key={card.number}
              className="flex flex-col overflow-hidden transition-transform hover:-translate-y-1"
            >
              <div
                className={`p-3 border-b-2 border-ink font-title text-sm tracking-wider uppercase flex items-center justify-between ${
                  card.tone === 'teal'
                    ? 'bg-teal text-white'
                    : card.tone === 'clay'
                    ? 'bg-clay text-white'
                    : card.tone === 'gold'
                    ? 'bg-gold text-ink'
                    : 'bg-paper text-ink'
                }`}
              >
                <span>KARTU {card.number}</span>
                {card.icon}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-black text-ink">{card.title}</h3>
                  <p className="mt-2 text-sm text-muted font-medium leading-relaxed">{card.body}</p>
                </div>
                <div
                  className={`mt-4 pt-3 border-t-2 border-dashed border-line text-xs font-bold ${card.footerClass}`}
                >
                  <CheckCircle className="w-3.5 h-3.5 inline mr-1" />
                  {card.footer}
                </div>
              </div>
            </Panel>
          ))}
        </div>
      </section>

      {/* ================= PETA 4 LANGKAH ================= */}
      <section className={`${CONTAINER} mt-20`}>
        <Panel size="lg" className="p-4 sm:p-6 lg:p-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 pb-4 border-b-2 border-line">
            <div>
              <h2 className="font-anton text-xl sm:text-2xl text-ink uppercase tracking-wide">
                Peta Jalur 4 Langkah Pencoblosan
              </h2>
              <p className="text-xs sm:text-sm text-muted font-semibold mt-1">
                Ikuti urutan petak permainan dari awal hingga stempel selesai
              </p>
            </div>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 list-none p-0 m-0">
            {[
              {
                number: '01',
                badge: 'bg-teal text-white',
                title: 'Autentikasi SSO',
                body: 'Masuk dengan akun Google resmi mahasiswa untuk verifikasi DPT.',
                cta: 'Mulai Sesi',
                ctaClass: 'text-teal',
                icon: <ChevronRight className="w-3 h-3" />,
              },
              {
                number: '02',
                badge: 'bg-ink text-white',
                title: 'Pilih Paslon',
                body: 'Tinjau visi & program kerja, lalu tentukan pilihan paslon di bilik suara.',
                cta: 'Tentukan Pilihan',
                ctaClass: 'text-ink',
                icon: <ChevronRight className="w-3 h-3" />,
              },
              {
                number: '03',
                badge: 'bg-gold text-ink',
                title: 'Verifikasi Turnstile',
                body: 'Selesaikan proteksi bot untuk mencegah manipulasi skrip otomatis.',
                cta: 'Proteksi Cloudflare',
                ctaClass: 'text-warn',
                icon: <ChevronRight className="w-3 h-3" />,
              },
              {
                number: '04',
                badge: 'bg-clay text-white',
                title: 'Simpan Bukti Coblos',
                body: 'Dapatkan tanda terima HMAC digital sebagai bukti sah partisipasi Anda.',
                cta: 'Koleksi Tanda Terima',
                ctaClass: 'text-clay',
                icon: <CheckCircle className="w-3 h-3" />,
              },
            ].map((step) => (
              <li
                key={step.number}
                className="bg-paper p-4 rounded-xl border-2 border-line flex flex-col justify-between hover:border-ink transition-colors"
              >
                <div>
                  <div
                    className={`w-8 h-8 rounded-lg font-title text-base flex items-center justify-center border-2 border-ink shadow-board-xs mb-3 ${step.badge}`}
                  >
                    {step.number}
                  </div>
                  <h4 className="font-black text-ink text-sm">{step.title}</h4>
                  <p className="text-xs text-muted mt-1 font-medium leading-relaxed">{step.body}</p>
                </div>
                <div className={`mt-3 text-[10px] font-bold flex items-center gap-1 ${step.ctaClass}`}>
                  <span>{step.cta}</span>
                  {step.icon}
                </div>
              </li>
            ))}
          </ol>
        </Panel>
      </section>
    </div>
  );
};
