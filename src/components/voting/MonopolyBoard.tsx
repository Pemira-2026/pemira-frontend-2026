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
    <div className="relative w-full overflow-hidden rounded-3xl bg-[#0B132B] border-4 border-[#3A506B] shadow-[0_20px_60px_rgba(0,0,0,0.7)] text-white font-sans p-4 sm:p-6 md:p-8">
      {/* Background Cyber Grid / Felt Texture */}
      <div 
        className="absolute inset-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#48CAE4 1.5px, transparent 1.5px), radial-gradient(#48CAE4 1.5px, #0B132B 1.5px)`,
          backgroundSize: '30px 30px',
          backgroundPosition: '0 0, 15px 15px'
        }}
      />

      {/* Decorative Board Bevel Corners */}
      <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-amber-400 pointer-events-none" />
      <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-amber-400 pointer-events-none" />
      <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-amber-400 pointer-events-none" />
      <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-amber-400 pointer-events-none" />

      {/* Header Info Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b-2 border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 text-[#0B132B] font-black flex items-center justify-center shadow-lg border border-white/30 text-sm">
            26
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-black tracking-wide uppercase text-white flex items-center gap-2">
              <span>Papan Bilik Suara PEMIRA</span>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-mono px-2 py-0.5 rounded-full border border-emerald-500/30">
                2.5D ISOMETRIC
              </span>
            </h3>
            <p className="text-[11px] text-slate-400 font-semibold">
              Langkahkan pion melintasi setiap kursi pemilihan hingga kotak suara akhir
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenTutorial}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-bold flex items-center gap-1.5 border border-white/15 transition-all shadow-sm cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5 text-amber-300" />
            <span>Tata Cara</span>
          </button>

          <div className="bg-[#1C2541] px-3 py-1.5 rounded-xl border border-white/15 text-xs font-mono font-bold text-amber-300">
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
          <div className="absolute top-1/2 left-8 right-8 h-3 -translate-y-1 bg-gradient-to-r from-amber-400 via-emerald-400 to-cyan-400 rounded-full shadow-[0_0_15px_rgba(72,202,228,0.4)] opacity-40 z-0" />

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
                    {/* Glowing Pawn Token Tag */}
                    <span className="bg-amber-400 text-[#0B132B] font-black text-[9px] uppercase px-2 py-0.5 rounded-full shadow-[0_4px_10px_rgba(245,158,11,0.5)] border border-white whitespace-nowrap mb-1 animate-pulse">
                      Pion Pemilih
                    </span>

                    {/* 3D Pawn Figurine Shape */}
                    <div className="relative">
                      {/* Pawn Head (Sphere) */}
                      <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-amber-500 via-yellow-300 to-white shadow-[0_0_15px_rgba(251,191,36,0.9)] border-2 border-amber-600 flex items-center justify-center">
                        <Sparkles className="w-3.5 h-3.5 text-[#0B132B]" />
                      </div>
                      {/* Pawn Body (Cone/Cylinder) */}
                      <div className="w-5 h-4 bg-gradient-to-b from-amber-400 to-amber-600 mx-auto -mt-1 rounded-sm shadow-sm" />
                      {/* Pawn Base (Ring Base) */}
                      <div className="w-8 h-2.5 rounded-full bg-gradient-to-r from-amber-600 via-amber-300 to-amber-700 shadow-lg border border-amber-300 -mt-0.5" />
                      {/* Glowing Ring Under Pawn */}
                      <div className="w-10 h-3 rounded-full bg-amber-400/30 blur-xs -mt-1.5 mx-auto" />
                    </div>
                  </motion.div>
                )}

                {/* Isometric 2.5D Tile Block */}
                <motion.div
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  whileTap={{ y: 0 }}
                  className={`relative rounded-2xl p-4 transition-all duration-300 border-3 flex flex-col justify-between min-h-[160px] ${
                    isCurrent
                      ? 'bg-gradient-to-b from-[#1C2541] to-[#14213d] border-amber-400 shadow-[0_12px_25px_rgba(245,158,11,0.35),0_6px_0px_#b45309] scale-105 z-20'
                      : isPassed
                      ? 'bg-[#1C2541]/95 border-emerald-400 shadow-[0_8px_15px_rgba(16,185,129,0.2),0_4px_0px_#047857]'
                      : 'bg-[#14213d]/70 border-slate-600 shadow-[0_4px_10px_rgba(0,0,0,0.3),0_4px_0px_#1e293b] opacity-80 hover:opacity-100 hover:border-slate-400'
                  }`}
                >
                  {/* Top Bar of Tile */}
                  <div className="flex items-center justify-between gap-1">
                    <span 
                      className="text-[9px] font-black uppercase px-2 py-0.5 rounded text-white font-mono shadow-sm"
                      style={{ backgroundColor: step.color }}
                    >
                      {step.type === 'start' ? 'MULAI' : step.type === 'finish' ? 'FINISH' : `BLOK 0${index}`}
                    </span>

                    {/* Completion Status Badge */}
                    <div>
                      {step.isCompleted ? (
                        <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm">
                          <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      ) : isCurrent ? (
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
                      ) : isFuture ? (
                        <Lock className="w-3.5 h-3.5 text-slate-500" />
                      ) : null}
                    </div>
                  </div>

                  {/* Tile Center Graphic & Typography */}
                  <div className="my-2.5 text-center">
                    {step.type === 'start' ? (
                      <div className="flex flex-col items-center justify-center">
                        <div className="font-black text-2xl sm:text-3xl tracking-tight text-amber-300 drop-shadow-[2px_2px_0px_#b45309] leading-none flex items-center gap-1">
                          <span>GO!</span>
                          <ArrowRight className="w-5 h-5 text-amber-400" />
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">
                          Titik Awal
                        </span>
                      </div>
                    ) : step.type === 'finish' ? (
                      <div className="flex flex-col items-center justify-center">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-md mx-auto mb-1">
                          <Vote className="w-5 h-5" />
                        </div>
                        <span className="font-black text-xs sm:text-sm text-cyan-300 uppercase tracking-wide">
                          Kotak Suara
                        </span>
                      </div>
                    ) : (
                      <div className="text-left">
                        <span className="text-[10px] font-bold text-slate-400 block truncate">
                          {step.subtitle}
                        </span>
                        <h4 className="text-xs sm:text-sm font-black text-white line-clamp-2 leading-tight mt-0.5">
                          {step.title}
                        </h4>
                      </div>
                    )}
                  </div>

                  {/* Tile Footer Status */}
                  <div className="pt-2 border-t border-white/10 text-[10px]">
                    {step.type === 'start' ? (
                      <span className="text-emerald-400 font-bold block text-center">
                        DPT Terverifikasi
                      </span>
                    ) : step.type === 'finish' ? (
                      <span className="text-cyan-300 font-bold block text-center">
                        Submit Suara
                      </span>
                    ) : step.selectedCandidateName ? (
                      <div className="truncate text-emerald-300 font-bold flex items-center gap-1">
                        <span className="w-3.5 h-3.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[8px] flex items-center justify-center shrink-0">
                          #{step.ballotNumber}
                        </span>
                        <span className="truncate">{step.selectedCandidateName}</span>
                      </div>
                    ) : (
                      <span className={`block font-semibold ${isCurrent ? 'text-amber-300 font-bold' : 'text-slate-400'}`}>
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
      <div className="relative z-10 mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-2">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-emerald-400" />
          <span>Setiap pilihan disimpan ke dalam sesi aman sebelum dimasukkan serentak ke kotak suara digital.</span>
        </div>
        <div className="font-semibold text-slate-300">
          Klik pada ubin yang sedang aktif atau tekan tombol aksi untuk membuka bilik suara.
        </div>
      </div>
    </div>
  );
};
