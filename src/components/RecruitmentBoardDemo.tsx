import React, { useState } from 'react';
import { 
  Search, 
  Clock, 
  AlertCircle, 
  ArrowUp, 
  ArrowRight, 
  ArrowDown, 
  ArrowLeft, 
  MessageSquare, 
  Users, 
  UserCheck, 
  Dices,
  Sparkles
} from 'lucide-react';

export const RecruitmentBoardDemo: React.FC = () => {
  const [activeTile, setActiveTile] = useState<string>('register');
  const [diceRolling, setDiceRolling] = useState(false);
  const [diceValue, setDiceValue] = useState(6);

  const rollDice = () => {
    if (diceRolling) return;
    setDiceRolling(true);
    let count = 0;
    const interval = setInterval(() => {
      setDiceValue(Math.floor(Math.random() * 6) + 1);
      count++;
      if (count > 6) {
        clearInterval(interval);
        setDiceRolling(false);
      }
    }, 80);
  };

  return (
    <div className="relative w-full max-w-6xl mx-auto my-4 sm:my-8 p-3 sm:p-6 md:p-8 lg:p-10 rounded-2xl sm:rounded-3xl bg-paper text-ink shadow-2xl border-2 sm:border-4 border-line select-none overflow-hidden font-sans">
      
      {/* Background Paper Texture & Subtle Grid Accent */}
      <div 
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#57607e 1px, transparent 1px), radial-gradient(#57607e 1px, #efefef 1px)`,
          backgroundSize: '24px 24px',
          backgroundPosition: '0 0, 12px 12px'
        }}
      />

      {/* TOP-LEFT CORNER TAPE / RIBBON (#9f5550 Terracotta Maroon) */}
      <div className="absolute -top-2 -left-20 sm:-left-16 rotate-[-34deg] z-20 shadow-md pointer-events-none scale-75 sm:scale-100 origin-top-left">
        <div className="bg-clay text-white font-bebas text-xs sm:text-base tracking-widest px-16 sm:px-20 py-0.5 sm:py-1 uppercase border-y-2 border-white/70 shadow-inner flex items-center gap-2 sm:gap-3">
          <span>OPEN RECRUITMENT</span>
          <span>•</span>
          <span>OPEN RECRUITMENT</span>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        
        {/* ================= LEFT SECTION: BRANDING & START CARDS ================= */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full pt-10 sm:pt-16 lg:pt-16">
          <div className="mt-2 text-center lg:text-left">
            {/* Title with Magnifying Glass Graphic (Anton Font, Primary Navy #212e5d) */}
            <div className="relative inline-block mb-3 max-w-full">
              <div className="flex items-center justify-center lg:justify-start gap-1.5 flex-nowrap">
                <span className="relative inline-flex items-center justify-center shrink-0">
                  <Search className="w-7 h-7 sm:w-10 sm:h-10 text-ink stroke-[3.5] inline-block drop-shadow-sm" />
                  <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold absolute -top-1.5 -right-1 animate-pulse" />
                </span>
                <span className="font-anton text-2xl sm:text-4xl md:text-5xl tracking-normal text-ink whitespace-nowrap uppercase">
                  pen Recruitment
                </span>
              </div>
              <div className="h-1.5 sm:h-2 w-full bg-ink rounded-full mt-1.5"></div>
            </div>

            <p className="text-muted text-xs sm:text-sm mt-2 sm:mt-3 font-semibold leading-relaxed max-w-md mx-auto lg:mx-0">
              Bergabunglah bersama Komisi Pemilihan Mahasiswa. Jalani setiap tahapan di papan seleksi menuju kepengurusan baru!
            </p>
          </div>

          {/* Fanned START Cards at Bottom Left */}
          <div className="relative h-36 mt-10 hidden sm:block">
            {/* Card 1 (Back) */}
            <div className="absolute bottom-2 left-2 w-28 h-40 bg-paper rounded-xl border-4 border-line shadow-xl rotate-[-12deg] flex flex-col items-center justify-center transition-transform hover:rotate-[-16deg] cursor-pointer">
              <div className="w-16 h-8 rounded-full border-2 border-ink/50 flex items-center justify-center">
                <span className="text-ink font-bebas text-base tracking-widest">START</span>
              </div>
            </div>

            {/* Card 2 (Front) */}
            <div className="absolute bottom-0 left-16 w-28 h-40 bg-white rounded-xl border-4 border-line shadow-2xl rotate-[-3deg] flex flex-col items-center justify-center transition-transform hover:rotate-0 hover:scale-105 cursor-pointer">
              <div className="w-16 h-8 rounded-full border-2 border-muted/70 flex items-center justify-center">
                <span className="text-ink font-bebas text-base tracking-widest">START</span>
              </div>
              <span className="text-[10px] text-line-soft mt-2 font-mono font-bold">2026</span>
            </div>
          </div>
        </div>

        {/* ================= RIGHT SECTION: MONOPOLY BOARD ================= */}
        <div className="lg:col-span-7">
          
          {/* Main Board Container */}
          <div className="relative bg-white rounded-xl sm:rounded-2xl p-2.5 sm:p-4 md:p-5 border-2 sm:border-4 border-ink shadow-[0_12px_30px_rgba(33,46,93,0.12)]">
            
            {/* Header Bar: Official Teal PEMIRA IKM PNJ Badge & Interactive Dice */}
            <div className="flex justify-between items-center mb-2.5 sm:mb-3 pb-2 border-b-2 border-line">
              {/* Logo Box from brand guide */}
              <div className="inline-flex items-center gap-1.5 sm:gap-2.5 bg-teal text-white px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg shadow-sm border border-white">
                <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-white rounded-full flex items-center justify-center relative shrink-0">
                  <span className="text-teal font-black text-[9px] sm:text-[10px]">✓</span>
                  <span className="w-1.5 h-1.5 bg-clay rounded-full absolute -top-0.5 -right-0.5" />
                </div>
                <div className="text-left leading-tight">
                  <div className="text-[10px] sm:text-[11px] font-anton tracking-wider text-white">PEMIRA</div>
                  <div className="text-[8px] sm:text-[9px] font-bold tracking-tight text-white/90">IKM PNJ</div>
                </div>
              </div>

              {/* Interactive Dice */}
              <button 
                onClick={rollDice}
                title="Klik untuk kocok dadu!"
                className="group flex items-center gap-1.5 sm:gap-2 bg-paper hover:bg-white px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg border-2 border-line shadow-sm hover:shadow transition-all active:scale-95"
              >
                <Dices className={`w-4 h-4 sm:w-5 sm:h-5 text-ink transition-transform ${diceRolling ? 'animate-spin' : 'group-hover:rotate-12'}`} />
                <span className="font-bebas text-sm sm:text-base tracking-wider text-ink">Dadu: {diceValue}</span>
              </button>
            </div>

            {/* THE BOARD GAME TRACK (Perimeter Grid) */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5 md:gap-3 bg-line/30 p-1.5 sm:p-2.5 md:p-3 rounded-xl border-2 border-ink">

              {/* TILE 1: START PENDAFTARAN */}
              <div 
                onClick={() => setActiveTile('register')}
                className={`cursor-pointer bg-white p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 transition-all flex flex-col justify-between relative group text-center min-h-[118px] sm:min-h-[140px] ${
                  activeTile === 'register' ? 'border-ink shadow-md ring-2 ring-line-soft' : 'border-muted/60 hover:border-ink'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-[8.5px] sm:text-[10px] font-black bg-line-soft/30 text-ink px-1 sm:px-1.5 py-0.5 rounded leading-none">Tgl 18</span>
                  <ArrowUp className="w-3 h-3 sm:w-4 sm:h-4 text-muted group-hover:-translate-y-0.5 transition-transform shrink-0" />
                </div>
                <div className="my-1 sm:my-2 flex flex-col items-center">
                  <div className="text-[11px] sm:text-xs md:text-sm font-black text-ink leading-tight whitespace-nowrap">
                    18 September
                  </div>
                  <div className="text-[9px] sm:text-[11px] font-semibold text-muted leading-tight mt-0.5">
                    Pendaftaran Buka
                  </div>
                </div>
                <div className="flex items-center justify-center gap-1 text-[8px] sm:text-[10px] text-teal font-bold leading-tight w-full">
                  <UserCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                  <span className="truncate">Mulai Registrasi</span>
                </div>
              </div>

              {/* TILE 2: PENUTUPAN PENDAFTARAN (#9f5550 Alert) */}
              <div 
                onClick={() => setActiveTile('close')}
                className={`cursor-pointer bg-white p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 transition-all flex flex-col justify-between relative group text-center min-h-[118px] sm:min-h-[140px] ${
                  activeTile === 'close' ? 'border-clay shadow-md ring-2 ring-clay/40' : 'border-muted/60 hover:border-clay'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 bg-clay rounded-full text-white flex items-center justify-center font-black text-[9px] sm:text-xs shadow-sm">
                    !
                  </div>
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 text-muted group-hover:translate-x-0.5 transition-transform shrink-0" />
                </div>
                <div className="my-1 sm:my-2 flex flex-col items-center">
                  <div className="text-[11px] sm:text-xs md:text-sm font-black text-clay leading-tight whitespace-nowrap">
                    28 September
                  </div>
                  <div className="text-[9px] sm:text-[11px] font-semibold text-muted leading-tight mt-0.5">
                    Penutupan Berkas
                  </div>
                </div>
                <div className="flex items-center justify-center gap-1 text-[8px] sm:text-[10px] text-gold font-bold leading-tight w-full">
                  <AlertCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                  <span className="truncate">Batas Submit</span>
                </div>
              </div>

              {/* TILE 3: WAWANCARA SESI 1 */}
              <div 
                onClick={() => setActiveTile('interview1')}
                className={`cursor-pointer bg-white p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 transition-all flex flex-col justify-between relative group text-center min-h-[118px] sm:min-h-[140px] ${
                  activeTile === 'interview1' ? 'border-ink shadow-md ring-2 ring-line-soft' : 'border-muted/60 hover:border-ink'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-[8.5px] sm:text-[10px] font-black bg-line-soft/30 text-ink px-1 sm:px-1.5 py-0.5 rounded leading-none">Tgl 19</span>
                  <ArrowDown className="w-3 h-3 sm:w-4 sm:h-4 text-muted group-hover:translate-y-0.5 transition-transform shrink-0" />
                </div>
                <div className="my-1 sm:my-2 flex flex-col items-center">
                  <div className="text-[11px] sm:text-xs md:text-sm font-black text-ink leading-tight whitespace-nowrap">
                    19 September
                  </div>
                  <div className="text-[9px] sm:text-[11px] font-semibold text-muted leading-tight mt-0.5">
                    Wawancara Mulai
                  </div>
                </div>
                <div className="flex items-center justify-center gap-1 text-[8px] sm:text-[10px] text-ink-deep font-bold leading-tight w-full">
                  <MessageSquare className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                  <span className="break-words">Offline / Online</span>
                </div>
              </div>

              {/* CENTER ISLAND (TIMELINE SUMMARY - Gold #dca92b & Terracotta #9f5550) */}
              <div className="col-span-3 my-0.5 sm:my-1 bg-paper border-2 border-dashed border-muted rounded-xl p-2.5 sm:p-3.5 shadow-inner flex flex-col md:flex-row items-center justify-between gap-2.5 sm:gap-3 text-left">
                <div className="flex items-center gap-2.5 sm:gap-3 w-full md:w-auto justify-center md:justify-start">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-clay text-white flex items-center justify-center shadow-md shrink-0">
                    <Clock className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                  </div>
                  <div>
                    <span className="bg-gold text-ink font-bebas text-xs sm:text-sm px-2.5 sm:px-3 py-0.5 rounded shadow-sm inline-block uppercase tracking-wider">
                      TIMELINE
                    </span>
                    <h4 className="text-xs sm:text-sm font-black text-ink mt-0.5">Jadwal Utama Seleksi</h4>
                  </div>
                </div>

                {/* Timeline details list with aligned grid */}
                <div className="text-[10px] sm:text-xs font-semibold text-muted w-full md:w-auto bg-white/70 md:bg-transparent p-2 sm:p-0 rounded-lg shadow-sm md:shadow-none">
                  <div className="grid grid-cols-[75px_12px_1fr] sm:grid-cols-[90px_12px_1fr] items-center gap-x-1 py-0.5">
                    <span className="text-muted">Pendaftaran</span>
                    <span className="font-bold text-center">:</span>
                    <span className="font-black text-ink">18 - 28 Sep 2026</span>
                  </div>
                  <div className="grid grid-cols-[75px_12px_1fr] sm:grid-cols-[90px_12px_1fr] items-center gap-x-1 py-0.5">
                    <span className="text-muted">Wawancara</span>
                    <span className="font-bold text-center">:</span>
                    <span className="font-black text-ink">19 - 28 Sep 2026</span>
                  </div>
                  <div className="grid grid-cols-[75px_12px_1fr] sm:grid-cols-[90px_12px_1fr] items-center gap-x-1 py-0.5">
                    <span className="text-muted">Pengumuman</span>
                    <span className="font-bold text-center">:</span>
                    <span className="font-black text-teal">30 Sep 2026</span>
                  </div>
                </div>
              </div>

              {/* TILE 4: WAWANCARA FINAL */}
              <div 
                onClick={() => setActiveTile('interview2')}
                className={`cursor-pointer bg-white p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 transition-all flex flex-col justify-between relative group text-center min-h-[118px] sm:min-h-[140px] ${
                  activeTile === 'interview2' ? 'border-ink shadow-md ring-2 ring-line-soft' : 'border-muted/60 hover:border-ink'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4 text-muted group-hover:-translate-x-0.5 transition-transform shrink-0" />
                  <span className="text-[8.5px] sm:text-[10px] font-black bg-line-soft/30 text-ink px-1 sm:px-1.5 py-0.5 rounded leading-none">Tgl 28</span>
                </div>
                <div className="my-1 sm:my-2 flex flex-col items-center">
                  <div className="text-[11px] sm:text-xs md:text-sm font-black text-ink leading-tight whitespace-nowrap">
                    28 September
                  </div>
                  <div className="text-[9px] sm:text-[11px] font-semibold text-muted leading-tight mt-0.5">
                    Wawancara Akhir
                  </div>
                </div>
                <div className="flex items-center justify-center gap-1 text-[8px] sm:text-[10px] text-ink-deep font-bold leading-tight w-full">
                  <Users className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                  <span className="truncate">Wawancara Sesi 2</span>
                </div>
              </div>

              {/* TILE 5: ANNOUNCEMENT */}
              <div 
                onClick={() => setActiveTile('announcement')}
                className={`cursor-pointer bg-white p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 transition-all flex flex-col justify-between relative group text-center min-h-[118px] sm:min-h-[140px] ${
                  activeTile === 'announcement' ? 'border-teal shadow-md ring-2 ring-teal/40' : 'border-muted/60 hover:border-teal'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4 text-muted shrink-0" />
                  <span className="text-[8.5px] sm:text-[10px] font-black bg-line text-ink px-1 sm:px-1.5 py-0.5 rounded leading-none">Tgl 30</span>
                </div>
                <div className="my-1 sm:my-2 flex flex-col items-center">
                  <div className="text-[11px] sm:text-xs md:text-sm font-black text-teal leading-tight whitespace-nowrap">
                    30 September
                  </div>
                  <div className="text-[9px] sm:text-[11px] font-semibold text-muted leading-tight mt-0.5">
                    Pengumuman Lolos
                  </div>
                </div>
                <div className="flex items-center justify-center gap-1 text-[8px] sm:text-[10px] text-teal font-bold leading-tight w-full">
                  <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 text-teal" />
                  <span className="truncate">Website Resmi</span>
                </div>
              </div>

              {/* TILE 6: FINISHED RUBBER STAMP (#9f5550 Terracotta Stamp with Bebas Neue) */}
              <div 
                onClick={() => setActiveTile('finished')}
                className={`relative bg-white p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 transition-all flex items-center justify-center overflow-hidden cursor-pointer group min-h-[118px] sm:min-h-[140px] ${
                  activeTile === 'finished' ? 'border-clay shadow-md ring-2 ring-clay/40' : 'border-muted/60 hover:border-clay'
                }`}
              >
                <div className="rotate-[-14deg] border-2 sm:border-4 border-dashed border-clay px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg sm:rounded-xl text-center group-hover:scale-105 transition-transform shadow-sm">
                  <span className="font-bebas text-sm sm:text-base md:text-lg text-clay tracking-wider uppercase block leading-none">
                    FINISHED
                  </span>
                  <div className="text-[7.5px] sm:text-[8px] font-bold text-clay uppercase mt-0.5 whitespace-nowrap">OPREC SELESAI</div>
                </div>
              </div>

            </div>

          </div>

          {/* Quick Action Button Under the Board */}
          <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-3">
            <span className="text-[11px] sm:text-xs text-muted font-semibold italic text-center sm:text-left">
              *Klik pada kotak jadwal di papan untuk melihat info detail tiap tahapan.
            </span>
            <button className="w-full sm:w-auto justify-center bg-ink hover:bg-ink-deep text-white font-bebas text-sm sm:text-base tracking-wider px-5 sm:px-6 py-2 sm:py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all active:scale-95 flex items-center gap-2">
              <span>DAFTAR SEKARANG</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
