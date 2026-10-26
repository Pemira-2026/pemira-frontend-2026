import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Check, 
  ChevronDown, 
  ChevronUp, 
  User, 
  Vote, 
  ArrowRight, 
  Award,
  Sparkles,
  FileText
} from 'lucide-react';
import type { Chair } from '../../types';

interface CandidateSelectModalProps {
  isOpen: boolean;
  chair: Chair | null;
  selectedCandidateId: string | undefined;
  onSelectCandidate: (candidateId: string) => void;
  onConfirm: () => void;
  onClose?: () => void;
  stepNumber: number;
  totalSteps: number;
}

export const CandidateSelectModal: React.FC<CandidateSelectModalProps> = ({
  isOpen,
  chair,
  selectedCandidateId,
  onSelectCandidate,
  onConfirm,
  stepNumber,
  totalSteps,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (!isOpen || !chair) return null;

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-[#0B132B]/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-3xl bg-[#1C2541] text-white rounded-3xl border-4 border-[#3A506B] shadow-[0_25px_60px_rgba(0,0,0,0.6)] overflow-hidden my-auto max-h-[92vh] flex flex-col z-10 font-sans"
        >
          {/* Header Bar */}
          <div className="bg-[#0B132B] px-5 py-4 border-b-3 border-[#3A506B] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 border-2 border-white/20 flex items-center justify-center shadow-md">
                <Vote className="w-5 h-5 text-[#0B132B] stroke-[2.5]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-black uppercase px-2 py-0.5 rounded border border-emerald-500/40">
                    BLOK {stepNumber} DARI {totalSteps}
                  </span>
                  <span className="text-xs text-slate-400 font-semibold">• {chair.scope}</span>
                </div>
                <h2 className="text-base sm:text-lg md:text-xl font-black text-white tracking-wide mt-0.5">
                  {chair.name}
                </h2>
              </div>
            </div>

            <div className="text-right hidden sm:block">
              <span className="text-[11px] font-bold text-amber-300 block">PILIH 1 PASLON</span>
              <span className="text-[10px] text-slate-400">Zero-Linkability Guard</span>
            </div>
          </div>

          {/* Candidates Scroll Container */}
          <div className="p-4 sm:p-6 overflow-y-auto space-y-4 flex-1 custom-scrollbar">
            <p className="text-xs text-slate-300 font-medium">
              Silakan periksa rekam jejak, visi, misi, dan tentukan pasangan calon pilihan Anda di bawah ini:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {chair.candidates.map((cand) => {
                const isSelected = selectedCandidateId === cand.id;
                const isExpanded = expandedId === cand.id;

                return (
                  <motion.div
                    key={cand.id}
                    layout
                    onClick={() => onSelectCandidate(cand.id)}
                    className={`relative rounded-2xl border-3 transition-all cursor-pointer overflow-hidden flex flex-col justify-between ${
                      isSelected
                        ? 'bg-gradient-to-b from-[#1C2541] to-[#14213d] border-emerald-400 shadow-[0_0_25px_rgba(52,211,153,0.3)] ring-2 ring-emerald-400/50'
                        : 'bg-[#14213d]/80 border-[#3A506B] hover:border-slate-300/60 hover:bg-[#14213d]'
                    }`}
                  >
                    {/* Ballot Number Ribbon */}
                    <div className="p-3 bg-[#0B132B]/80 border-b-2 border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-lg bg-amber-400 text-[#0B132B] font-black font-mono text-sm flex items-center justify-center shadow-sm">
                          #{cand.ballotNumber}
                        </span>
                        <span className="text-xs font-black tracking-wider text-slate-200 uppercase">
                          PASLON {cand.ballotNumber}
                        </span>
                      </div>

                      {/* Selection Radio Indicator */}
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                          isSelected
                            ? 'border-emerald-400 bg-emerald-500 text-white shadow-md'
                            : 'border-slate-500 bg-transparent'
                        }`}
                      >
                        {isSelected && <Check className="w-4 h-4 stroke-[3]" />}
                      </div>
                    </div>

                    {/* Candidate Identity */}
                    <div className="p-4 flex gap-3.5 items-start">
                      {/* Photo / Avatar */}
                      <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-slate-800 border-2 border-white/20 shrink-0 shadow-md">
                        {cand.imageUrl ? (
                          <img
                            src={cand.imageUrl}
                            alt={cand.leaderName}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-slate-700 text-slate-400">
                            <User className="w-8 h-8" />
                          </div>
                        )}
                        <span className="absolute bottom-0 inset-x-0 bg-black/60 text-[9px] text-center text-white py-0.5 font-bold">
                          NO. {cand.ballotNumber}
                        </span>
                      </div>

                      {/* Names */}
                      <div className="flex-1 min-w-0">
                        <div className="text-[11px] text-amber-300 font-bold uppercase tracking-wider flex items-center gap-1">
                          <Award className="w-3.5 h-3.5" />
                          <span>Ketua</span>
                        </div>
                        <h3 className="text-sm sm:text-base font-black text-white truncate">
                          {cand.leaderName}
                        </h3>

                        {cand.viceName && (
                          <div className="mt-1.5">
                            <div className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">
                              Wakil Ketua
                            </div>
                            <h4 className="text-xs sm:text-sm font-bold text-slate-200 truncate">
                              {cand.viceName}
                            </h4>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Vision Snippet & Expand Action */}
                    <div className="px-4 pb-3">
                      {cand.vision && (
                        <p className="text-xs text-slate-300 italic line-clamp-2 bg-black/20 p-2 rounded-lg border border-white/5">
                          "{cand.vision}"
                        </p>
                      )}

                      <button
                        type="button"
                        onClick={(e) => toggleExpand(cand.id, e)}
                        className="mt-2.5 text-[11px] font-bold text-amber-300 hover:text-amber-200 flex items-center gap-1 transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>{isExpanded ? 'Sembunyikan Visi-Misi' : 'Lihat Visi-Misi Lengkap'}</span>
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    {/* Expandable Visi Misi & Proker Accordion */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="px-4 pb-4 pt-2 border-t border-white/10 bg-[#0B132B]/60 text-xs space-y-2.5 overflow-hidden"
                        >
                          {cand.vision && (
                            <div>
                              <span className="font-bold text-amber-300 uppercase text-[10px] block">
                                Visi:
                              </span>
                              <p className="text-slate-200 leading-relaxed mt-0.5">{cand.vision}</p>
                            </div>
                          )}

                          {cand.mission && (
                            <div>
                              <span className="font-bold text-emerald-400 uppercase text-[10px] block">
                                Misi:
                              </span>
                              <p className="text-slate-300 leading-relaxed mt-0.5 whitespace-pre-line font-mono text-[11px]">
                                {cand.mission}
                              </p>
                            </div>
                          )}

                          {cand.workPrograms && (
                            <div>
                              <span className="font-bold text-cyan-300 uppercase text-[10px] block">
                                Program Kerja Unggulan:
                              </span>
                              <p className="text-slate-300 leading-relaxed mt-0.5 font-mono text-[11px]">
                                {cand.workPrograms}
                              </p>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Bottom Selected Indicator Bar */}
                    {isSelected && (
                      <div className="bg-emerald-500 text-white text-[11px] font-black uppercase text-center py-1 tracking-wider flex items-center justify-center gap-1.5 shadow-inner">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Paslon Terpilih di Bilik Ini</span>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Sticky Bottom Actions */}
          <div className="p-4 sm:p-5 bg-[#0B132B] border-t-3 border-[#3A506B] flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-xs text-slate-300 text-center sm:text-left">
              {selectedCandidateId ? (
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <Check className="w-4 h-4" />
                  1 Pasangan Calon Berhasil Dipilih.
                </span>
              ) : (
                <span className="text-amber-400 font-semibold">
                  *Pilih salah satu pasangan calon untuk melanjutkan.
                </span>
              )}
            </div>

            <button
              disabled={!selectedCandidateId}
              onClick={onConfirm}
              className={`w-full sm:w-auto px-6 py-3.5 rounded-xl font-black text-sm tracking-wide flex items-center justify-center gap-2 transition-all shadow-lg ${
                selectedCandidateId
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white shadow-emerald-500/30 cursor-pointer active:scale-95'
                  : 'bg-slate-700 text-slate-400 border border-slate-600 cursor-not-allowed'
              }`}
            >
              <span>Simpan Pilihan & Lanjut ke Blok Berikutnya</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
