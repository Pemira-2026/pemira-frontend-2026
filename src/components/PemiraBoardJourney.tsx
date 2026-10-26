import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Sparkles, 
  Vote, 
  Calendar, 
  Users, 
  CheckCircle2, 
  Award
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface BoardTile {
  id: string;
  type: 'go' | 'event' | 'chance' | 'booth' | 'reveal';
  number?: string;
  title: string;
  subtitle: string;
  badge?: string;
  dateBadge?: string;
  color: string;
  description: string;
  actionText?: string;
  actionLink?: string;
}

export const PemiraBoardJourney: React.FC = () => {
  const { voter } = useAuth();
  const [selectedTileId, setSelectedTileId] = useState<string>('go');
  const [diceRolling, setDiceRolling] = useState(false);
  const [diceValues, setDiceValues] = useState<[number, number]>([3, 5]);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);

  const tiles: BoardTile[] = [
    {
      id: 'go',
      type: 'go',
      title: 'GO!',
      subtitle: 'VERIFIKASI DPT & HAK SUARA',
      badge: voter ? 'DPT TERVERIFIKASI' : 'SILAKAN LOGIN',
      dateBadge: 'FASE 1',
      color: '#212e5d',
      description: 'Titik awal perjalanan demokrasi mahasiswa. Pastikan NIM dan akun email kampus Anda telah terdaftar aktif pada DPT (Daftar Pemilih Tetap) sebelum memasuki bilik suara.',
      actionText: voter ? 'Akun Anda Siap Memilih' : 'Coba Simulasi Login',
    },
    {
      id: 'step1',
      type: 'event',
      number: '1',
      title: 'SOMETHING BIG IS COMING',
      subtitle: 'PENETAPAN PASLON & NOMOR URUT',
      badge: '2 PASLON BEM & 9 HMJ',
      dateBadge: '2026',
      color: '#00828a',
      description: 'KPU secara resmi mempublikasikan berkas pasangan calon Presiden Mahasiswa (BEM), MPM, dan seluruh Ketua Himpunan Jurusan. Telusuri gagasan, visi misi, dan rekam jejak mereka.',
      actionText: 'Lihat Daftar Calon',
      actionLink: '/booth',
    },
    {
      id: 'step2',
      type: 'event',
      number: '2',
      title: 'SAVE THE DATE',
      subtitle: 'DEBAT TERBUKA & UJI GAGASAN',
      badge: 'LIVE STREAMING',
      dateBadge: '15 - 20 MARET',
      color: '#dca92b',
      description: 'Panggung adu ide dan solusi konkret atas problematika mahasiswa. Simak paparan program kerja unggulan dari masing-masing kandidat secara terbuka dan transparan.',
      actionText: 'Buka Jadwal Debat',
    },
    {
      id: 'chance',
      type: 'chance',
      number: '?',
      title: 'CHANCE CARD',
      subtitle: 'SUARA EMAS MAHASISWA',
      badge: 'KOTAK MISTERI',
      dateBadge: 'LUBER JURDIL',
      color: '#9f5550',
      description: 'Kartu Kesempatan! Hak suara Anda adalah penentu arah kebijakan ormawa dan advokasi kampus 1 tahun ke depan. Jangan golput, satu suara Anda sangat bernilai!',
      actionText: 'Tarik Kartu Aspirasi',
    },
    {
      id: 'booth',
      type: 'booth',
      number: '3',
      title: 'BILIK SUARA RESMI',
      subtitle: 'PENCOBLOSAN ZERO-LINKABILITY',
      badge: 'HARI PEMILIHAN',
      dateBadge: 'HARI INI BUKA',
      color: '#212e5d',
      description: 'Masuk ke bilik suara digital aman dan terenkripsi. Coblos pilihan terbaik Anda secara rahasia dan terima tanda terima digital HMAC-SHA256 tanpa bisa dilacak.',
      actionText: voter?.hasVoted ? 'Lihat Bukti Coblos' : 'Coblos Sekarang!',
      actionLink: '/booth',
    },
    {
      id: 'reveal',
      type: 'reveal',
      number: '★',
      title: 'REVEAL KABINET',
      subtitle: 'TALLY COUNT & QUORUM UNLOCK',
      badge: 'SELESAI PEMILIHAN',
      dateBadge: 'FINAL REKAP',
      color: '#232f64',
      description: 'Puncak pesta demokrasi! Buka kunci suara bersama oleh KPU dan Bawaslu melalui Dual-Control Key untuk mengumumkan pimpinan mahasiswa terpilih periode 2026/2027.',
      actionText: 'Lihat Panel Rekapitulasi',
    },
  ];

  const rollDice = () => {
    if (diceRolling) return;
    setDiceRolling(true);
    let count = 0;
    const interval = setInterval(() => {
      const d1 = Math.floor(Math.random() * 6) + 1;
      const d2 = Math.floor(Math.random() * 6) + 1;
      setDiceValues([d1, d2]);
      count++;
      if (count > 7) {
        clearInterval(interval);
        setDiceRolling(false);
        // Move to next tile on board
        setCurrentStepIndex((prev) => {
          const nextIndex = (prev + 1) % tiles.length;
          setSelectedTileId(tiles[nextIndex].id);
          return nextIndex;
        });
      }
    }, 80);
  };

  const selectedTile = tiles.find((t) => t.id === selectedTileId) || tiles[0];

  return (
    <div className="relative w-full max-w-6xl mx-auto my-6 p-4 sm:p-6 md:p-8 lg:p-10 rounded-3xl bg-[#f7f9fa] text-[#212e5d] shadow-[0_20px_50px_rgba(33,46,93,0.15)] border-4 border-[#212e5d] select-none overflow-hidden font-sans">
      
      {/* Background Subtle Halftone Grid Texture */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#212e5d 1.5px, transparent 1.5px)`,
          backgroundSize: '20px 20px',
        }}
      />

      {/* TOP HEADER: 3D DICE & "COMING SOON / THE ELECTION JOURNEY" HERO TITLE */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between pb-6 border-b-4 border-[#212e5d] gap-4">
        
        {/* Left: 3D Dice Pair & Roll Trigger */}
        <div className="flex items-center gap-4">
          <button
            onClick={rollDice}
            disabled={diceRolling}
            title="Klik untuk lempar dadu dan jelajahi alur pemilihan!"
            className="group relative flex items-center gap-3 bg-white hover:bg-slate-50 px-4 py-2.5 rounded-2xl border-3 border-[#212e5d] shadow-[4px_4px_0px_#212e5d] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer"
          >
            {/* 3D Dice Graphic */}
            <div className="flex items-center gap-1.5">
              {/* Die 1 */}
              <div className={`w-8 h-8 bg-white border-2 border-[#212e5d] rounded-lg shadow-[2px_2px_0px_#212e5d] flex items-center justify-center font-black text-sm text-[#212e5d] transition-transform ${diceRolling ? 'animate-bounce' : 'group-hover:rotate-6'}`}>
                {diceValues[0]}
              </div>
              {/* Die 2 */}
              <div className={`w-8 h-8 bg-[#212e5d] text-white border-2 border-[#212e5d] rounded-lg shadow-[2px_2px_0px_#212e5d] flex items-center justify-center font-black text-sm transition-transform ${diceRolling ? 'animate-spin' : 'group-hover:-rotate-6'}`}>
                {diceValues[1]}
              </div>
            </div>

            <div className="text-left">
              <span className="block text-[10px] font-black uppercase tracking-wider text-[#57607e]">Kocok Dadu</span>
              <span className="font-bebas text-base text-[#212e5d] tracking-wide group-hover:text-[#00828a] transition-colors">
                {diceRolling ? 'Menggelinding...' : 'Roll The Dice! 🎲'}
              </span>
            </div>
          </button>

          <div className="hidden sm:flex flex-col">
            <span className="text-xs font-semibold text-[#57607e] max-w-[160px] leading-tight">
              Klik dadu untuk memindahkan pion
            </span>
            <span className="text-[10px] font-bold text-[#00828a] mt-0.5">
              Posisi Pion: Petak {currentStepIndex + 1} dari {tiles.length}
            </span>
          </div>
        </div>

        {/* Center / Right: Big 3D Angled Title Matching Poster */}
        <div className="text-center md:text-right">
          <div className="inline-block relative">
            <span className="font-anton text-3xl sm:text-5xl md:text-6xl tracking-tight text-[#212e5d] uppercase block leading-none transform -rotate-1 drop-shadow-[2px_2px_0px_rgba(220,169,43,0.8)]">
              COMING SOON
            </span>
            <span className="block font-bebas text-sm sm:text-lg tracking-widest text-[#00828a] uppercase mt-1">
              • THE ELECTION BOARD JOURNEY 2026 •
            </span>
          </div>
        </div>
      </div>

      {/* ================= MAIN INTERACTIVE MONOPOLY TRACK ================= */}
      <div className="relative z-10 mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">

        {/* Left 7 Columns: THE BOARD TILES TRACK */}
        <div className="md:col-span-7 flex flex-col justify-between">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">

            {/* TILE 0: THE ICONIC "GO!" CORNER TILE */}
            <div
              onClick={() => setSelectedTileId('go')}
              className={`cursor-pointer rounded-2xl p-4 border-3 transition-all relative flex flex-col justify-between min-h-[140px] group ${
                selectedTileId === 'go'
                  ? 'bg-white border-[#212e5d] shadow-[5px_5px_0px_#212e5d] ring-2 ring-[#212e5d]/30'
                  : 'bg-white/80 border-[#212e5d]/60 hover:border-[#212e5d] hover:bg-white shadow-[3px_3px_0px_#212e5d]'
              }`}
            >
              {/* Corner Badge */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black bg-[#dca92b] text-[#212e5d] px-2 py-0.5 rounded border border-[#212e5d]">
                  START
                </span>
                <span className="text-xs text-[#57607e] font-mono font-bold">#00</span>
              </div>

              {/* Big 3D "GO!" Typography with Arrow */}
              <div className="my-2 text-center">
                <div className="font-anton text-4xl sm:text-5xl tracking-normal text-[#212e5d] drop-shadow-[2px_2px_0px_#dca92b] leading-none inline-flex items-center gap-1 group-hover:scale-105 transition-transform">
                  <span>GO!</span>
                  <ArrowRight className="w-6 h-6 stroke-[3.5] text-[#9f5550] group-hover:translate-x-1 transition-transform" />
                </div>
                <div className="text-[10px] font-black text-[#57607e] uppercase tracking-wider mt-1">
                  CEK DPT KAMPUS
                </div>
              </div>

              {/* Verified Status Dot */}
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-bold text-[#00828a]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{voter ? 'DPT Aktif' : 'Login Mahasiswa'}</span>
              </div>
            </div>

            {/* TILE 1: SOMETHING BIG IS COMING 2026 */}
            <div
              onClick={() => setSelectedTileId('step1')}
              className={`cursor-pointer rounded-2xl p-4 border-3 transition-all relative flex flex-col justify-between min-h-[140px] group ${
                selectedTileId === 'step1'
                  ? 'bg-white border-[#00828a] shadow-[5px_5px_0px_#00828a] ring-2 ring-[#00828a]/30'
                  : 'bg-white/80 border-[#212e5d]/60 hover:border-[#00828a] hover:bg-white shadow-[3px_3px_0px_#212e5d]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xl font-black font-anton text-[#00828a]">1</span>
                <span className="text-[9px] font-black bg-[#efefef] text-[#57607e] px-1.5 py-0.5 rounded border border-[#c8d1d9]">
                  2026
                </span>
              </div>

              <div className="my-1.5">
                <div className="text-xs sm:text-sm font-black text-[#212e5d] leading-tight font-serif uppercase tracking-tight">
                  SOMETHING BIG IS COMING
                </div>
                <div className="text-[10px] font-semibold text-[#57607e] mt-1 line-clamp-2">
                  Penetapan Paslon & Publikasi Visi Misi
                </div>
              </div>

              <div className="text-[10px] font-bold text-[#00828a] flex items-center gap-1">
                <Users className="w-3.5 h-3.5" />
                <span>2 BEM • 9 HMJ</span>
              </div>
            </div>

            {/* TILE 2: SAVE THE DATE */}
            <div
              onClick={() => setSelectedTileId('step2')}
              className={`cursor-pointer rounded-2xl p-4 border-3 transition-all relative flex flex-col justify-between min-h-[140px] group ${
                selectedTileId === 'step2'
                  ? 'bg-white border-[#dca92b] shadow-[5px_5px_0px_#dca92b] ring-2 ring-[#dca92b]/30'
                  : 'bg-white/80 border-[#212e5d]/60 hover:border-[#dca92b] hover:bg-white shadow-[3px_3px_0px_#212e5d]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xl font-black font-anton text-[#dca92b]">2</span>
                <span className="text-[9px] font-black bg-[#dca92b]/20 text-[#212e5d] px-1.5 py-0.5 rounded border border-[#dca92b]">
                  DEBAT
                </span>
              </div>

              <div className="my-1.5">
                <div className="text-xs sm:text-sm font-black text-[#212e5d] leading-tight font-serif uppercase tracking-tight">
                  SAVE THE DATE
                </div>
                <div className="text-[10px] font-semibold text-[#57607e] mt-1 line-clamp-2">
                  Panggung Debat & Uji Gagasan Terbuka
                </div>
              </div>

              <div className="text-[10px] font-bold text-[#dca92b] flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>15 - 20 Maret</span>
              </div>
            </div>

            {/* TILE 3: THE HALFTONE QUESTION MARK "?" (CHANCE CARD) */}
            <div
              onClick={() => setSelectedTileId('chance')}
              className={`cursor-pointer rounded-2xl p-4 border-3 transition-all relative flex flex-col justify-between min-h-[140px] group overflow-hidden ${
                selectedTileId === 'chance'
                  ? 'bg-white border-[#9f5550] shadow-[5px_5px_0px_#9f5550] ring-2 ring-[#9f5550]/30'
                  : 'bg-white/80 border-[#212e5d]/60 hover:border-[#9f5550] hover:bg-white shadow-[3px_3px_0px_#212e5d]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-black bg-[#9f5550] text-white px-2 py-0.5 rounded border border-[#212e5d]">
                  CHANCE
                </span>
                <Sparkles className="w-3.5 h-3.5 text-[#dca92b] animate-spin" />
              </div>

              {/* Iconic Halftone Mystery '?' */}
              <div className="my-1 text-center relative">
                <span className="font-anton text-4xl sm:text-5xl text-[#9f5550] leading-none drop-shadow-[2px_2px_0px_#212e5d]">
                  ?
                </span>
                <span className="block text-[10px] font-black text-[#212e5d] uppercase tracking-wider mt-0.5">
                  KOTAK MISTERI
                </span>
              </div>

              <div className="text-[10px] font-bold text-[#9f5550] text-center">
                Aspirasi Mahasiswa
              </div>
            </div>

            {/* TILE 4: BILIK SUARA RESMI (VOTING BOOTH) */}
            <div
              onClick={() => setSelectedTileId('booth')}
              className={`cursor-pointer rounded-2xl p-4 border-3 transition-all relative flex flex-col justify-between min-h-[140px] group ${
                selectedTileId === 'booth'
                  ? 'bg-white border-[#212e5d] shadow-[5px_5px_0px_#212e5d] ring-2 ring-[#212e5d]/30'
                  : 'bg-white/80 border-[#212e5d]/60 hover:border-[#212e5d] hover:bg-white shadow-[3px_3px_0px_#212e5d]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xl font-black font-anton text-[#212e5d]">3</span>
                <span className="text-[9px] font-black bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded border border-emerald-300">
                  LIVE
                </span>
              </div>

              <div className="my-1.5">
                <div className="text-xs sm:text-sm font-black text-[#212e5d] leading-tight font-anton uppercase tracking-wider">
                  BILIK SUARA
                </div>
                <div className="text-[10px] font-semibold text-[#57607e] mt-1 line-clamp-2">
                  Zero-Linkability & Enkripsi HMAC
                </div>
              </div>

              <div className="text-[10px] font-black text-emerald-700 flex items-center gap-1">
                <Vote className="w-3.5 h-3.5 text-emerald-600" />
                <span>Pencoblosan</span>
              </div>
            </div>

            {/* TILE 5: REVEAL KABINET */}
            <div
              onClick={() => setSelectedTileId('reveal')}
              className={`cursor-pointer rounded-2xl p-4 border-3 transition-all relative flex flex-col justify-between min-h-[140px] group overflow-hidden ${
                selectedTileId === 'reveal'
                  ? 'bg-white border-[#232f64] shadow-[5px_5px_0px_#232f64] ring-2 ring-[#232f64]/30'
                  : 'bg-white/80 border-[#212e5d]/60 hover:border-[#232f64] hover:bg-white shadow-[3px_3px_0px_#212e5d]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-black bg-[#232f64] text-white px-2 py-0.5 rounded border border-[#212e5d]">
                  FINAL
                </span>
                <Award className="w-3.5 h-3.5 text-[#dca92b]" />
              </div>

              {/* Silhouette Graphics & Title */}
              <div className="my-1 text-center">
                <div className="font-anton text-xs sm:text-sm text-[#232f64] uppercase tracking-wider leading-tight">
                  REVEAL KABINET
                </div>
                {/* Silhouette Illustration */}
                <div className="mt-1 flex items-center justify-center gap-1 opacity-70 text-base">
                  👥🙌🎉
                </div>
              </div>

              <div className="text-[10px] font-bold text-[#232f64] text-center">
                Quorum Tally Unlock
              </div>
            </div>

          </div>

          {/* FANNED "START" CARDS AT BOTTOM (Matching the poster layout) */}
          <div className="mt-5 hidden sm:flex items-center gap-3">
            <span className="text-xs font-bold text-[#57607e] uppercase tracking-wider">
              KARTU PINTASAN PEMIRA:
            </span>
            <div className="flex items-center -space-x-3">
              <div 
                onClick={() => setSelectedTileId('go')}
                className="w-20 h-12 bg-[#efefef] rounded-lg border-2 border-[#c8d1d9] shadow-md rotate-[-8deg] flex items-center justify-center hover:rotate-0 hover:scale-110 hover:z-20 transition-all cursor-pointer"
              >
                <span className="text-[#212e5d] font-bebas text-xs tracking-wider">START</span>
              </div>
              <div 
                onClick={() => setSelectedTileId('chance')}
                className="w-20 h-12 bg-[#00828a] rounded-lg border-2 border-white shadow-md rotate-[-2deg] flex items-center justify-center hover:rotate-0 hover:scale-110 hover:z-20 transition-all cursor-pointer"
              >
                <span className="text-white font-bebas text-xs tracking-wider">CHANCE</span>
              </div>
              <div 
                onClick={() => setSelectedTileId('booth')}
                className="w-20 h-12 bg-[#9f5550] rounded-lg border-2 border-white shadow-md rotate-[6deg] flex items-center justify-center hover:rotate-0 hover:scale-110 hover:z-20 transition-all cursor-pointer"
              >
                <span className="text-white font-bebas text-xs tracking-wider">VOTE!</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 Columns: ACTIVE TILE DETAIL CARD (MONOPOLY CARD INSPEC) */}
        <div className="md:col-span-5 bg-white rounded-2xl p-5 sm:p-6 border-3 border-[#212e5d] shadow-[6px_6px_0px_#212e5d] flex flex-col justify-between">
          <div>
            {/* Header Ribbon of the Card */}
            <div 
              className="p-3 -mx-5 -mt-5 sm:-mx-6 sm:-mt-6 rounded-t-xl text-white font-bebas text-sm sm:text-base tracking-widest flex items-center justify-between border-b-3 border-[#212e5d]"
              style={{ backgroundColor: selectedTile.color }}
            >
              <span>{selectedTile.dateBadge || 'TAHAPAN PEMIRA'}</span>
              <span className="bg-white/20 px-2 py-0.5 rounded text-xs">{selectedTile.badge}</span>
            </div>

            <div className="mt-5">
              <span className="text-[11px] font-black text-[#57607e] uppercase tracking-wider block">
                {selectedTile.subtitle}
              </span>
              <h3 className="font-anton text-2xl sm:text-3xl text-[#212e5d] uppercase tracking-tight mt-1 leading-tight">
                {selectedTile.title}
              </h3>

              <div className="h-1.5 w-16 bg-[#dca92b] rounded-full my-3"></div>

              <p className="text-sm text-[#57607e] font-medium leading-relaxed">
                {selectedTile.description}
              </p>

              {/* Status Box for Voter */}
              <div className="mt-4 p-3 bg-[#f7f9fa] rounded-xl border-2 border-dashed border-[#c8d1d9] flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#00828a] text-white flex items-center justify-center font-black text-xs shrink-0">
                  ✓
                </div>
                <div className="text-xs">
                  <div className="font-black text-[#212e5d]">
                    {voter ? `Masuk sebagai: ${voter.fullName}` : 'Pemilih Belum Login'}
                  </div>
                  <div className="text-[#57607e] font-semibold text-[11px]">
                    {voter ? `${voter.major} • ${voter.nim}` : 'Silakan login SSO untuk akses bilik suara'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Button at bottom of inspector card */}
          <div className="mt-6 pt-4 border-t-2 border-[#c8d1d9]">
            {selectedTile.actionLink ? (
              <Link
                to={selectedTile.actionLink}
                className="w-full py-3.5 px-4 rounded-xl bg-[#212e5d] hover:bg-[#232f64] text-white font-bebas text-base tracking-wider border-2 border-[#212e5d] shadow-[3px_3px_0px_#212e5d] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2 group"
              >
                <span>{selectedTile.actionText || 'BUKA HALAMAN'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : (
              <button
                onClick={rollDice}
                className="w-full py-3.5 px-4 rounded-xl bg-[#dca92b] hover:bg-[#c99723] text-[#212e5d] font-bebas text-base tracking-wider border-2 border-[#212e5d] shadow-[3px_3px_0px_#212e5d] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2 group"
              >
                <Sparkles className="w-4 h-4 text-[#212e5d]" />
                <span>{selectedTile.actionText || 'JELAJAHI TAHAPAN INI'}</span>
              </button>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
