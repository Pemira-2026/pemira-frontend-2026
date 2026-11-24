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
          className="fixed inset-0 bg-[#212e5d]/70 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-3xl bg-white text-[#212e5d] rounded-3xl border-3 border-[#212e5d] shadow-[8px_8px_0px_0px_#212e5d] overflow-hidden my-auto max-h-[92vh] flex flex-col z-10 font-sans"
        >
          {/* Header Bar */}
          <div className="bg-[#efefef] px-5 py-4 border-b-3 border-[#c8d1d9] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#dca92b] border-2 border-white/30 flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,0.3)]">
                <Vote className="w-5 h-5 text-[#212e5d] stroke-[2.5]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="bg-[#00828a] text-white text-[10px] font-black uppercase px-2 py-0.5 rounded border border-white/20">
                    BLOK {stepNumber} DARI {totalSteps}
                  </span>
                  <span className="text-xs text-[#57607e] font-semibold">• {chair.scope}</span>
                </div>
                <h2 className="text-base sm:text-lg md:text-xl font-black text-[#212e5d] tracking-wide mt-0.5">
                  {chair.name}
                </h2>
              </div>
            </div>

            <div className="text-right hidden sm:block">
              <span className="text-[11px] font-bold text-[#dca92b] block">PILIH 1 PASLON</span>
              <span className="text-[10px] text-[#57607e]">Zero-Linkability Guard</span>
            </div>
          </div>

          {/* Candidates Scroll Container */}
          <div className="p-4 sm:p-6 overflow-y-auto space-y-4 flex-1 custom-scrollbar bg-[#efefef]">
            <p className="text-xs text-[#57607e] font-medium">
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
                        ? 'bg-white border-[#212e5d] shadow-[5px_5px_0px_0px_#212e5d] ring-2 ring-[#dca92b]'
                        : 'bg-white border-[#c8d1d9] shadow-[3px_3px_0px_0px_#c8d1d9] hover:border-[#212e5d] hover:shadow-[3px_3px_0px_0px_#212e5d]'
                    }`}
                  >
                    {/* Ballot Number Ribbon */}
                    <div className="p-3 bg-[#efefef] border-b-2 border-[#c8d1d9] flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-lg bg-[#dca92b] text-[#212e5d] font-black font-mono text-sm flex items-center justify-center shadow-sm border border-white/30">
                          #{cand.ballotNumber}
                        </span>
                        <span className="text-xs font-black tracking-wider text-[#212e5d] uppercase">
                          PASLON {cand.ballotNumber}
                        </span>
                      </div>

                      {/* Selection Radio Indicator */}
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                          isSelected
                            ? 'border-[#dca92b] bg-[#dca92b] text-[#212e5d] shadow-md'
                            : 'border-[#9ca5c7] bg-transparent'
                        }`}
                      >
                        {isSelected && <Check className="w-4 h-4 stroke-[3] text-[#212e5d]" />}
                      </div>
                    </div>

                    {/* Candidate Identity */}
                    <div className="p-4 flex gap-3.5 items-start">
                      {/* Photo / Avatar */}
                      <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-[#efefef] border-2 border-[#212e5d] shrink-0 shadow-[2px_2px_0px_0px_#212e5d]">
                        {cand.imageUrl ? (
                          <img
                            src={cand.imageUrl}
                            alt={cand.leaderName}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-[#c8d1d9] text-[#57607e]">
                            <User className="w-8 h-8" />
                          </div>
                        )}
                        <span className="absolute bottom-0 inset-x-0 bg-[#57607e] text-[9px] text-center text-white py-0.5 font-bold">
                          NO. {cand.ballotNumber}
                        </span>
                      </div>

                      {/* Names */}
                      <div className="flex-1 min-w-0">
                        <div className="text-[11px] text-[#dca92b] font-bold uppercase tracking-wider flex items-center gap-1">
                          <Award className="w-3.5 h-3.5" />
                          <span>Ketua</span>
                        </div>
                        <h3 className="text-sm sm:text-base font-black text-[#212e5d] truncate">
                          {cand.leaderName}
                        </h3>

                        {cand.viceName && (
                          <div className="mt-1.5">
                            <div className="text-[11px] text-[#57607e] font-bold uppercase tracking-wider">
                              Wakil Ketua
                            </div>
                            <h4 className="text-xs sm:text-sm font-bold text-[#57607e] truncate">
                              {cand.viceName}
                            </h4>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Vision Snippet & Expand Action */}
                    <div className="px-3.5 sm:px-4 pb-3 flex flex-col flex-1">
                      {cand.vision && (
                        <div className="bg-[#efefef] p-2.5 sm:p-3 rounded-xl border border-[#c8d1d9] flex-1">
                          <p className="text-xs text-[#57607e] italic leading-relaxed break-words">
                            "{cand.vision}"
                          </p>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={(e) => toggleExpand(cand.id, e)}
                        className="mt-2.5 text-[11px] font-bold text-[#00828a] hover:text-[#212e5d] flex items-center gap-1 transition-colors self-start cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5 shrink-0" />
                        <span>{isExpanded ? 'Sembunyikan Visi-Misi' : 'Lihat Visi-Misi Lengkap'}</span>
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5 shrink-0" /> : <ChevronDown className="w-3.5 h-3.5 shrink-0" />}
                      </button>
                    </div>

                    {/* Expandable Visi Misi Accordion */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="px-4 pb-4 pt-2 border-t-2 border-[#c8d1d9] bg-[#efefef] text-xs space-y-2.5 overflow-hidden"
                        >
                          {cand.vision && (
                            <div>
                              <span className="font-bold text-[#dca92b] uppercase text-[10px] block">
                                Visi:
                              </span>
                              <p className="text-[#212e5d] leading-relaxed mt-0.5">{cand.vision}</p>
                            </div>
                          )}

                          {cand.mission && (
                            <div>
                              <span className="font-bold text-[#00828a] uppercase text-[10px] block">
                                Misi:
                              </span>
                              <p className="text-[#57607e] leading-relaxed mt-0.5 whitespace-pre-line font-mono text-[11px]">
                                {cand.mission}
                              </p>
                            </div>
                          )}

                          {cand.workPrograms && (
                            <div>
                              <span className="font-bold text-[#9f5550] uppercase text-[10px] block">
                                Program Kerja Unggulan:
                              </span>
                              <p className="text-[#57607e] leading-relaxed mt-0.5 font-mono text-[11px]">
                                {cand.workPrograms}
                              </p>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Bottom Selected Indicator Bar */}
                    {isSelected && (
                      <div className="bg-[#00828a] text-white text-[11px] font-black uppercase text-center py-1.5 tracking-wider flex items-center justify-center gap-1.5 border-t-2 border-[#212e5d]">
                        <Sparkles className="w-3.5 h-3.5 text-[#dca92b]" />
                        <span>Paslon Terpilih di Bilik Ini</span>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Sticky Bottom Actions */}
          <div className="p-4 sm:p-5 bg-white border-t-3 border-[#212e5d] flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-xs text-[#57607e] text-center sm:text-left">
              {selectedCandidateId ? (
                <span className="text-[#00828a] font-bold flex items-center gap-1">
                  <Check className="w-4 h-4" />
                  1 Pasangan Calon Berhasil Dipilih.
                </span>
              ) : (
                <span className="text-[#9f5550] font-semibold">
                  *Pilih salah satu pasangan calon untuk melanjutkan.
                </span>
              )}
            </div>

            <button
              disabled={!selectedCandidateId}
              onClick={onConfirm}
              className={`w-full sm:w-auto px-6 py-3.5 rounded-xl font-black text-sm tracking-wide flex items-center justify-center gap-2 transition-all border-2 ${
                selectedCandidateId
                  ? 'bg-[#212e5d] hover:bg-[#232f64] text-white border-[#212e5d] shadow-[3px_3px_0px_0px_#212e5d] cursor-pointer active:translate-x-0.5 active:translate-y-0.5'
                  : 'bg-[#c8d1d9] text-[#9ca5c7] border-[#c8d1d9] cursor-not-allowed'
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
