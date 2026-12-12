import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Vote,
  Shield,
  KeyRound,
  Sparkles,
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

interface HomePageProps {
  onOpenDevModal?: () => void;
}

/** Kontainer standar seluruh halaman: lebar & padding yang sama. */
const CONTAINER = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8';

export const HomePage: React.FC<HomePageProps> = ({ onOpenDevModal }) => {
  const { voter } = useAuth();
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 28, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const timeCells = [
    { label: 'Jam', value: timeLeft.hours },
    { label: 'Menit', value: timeLeft.minutes },
    { label: 'Detik', value: timeLeft.seconds, accent: true },
  ];

  return (
    <div className="relative overflow-hidden pb-20 text-ink">
      {/* Strip dekoratif atas */}
      <div className="bg-ink h-2.5 w-full border-b-2 border-ink-deep" aria-hidden="true" />

      {/* ================= HERO ================= */}
      <section className={`${CONTAINER} pt-8 sm:pt-12 text-center`}>
        <h1 className="font-anton text-4xl sm:text-6xl tracking-wide text-ink leading-tight uppercase">
          Gunakan Hak Suaramu. <br />
          <span className="relative inline-block mt-2">
            <span className="relative z-10 text-teal">Aman, Rahasia &amp; Terverifikasi</span>
            <span className="absolute bottom-2 left-0 w-full h-4 bg-gold -z-0 rounded-sm rotate-[-0.5deg]" />
          </span>
        </h1>

        <p className="mt-5 text-base sm:text-lg text-muted max-w-2xl mx-auto font-semibold leading-relaxed">
          Sistem e-voting generasi baru berstandar{' '}
          <strong className="text-ink underline decoration-gold decoration-4">Zero-Linkability</strong>.
          Pilihan Anda dijamin 100% anonim dan tidak dapat dilacak oleh siapa pun.
        </p>

        <div className="mt-8">
          <PemiraBoardJourney />
        </div>

        {/* Hitung mundur */}
        <Panel className="mt-8 max-w-md mx-auto p-5">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Clock className="w-4 h-4 text-clay" />
            <span className="font-title text-sm tracking-wider text-ink">
              SISA WAKTU PEMILIHAN HARI INI
            </span>
          </div>

          <div className="flex items-center justify-center gap-2 sm:gap-3">
            {timeCells.map((cell, index) => (
              <React.Fragment key={cell.label}>
                {index > 0 && <span className="text-2xl font-black text-line">:</span>}
                <div className="flex flex-col items-center bg-paper px-3 py-2 rounded-xl border-2 border-line min-w-[70px]">
                  <span
                    className={`text-2xl sm:text-3xl font-black font-mono ${
                      cell.accent ? 'text-clay' : 'text-ink'
                    }`}
                  >
                    {String(cell.value).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] text-muted font-bold uppercase">{cell.label}</span>
                </div>
              </React.Fragment>
            ))}
          </div>
        </Panel>

        {/* Hitungan partisipasi real-time */}
        <LiveTurnoutCard />

        {/* Tombol aksi utama */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button to="/booth" variant="primary" size="lg" className="w-full sm:w-auto">
            <Vote className="w-5 h-5 text-gold" />
            <span>{voter?.hasVoted ? 'LIHAT BUKTI COBLOS' : 'MASUK KE BILIK SUARA'}</span>
            <ArrowRight className="w-4 h-4" />
          </Button>

          {onOpenDevModal && !voter && (
            <Button
              variant="outline"
              size="lg"
              onClick={onOpenDevModal}
              className="w-full sm:w-auto"
            >
              <Sparkles className="w-4 h-4 text-gold" />
              <span>COBA SIMULASI AKUN (DEV)</span>
            </Button>
          )}

          <Button to="/verify-receipt" variant="teal" size="lg" className="w-full sm:w-auto">
            <Shield className="w-4 h-4" />
            <span>CEK VALIDITAS BUKTI SUARA</span>
          </Button>
        </div>
      </section>

      {/* ================= 3 ATURAN EMAS ================= */}
      <section className={`${CONTAINER} mt-20`}>
        <div className="text-center mb-10">
          <Badge tone="gold" size="md" className="mb-3 shadow-board-xs">
            Standar Integritas
          </Badge>
          <h2 className="font-anton text-3xl sm:text-4xl text-ink uppercase tracking-wide">
            3 Aturan Emas Papan Pemilihan
          </h2>
          <p className="mt-2 text-sm text-muted font-semibold max-w-xl mx-auto">
            Prinsip kriptografi yang menjamin asas LUBER &amp; JURDIL terlaksana tanpa cela
          </p>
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
              tone: 'paper',
              icon: <FileCheck className="w-4 h-4 text-teal" />,
              title: 'Tanda Terima Kriptografis',
              body:
                'Setelah mencoblos, Anda memperoleh token HMAC-SHA256 digital sebagai bukti sah bahwa hak suara Anda telah masuk ke kotak suara tanpa membuka siapa paslon pilihan Anda.',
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
                    : 'bg-paper text-ink'
                }`}
              >
                <span>KARTU {card.number}</span>
                {card.icon}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-black text-ink">{card.title}</h3>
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
        <Panel size="lg" className="p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 pb-4 border-b-2 border-line">
            <div>
              <h2 className="font-anton text-2xl sm:text-3xl text-ink uppercase tracking-wide">
                Peta Jalur 4 Langkah Pencoblosan
              </h2>
              <p className="text-xs sm:text-sm text-muted font-semibold mt-1">
                Ikuti urutan petak permainan dari awal hingga stempel selesai
              </p>
            </div>
            <div className="stamp-rubber">LANGKAH RESMI</div>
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
