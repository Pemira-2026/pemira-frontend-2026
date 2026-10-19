import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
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
  ChevronRight
} from 'lucide-react';
import { RecruitmentBoardDemo } from '../components/RecruitmentBoardDemo';
import { BoardGameBackgroundDecor } from '../components/BoardGameBackgroundDecor';

interface HomePageProps {
  onOpenDevModal?: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenDevModal }) => {
  const { voter } = useAuth();
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 28, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative overflow-hidden pb-20 text-[#212e5d]">
      
      {/* Background Monopoly Track & Dice Decor on Left/Right Gutters */}
      <BoardGameBackgroundDecor />

      {/* Top Decorative Stripe (#212e5d) */}
      <div className="bg-[#212e5d] h-2.5 w-full border-b-2 border-[#232f64]" />

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 text-center">

        <h1 className="font-anton text-4xl sm:text-6xl tracking-wide text-[#212e5d] leading-tight uppercase">
          Gunakan Hak Suaramu. <br />
          <span className="relative inline-block mt-2">
            <span className="relative z-10 text-[#00828a]">Aman, Rahasia & Terverifikasi</span>
            <span className="absolute bottom-2 left-0 w-full h-4 bg-[#dca92b] -z-0 rounded-sm rotate-[-0.5deg]"></span>
          </span>
        </h1>

        <p className="mt-5 text-base sm:text-lg text-[#57607e] max-w-2xl mx-auto font-semibold leading-relaxed">
          Sistem e-voting generasi baru berstandar <strong className="text-[#212e5d] underline decoration-[#dca92b] decoration-4">Zero-Linkability</strong>.
          Pilihan Anda dijamin 100% anonim dan tidak dapat dilacak oleh siapa pun.
        </p>

        {/* ================= THE MONOPOLY BOARD COMPONENT ================= */}
        <div className="mt-8">
          <RecruitmentBoardDemo />
        </div>

        {/* Live Countdown Card (Game Turn Timer) */}
        <div className="mt-8 max-w-md mx-auto bg-white rounded-2xl p-5 border-3 border-[#212e5d] shadow-[4px_4px_0px_0px_#212e5d]">
          <div className="flex items-center justify-center gap-2 text-xs font-black text-[#212e5d] uppercase tracking-wider mb-2">
            <Clock className="w-4 h-4 text-[#9f5550]" />
            <span className="font-bebas text-sm tracking-wider">SISA WAKTU PEMILIHAN HARI INI</span>
          </div>
          
          <div className="flex items-center justify-center gap-3">
            <div className="flex flex-col items-center bg-[#efefef] px-3 py-2 rounded-xl border-2 border-[#c8d1d9] min-w-[70px]">
              <span className="text-2xl sm:text-3xl font-black font-mono text-[#212e5d]">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="text-[10px] text-[#57607e] font-bold uppercase">Jam</span>
            </div>
            <span className="text-2xl font-black text-[#c8d1d9]">:</span>
            <div className="flex flex-col items-center bg-[#efefef] px-3 py-2 rounded-xl border-2 border-[#c8d1d9] min-w-[70px]">
              <span className="text-2xl sm:text-3xl font-black font-mono text-[#212e5d]">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="text-[10px] text-[#57607e] font-bold uppercase">Menit</span>
            </div>
            <span className="text-2xl font-black text-[#c8d1d9]">:</span>
            <div className="flex flex-col items-center bg-[#efefef] px-3 py-2 rounded-xl border-2 border-[#c8d1d9] min-w-[70px]">
              <span className="text-2xl sm:text-3xl font-black font-mono text-[#9f5550]">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
              <span className="text-[10px] text-[#57607e] font-bold uppercase">Detik</span>
            </div>
          </div>
        </div>

        {/* Big Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/booth"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#212e5d] hover:bg-[#232f64] text-white font-bebas text-lg tracking-wider border-3 border-[#212e5d] shadow-[4px_4px_0px_0px_#212e5d] transition-all flex items-center justify-center gap-2 group active:translate-x-0.5 active:translate-y-0.5"
          >
            <Vote className="w-5 h-5 text-[#dca92b]" />
            <span>{voter?.hasVoted ? 'LIHAT BUKTI COBLOS' : 'MASUK KE BILIK SUARA'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          {onOpenDevModal && !voter && (
            <button
              onClick={onOpenDevModal}
              className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white hover:bg-slate-50 text-[#212e5d] font-bebas text-base tracking-wider border-2 border-[#212e5d] shadow-[3px_3px_0px_0px_#212e5d] transition-all flex items-center justify-center gap-2 active:translate-x-0.5 active:translate-y-0.5"
            >
              <Sparkles className="w-4 h-4 text-[#dca92b]" />
              <span>COBA SIMULASI AKUN (DEV)</span>
            </button>
          )}

          <Link
            to="/verify-receipt"
            className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white hover:bg-slate-50 text-[#00828a] font-bebas text-base tracking-wider border-2 border-[#212e5d] shadow-[3px_3px_0px_0px_#212e5d] transition-all flex items-center justify-center gap-2 active:translate-x-0.5 active:translate-y-0.5"
          >
            <Shield className="w-4 h-4 text-[#00828a]" />
            <span>CEK VALIDITAS BUKTI SUARA</span>
          </Link>
        </div>
      </section>

      {/* ================= 3 GOLDEN RULES (BOARD CARDS) ================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="text-center mb-10">
          <div className="inline-block bg-[#dca92b] text-[#212e5d] font-bebas text-sm px-3 py-0.5 rounded border-2 border-[#212e5d] shadow-[2px_2px_0px_0px_#212e5d] mb-2 uppercase tracking-wider">
            Standar Integritas
          </div>
          <h2 className="font-anton text-3xl sm:text-4xl text-[#212e5d] uppercase tracking-wide">3 Aturan Emas Papan Pemilihan</h2>
          <p className="mt-1 text-sm text-[#57607e] font-semibold">Prinsip kriptografi yang menjamin asas LUBER & JURDIL terlaksana tanpa cela</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white rounded-2xl border-3 border-[#212e5d] shadow-[4px_4px_0px_0px_#212e5d] overflow-hidden flex flex-col transition-transform hover:-translate-y-1">
            <div className="bg-[#00828a] text-white p-3 border-b-2 border-[#212e5d] font-bebas text-sm tracking-wider uppercase flex items-center justify-between">
              <span>KARTU PERLINDUNGAN #01</span>
              <KeyRound className="w-4 h-4 text-[#dca92b]" />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-black text-[#212e5d]">Zero-Linkability Mutlak</h3>
                <p className="mt-2 text-sm text-[#57607e] font-medium leading-relaxed">
                  Tabel pemilih dan kotak suara dipisah total tanpa relasi Foreign Key. Pilihan paslon Anda tidak dapat dihubungkan ke identitas Anda oleh siapa pun.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t-2 border-dashed border-[#c8d1d9] text-xs font-bold text-[#00828a]">
                ✓ Garansi Anonimitas 100%
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl border-3 border-[#212e5d] shadow-[4px_4px_0px_0px_#212e5d] overflow-hidden flex flex-col transition-transform hover:-translate-y-1">
            <div className="bg-[#212e5d] text-white p-3 border-b-2 border-[#212e5d] font-bebas text-sm tracking-wider uppercase flex items-center justify-between">
              <span>KARTU VERIFIKASI #02</span>
              <FileCheck className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-black text-[#212e5d]">Tanda Terima Kriptografis</h3>
                <p className="mt-2 text-sm text-[#57607e] font-medium leading-relaxed">
                  Setelah mencoblos, Anda memperoleh token HMAC-SHA256 digital sebagai bukti sah bahwa hak suara Anda telah masuk ke kotak suara tanpa membuka siapa paslon pilihan Anda.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t-2 border-dashed border-[#c8d1d9] text-xs font-bold text-emerald-700">
                ✓ Token Digital Unik & Teruji
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl border-3 border-[#212e5d] shadow-[4px_4px_0px_0px_#212e5d] overflow-hidden flex flex-col transition-transform hover:-translate-y-1">
            <div className="bg-[#9f5550] text-white p-3 border-b-2 border-[#212e5d] font-bebas text-sm tracking-wider uppercase flex items-center justify-between">
              <span>KARTU KEADILAN #03</span>
              <Lock className="w-4 h-4 text-[#dca92b]" />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-black text-[#212e5d]">Anti-Coblos Ganda Atomik</h3>
                <p className="mt-2 text-sm text-[#57607e] font-medium leading-relaxed">
                  Dilindungi penguncian terdistribusi Redis dan transaksi basis data atomik. Satu akun mahasiswa hanya diizinkan mencoblos tepat 1 kali dalam jendela pemilihan.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t-2 border-dashed border-[#c8d1d9] text-xs font-bold text-[#9f5550]">
                ✓ Penguncian Real-time Redis
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 4 STEPS TO VOTE (TRACK TILES) ================= */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="bg-white p-6 sm:p-10 rounded-2xl border-4 border-[#212e5d] shadow-[5px_5px_0px_0px_#212e5d]">
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 pb-4 border-b-2 border-[#c8d1d9]">
            <div>
              <h2 className="font-anton text-2xl sm:text-3xl text-[#212e5d] uppercase tracking-wide">
                Peta Jalur 4 Langkah Pencoblosan
              </h2>
              <p className="text-xs sm:text-sm text-[#57607e] font-semibold">Ikuti urutan petak permainan dari awal hingga stempel selesai</p>
            </div>
            <div className="stamp-rubber">
              LANGKAH RESMI
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Step 1 */}
            <div className="bg-[#efefef] p-4 rounded-xl border-2 border-[#c8d1d9] flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 rounded-lg bg-[#00828a] text-white font-bebas text-base flex items-center justify-center border-2 border-[#212e5d] shadow-[1px_1px_0px_0px_#000] mb-3">
                  01
                </div>
                <h4 className="font-black text-[#212e5d] text-sm">Autentikasi SSO</h4>
                <p className="text-xs text-[#57607e] mt-1 font-medium leading-relaxed">
                  Masuk dengan akun Google resmi mahasiswa untuk verifikasi DPT.
                </p>
              </div>
              <div className="mt-3 text-[10px] font-bold text-[#00828a] flex items-center gap-1">
                <span>Mulai Sesi</span>
                <ChevronRight className="w-3 h-3" />
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-[#efefef] p-4 rounded-xl border-2 border-[#c8d1d9] flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 rounded-lg bg-[#212e5d] text-white font-bebas text-base flex items-center justify-center border-2 border-[#212e5d] shadow-[1px_1px_0px_0px_#000] mb-3">
                  02
                </div>
                <h4 className="font-black text-[#212e5d] text-sm">Pilih Paslon</h4>
                <p className="text-xs text-[#57607e] mt-1 font-medium leading-relaxed">
                  Tinjau visi & program kerja, lalu tentukan pilihan paslon di bilik suara.
                </p>
              </div>
              <div className="mt-3 text-[10px] font-bold text-[#212e5d] flex items-center gap-1">
                <span>Tentukan Pilihan</span>
                <ChevronRight className="w-3 h-3" />
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-[#efefef] p-4 rounded-xl border-2 border-[#c8d1d9] flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 rounded-lg bg-[#dca92b] text-[#212e5d] font-bebas text-base flex items-center justify-center border-2 border-[#212e5d] shadow-[1px_1px_0px_0px_#000] mb-3">
                  03
                </div>
                <h4 className="font-black text-[#212e5d] text-sm">Verifikasi Turnstile</h4>
                <p className="text-xs text-[#57607e] mt-1 font-medium leading-relaxed">
                  Selesaikan proteksi bot untuk mencegah manipulasi skrip otomatis.
                </p>
              </div>
              <div className="mt-3 text-[10px] font-bold text-[#dca92b] flex items-center gap-1">
                <span>Proteksi Cloudflare</span>
                <ChevronRight className="w-3 h-3" />
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-[#efefef] p-4 rounded-xl border-2 border-[#c8d1d9] flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 rounded-lg bg-[#9f5550] text-white font-bebas text-base flex items-center justify-center border-2 border-[#212e5d] shadow-[1px_1px_0px_0px_#000] mb-3">
                  04
                </div>
                <h4 className="font-black text-[#212e5d] text-sm">Simpan Bukti Coblos</h4>
                <p className="text-xs text-[#57607e] mt-1 font-medium leading-relaxed">
                  Dapatkan tanda terima HMAC digital sebagai bukti sah partisipasi Anda.
                </p>
              </div>
              <div className="mt-3 text-[10px] font-bold text-[#9f5550] flex items-center gap-1">
                <span>Koleksi Tanda Terima</span>
                <CheckCircle className="w-3 h-3" />
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
