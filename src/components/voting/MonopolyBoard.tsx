import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  CheckCircle2, 
  Lock, 
  Vote, 
  Sparkles, 
  Shield, 
  HelpCircle
} from 'lucide-react';
import type { Chair } from '../../types';

export interface BoardStep {
  id: string;
  type: 'start' | 'chair' | 'finish';
  title: string;
  subtitle: string;
  chairId?: number;
  chair?: Chair;
  selectedCandidateName?: string;
  ballotNumber?: number;
  isCompleted: boolean;
  color: string;
}

interface MonopolyBoardProps {
  steps: BoardStep[];
  currentStepIndex: number;
  isPawnMoving: boolean;
  onTileClick: (index: number) => void;
  onPawnAnimationComplete: () => void;
  onOpenTutorial: () => void;
}

// Pilih warna teks dengan kontras terbaik (standar WCAG) di atas warna badge
// apa pun: hitung luminance latar, lalu bandingkan kontras teks putih vs navy.
function badgeTextColor(hexColor: string): string {
  const hex = hexColor.replace('#', '');
  if (hex.length !== 6 || /[^0-9a-fA-F]/.test(hex)) return '#ffffff';

  const channel = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  const relativeLuminance = (rgb: string) => {
    const r = channel(parseInt(rgb.slice(1, 3), 16));
    const g = channel(parseInt(rgb.slice(3, 5), 16));
    const b = channel(parseInt(rgb.slice(5, 7), 16));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrastRatio = (l1: number, l2: number) =>
    (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);

  const bgLuminance = relativeLuminance(hexColor);
  const againstWhite = contrastRatio(bgLuminance, 1);
  const againstNavy = contrastRatio(bgLuminance, relativeLuminance('#212e5d'));
  return againstNavy >= againstWhite ? '#212e5d' : '#ffffff';
}

export const MonopolyBoard: React.FC<MonopolyBoardProps> = ({
  steps,
  currentStepIndex,
  isPawnMoving,
  onTileClick,
  onPawnAnimationComplete,
  onOpenTutorial,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to current tile on mobile
  useEffect(() => {
    if (containerRef.current) {
      const activeTileElem = containerRef.current.querySelector(`[data-tile-index="${currentStepIndex}"]`);
      if (activeTileElem) {
        activeTileElem.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
      }
    }
  }, [currentStepIndex]);

  return (
    <div className="relative w-full overflow-hidden rounded-3xl bg-white border-3 border-[#212e5d] shadow-[6px_6px_0px_0px_#212e5d] text-[#212e5d] font-sans p-4 sm:p-6 md:p-8">
      {/* Background Dot Grid (matches homepage body pattern) */}
      <div 
        className="absolute inset-0 opacity-[0.05] pointer-events-none rounded-3xl"
        style={{
          backgroundImage: `radial-gradient(#57607e 1px, transparent 1px), radial-gradient(#57607e 1px, #ffffff 1px)`,
          backgroundSize: '26px 26px',
          backgroundPosition: '0 0, 13px 13px'
        }}
      />

      {/* Decorative Board Bevel Corners */}
      <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#dca92b] pointer-events-none" />
      <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#dca92b] pointer-events-none" />
      <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#dca92b] pointer-events-none" />
      <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#dca92b] pointer-events-none" />

      {/* Header Info Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b-2 border-[#c8d1d9]">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#dca92b] text-[#212e5d] font-black flex items-center justify-center shadow-[2px_2px_0px_0px_#212e5d] border-2 border-[#212e5d] text-sm">
            26
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-black tracking-wide uppercase text-[#212e5d] flex items-center gap-2">
              <span>Papan Bilik Suara PEMIRA</span>
            </h3>
            <p className="text-[11px] text-[#57607e] font-semibold">
              Langkahkan pion melintasi setiap kursi pemilihan hingga kotak suara akhir
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenTutorial}
            className="px-3 py-1.5 rounded-xl bg-[#efefef] hover:bg-[#c8d1d9] text-[#212e5d] text-xs font-bold flex items-center gap-1.5 border-2 border-[#212e5d] shadow-[2px_2px_0px_0px_#212e5d] transition-all cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
          >
            <HelpCircle className="w-3.5 h-3.5 text-[#9f5550]" />
            <span>Tata Cara</span>
          </button>

          <div className="bg-[#212e5d] px-3 py-1.5 rounded-xl border-2 border-[#212e5d] shadow-[2px_2px_0px_0px_#212e5d] text-xs font-mono font-bold text-[#dca92b]">
            Langkah {currentStepIndex + 1} / {steps.length}
          </div>
        </div>
      </div>

      {/* ================= ISOMETRIC TRACK CONTAINER ================= */}
      <div
        ref={containerRef}
        className="relative z-10 overflow-x-auto overflow-y-hidden py-8 px-2 sm:px-6 custom-scrollbar"
        style={{ perspective: '1200px' }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotateX: 20 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="min-w-[700px] lg:min-w-full flex items-center justify-between gap-4 sm:gap-6 relative pt-12 pb-6"
        >
          {/* Animated Connecting Track Rail */}
          <div className="absolute top-1/2 left-8 right-8 h-3 -translate-y-1 bg-gradient-to-r from-[#dca92b] via-[#00828a] to-[#9f5550] rounded-full shadow-[0_2px_0px_#212e5d] opacity-60 z-0" />

          {/* Render Tiles */}
          {steps.map((step, index) => {
            const isCurrent = currentStepIndex === index;
            const isPassed = index < currentStepIndex || step.isCompleted;
            const isFuture = index > currentStepIndex && !step.isCompleted;

            return (
              <div
                key={step.id}
                data-tile-index={index}
                onClick={() => onTileClick(index)}
                className="relative z-10 flex-1 max-w-[210px] cursor-pointer group select-none"
              >
                {/* Pawn Indicator (Rendered above active tile) */}
                {isCurrent && (
                  <motion.div
                    key={`pawn-${index}`}
                    layoutId="voterPawn"
                    initial={{ y: -50, scale: 0.8, opacity: 0 }}
                    animate={{ 
                      y: isPawnMoving ? [-50, -80, 0] : [0, -6, 0],
                      scale: 1,
                      opacity: 1 
                    }}
                    transition={{
                      y: isPawnMoving 
                        ? { duration: 0.6, ease: 'easeOut' }
                        : { repeat: Infinity, duration: 2, ease: 'easeInOut' },
                      scale: { duration: 0.3 }
                    }}
                    onAnimationComplete={() => {
                      if (isPawnMoving) {
                        onPawnAnimationComplete();
                      }
                    }}
                    className="absolute -top-14 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center pointer-events-none"
                  >
                    {/* Pawn Token Tag */}
                    <span className="bg-[#dca92b] text-[#212e5d] font-black text-[9px] uppercase px-2 py-0.5 rounded border-2 border-[#212e5d] shadow-[2px_2px_0px_0px_#212e5d] whitespace-nowrap mb-1 animate-pulse">
                      Pion Pemilih
                    </span>

                    {/* 3D Pawn Figurine Shape */}
                    <div className="relative">
                      {/* Pawn Head */}
                      <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#dca92b] via-yellow-300 to-white shadow-[0_0_12px_rgba(220,169,43,0.8)] border-2 border-[#212e5d] flex items-center justify-center">
                        <Sparkles className="w-3.5 h-3.5 text-[#212e5d]" />
                      </div>
                      {/* Pawn Body */}
                      <div className="w-5 h-4 bg-gradient-to-b from-[#dca92b] to-[#b8861e] mx-auto -mt-1 rounded-sm shadow-sm" />
                      {/* Pawn Base */}
                      <div className="w-8 h-2.5 rounded-full bg-gradient-to-r from-[#212e5d] via-[#57607e] to-[#212e5d] shadow-md border border-[#212e5d] -mt-0.5" />
                    </div>
                  </motion.div>
                )}

                {/* Tile Block */}
                <motion.div
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  whileTap={{ y: 0 }}
                  className={`relative rounded-2xl p-4 transition-all duration-300 border-3 flex flex-col justify-between min-h-[160px] ${
                    isCurrent
                      ? 'bg-white border-[#212e5d] shadow-[0_8px_0px_0px_#212e5d] scale-105 z-20 ring-2 ring-[#dca92b]'
                      : isPassed
                      ? 'bg-[#efefef] border-[#00828a] shadow-[0_5px_0px_0px_#00828a]'
                      : 'bg-[#efefef]/70 border-[#c8d1d9] shadow-[0_4px_0px_0px_#c8d1d9] opacity-75 hover:opacity-100 hover:border-[#57607e]'
                  }`}
                >
                  {/* Top Bar of Tile */}
                  <div className="flex items-center justify-between gap-1">
                    <span 
                      className="text-[9px] font-black uppercase px-2 py-0.5 rounded border border-[#212e5d] font-mono shadow-[1px_1px_0px_0px_#212e5d]"
                      style={{ backgroundColor: step.color, color: badgeTextColor(step.color) }}
                    >
                      {step.type === 'start' ? 'MULAI' : step.type === 'finish' ? 'FINISH' : `BLOK 0${index}`}
                    </span>

                    {/* Completion Status Badge */}
                    <div>
                      {step.isCompleted ? (
                        <div className="w-5 h-5 rounded-full bg-[#00828a] text-white flex items-center justify-center shadow-[1px_1px_0px_0px_#212e5d] border border-[#212e5d]">
                          <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      ) : isCurrent ? (
                        <div className="w-2.5 h-2.5 rounded-full bg-[#dca92b] animate-ping border border-[#212e5d]" />
                      ) : isFuture ? (
                        <Lock className="w-3.5 h-3.5 text-[#c8d1d9]" />
                      ) : null}
                    </div>
                  </div>

                  {/* Tile Center Graphic & Typography */}
                  <div className="my-2.5 text-center">
                    {step.type === 'start' ? (
                      <div className="flex flex-col items-center justify-center">
                        <div className="font-black text-2xl sm:text-3xl tracking-tight text-[#212e5d] drop-shadow-[2px_2px_0px_#dca92b] leading-none flex items-center gap-1 group-hover:scale-105 transition-transform">
                          <span>GO!</span>
                          <ArrowRight className="w-5 h-5 text-[#9f5550]" />
                        </div>
                        <span className="text-[10px] font-bold text-[#57607e] uppercase tracking-wider mt-1">
                          Titik Awal
                        </span>
                      </div>
                    ) : step.type === 'finish' ? (
                      <div className="flex flex-col items-center justify-center">
                        <div className="w-9 h-9 rounded-xl bg-[#212e5d] flex items-center justify-center text-[#dca92b] shadow-[2px_2px_0px_0px_#212e5d] border-2 border-[#212e5d] mx-auto mb-1">
                          <Vote className="w-5 h-5" />
                        </div>
                        <span className="font-black text-xs sm:text-sm text-[#212e5d] uppercase tracking-wide">
                          Kotak Suara
                        </span>
                      </div>
                    ) : (
                      <div className="text-left">
                        <span className="text-[10px] font-bold text-[#57607e] block truncate">
                          {step.subtitle}
                        </span>
                        <h4 className="text-xs sm:text-sm font-black text-[#212e5d] line-clamp-2 leading-tight mt-0.5">
                          {step.title}
                        </h4>
                      </div>
                    )}
                  </div>

                  {/* Tile Footer Status */}
                  <div className="pt-2 border-t-2 border-[#c8d1d9] text-[10px]">
                    {step.type === 'start' ? (
                      <span className="text-[#00828a] font-bold block text-center">
                        DPT Terverifikasi
                      </span>
                    ) : step.type === 'finish' ? (
                      <span className="text-[#212e5d] font-bold block text-center">
                        Submit Suara
                      </span>
                    ) : step.selectedCandidateName ? (
                      <div className="truncate text-[#00828a] font-bold flex items-center gap-1">
                        <span className="w-3.5 h-3.5 rounded bg-[#dca92b] text-[#212e5d] text-[8px] font-black flex items-center justify-center shrink-0 border border-[#212e5d]">
                          #{step.ballotNumber}
                        </span>
                        <span className="truncate">{step.selectedCandidateName}</span>
                      </div>
                    ) : (
                      <span className={`block font-semibold ${isCurrent ? 'text-[#dca92b] font-bold' : 'text-[#9ca5c7]'}`}>
                        {isCurrent ? 'Sedang Memilih...' : 'Belum Dipilih'}
                      </span>
                    )}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Bottom Hint Bar */}
      <div className="relative z-10 mt-3 pt-3 border-t-2 border-[#c8d1d9] flex flex-wrap items-center justify-between text-xs text-[#57607e] gap-2">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-[#00828a]" />
          <span>Setiap pilihan disimpan ke dalam sesi aman sebelum dimasukkan serentak ke kotak suara digital.</span>
        </div>
        <div className="font-semibold text-[#212e5d]">
          Klik pada ubin yang sedang aktif atau tekan tombol aksi untuk membuka bilik suara.
        </div>
      </div>
    </div>
  );
};
