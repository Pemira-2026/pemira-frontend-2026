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
  FileText,
} from 'lucide-react';
import type { Chair } from '../../types';
import { Badge, Button, Modal } from '../ui';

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
  onClose,
  stepNumber,
  totalSteps,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <Modal
      isOpen={isOpen && Boolean(chair)}
      onClose={onClose}
      size="xl"
      title={chair?.name}
      subtitle={chair?.scope}
      icon={
        <div className="w-10 h-10 rounded-xl bg-gold border-2 border-ink flex items-center justify-center shadow-board-xs shrink-0">
          <Vote className="w-5 h-5 text-ink stroke-[2.5]" />
        </div>
      }
      bodyClassName="p-4 sm:p-6 bg-paper space-y-4"
      footer={
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-muted text-center sm:text-left">
            {selectedCandidateId ? (
              <span className="text-teal font-bold flex items-center gap-1">
                <Check className="w-4 h-4" />
                1 Pasangan Calon Berhasil Dipilih.
              </span>
            ) : (
              <span className="text-clay font-semibold">
                *Pilih salah satu pasangan calon untuk melanjutkan.
              </span>
            )}
          </div>

          <Button
            variant="primary"
            size="lg"
            disabled={!selectedCandidateId}
            onClick={onConfirm}
            className="w-full sm:w-auto whitespace-normal text-center leading-snug"
          >
            <span>Simpan Pilihan & Lanjut ke Blok Berikutnya</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </Button>
        </div>
      }
    >
      {chair && (
        <>
          <div className="flex items-center justify-between gap-3">
            <Badge tone="teal" size="md">
              Blok {stepNumber} dari {totalSteps}
            </Badge>
            <span className="text-[11px] font-bold text-warn">Pilih 1 Paslon</span>
          </div>

          <p className="text-xs text-muted font-medium">
            Silakan periksa rekam jejak, visi, misi, dan tentukan pasangan calon pilihan Anda di
            bawah ini:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:items-start">
            {chair.candidates.map((cand) => {
              const isSelected = selectedCandidateId === cand.id;
              const isExpanded = expandedId === cand.id;

              return (
                <motion.div
                  key={cand.id}
                  onClick={() => onSelectCandidate(cand.id)}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectCandidate(cand.id);
                    }
                  }}
                  className={`relative rounded-2xl border-3 transition-all cursor-pointer overflow-hidden flex flex-col justify-between ${
                    isSelected
                      ? 'bg-white border-ink shadow-board ring-2 ring-gold'
                      : 'bg-white border-line shadow-board-sm-line hover:border-ink hover:shadow-board-sm'
                  }`}
                >
                  {/* Ribbon nomor urut */}
                  <div className="p-3 bg-paper-2 border-b-2 border-line flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-lg bg-gold text-ink font-black font-mono text-sm flex items-center justify-center border border-ink">
                        {cand.ballotNumber === 0 ? 'K' : `#${cand.ballotNumber}`}
                      </span>
                      <span className="text-xs font-black tracking-wider text-ink uppercase">
                        {cand.ballotNumber === 0 ? 'Kotak Kosong' : `Paslon ${cand.ballotNumber}`}
                      </span>
                    </div>

                    {/* Indikator radio */}
                    <span
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                        isSelected ? 'border-gold bg-gold text-ink shadow-sm' : 'border-line-soft'
                      }`}
                    >
                      {isSelected && <Check className="w-4 h-4 stroke-[3] text-ink" />}
                    </span>
                  </div>

                  {/* Identitas kandidat */}
                  <div className="p-4 flex gap-3.5 items-start">
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-paper border-2 border-ink shrink-0 shadow-board-xs">
                      {cand.imageUrl ? (
                        <img
                          src={cand.imageUrl}
                          alt={cand.leaderName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-line text-muted">
                          <User className="w-8 h-8" />
                        </div>
                      )}
                      <span className="absolute bottom-0 inset-x-0 bg-muted text-[9px] text-center text-white py-0.5 font-bold">
                        {cand.ballotNumber === 0 ? 'KOSONG' : `NO. ${cand.ballotNumber}`}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="text-[11px] text-warn font-bold uppercase tracking-wider flex items-center gap-1">
                        <Award className="w-3.5 h-3.5" />
                        <span>Ketua</span>
                      </div>
                      <h3 className="text-sm sm:text-base font-black text-ink truncate">
                        {cand.leaderName}
                      </h3>

                      {cand.viceName && (
                        <div className="mt-1.5">
                          <div className="text-[11px] text-muted font-bold uppercase tracking-wider">
                            Wakil Ketua
                          </div>
                          <h4 className="text-xs sm:text-sm font-bold text-muted truncate">
                            {cand.viceName}
                          </h4>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Cuplikan visi & aksi expand */}
                  <div className="px-3.5 sm:px-4 pb-3 flex flex-col flex-1">
                    {cand.vision && (
                      <div className="bg-paper-2 p-2.5 sm:p-3 rounded-xl border border-line flex-1">
                        <p className="text-xs text-muted italic leading-relaxed break-words">
                          &ldquo;{cand.vision}&rdquo;
                        </p>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={(e) => toggleExpand(cand.id, e)}
                      aria-expanded={isExpanded}
                      className="mt-2.5 text-[11px] font-bold text-teal hover:text-ink flex items-center gap-1 transition-colors self-start cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5 shrink-0" />
                      <span>{isExpanded ? 'Sembunyikan Visi-Misi' : 'Lihat Visi-Misi Lengkap'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                      )}
                    </button>
                  </div>

                  {/* Akordeon visi-misi */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="px-4 pb-4 pt-2 border-t-2 border-line bg-paper-2 text-xs space-y-2.5 overflow-hidden"
                      >
                        {cand.vision && (
                          <div>
                            <span className="font-bold text-warn uppercase text-[10px] block">Visi:</span>
                            <p className="text-ink leading-relaxed mt-0.5">{cand.vision}</p>
                          </div>
                        )}

                        {cand.mission && (
                          <div>
                            <span className="font-bold text-teal uppercase text-[10px] block">Misi:</span>
                            <p className="text-muted leading-relaxed mt-0.5 whitespace-pre-line font-mono text-[11px]">
                              {cand.mission}
                            </p>
                          </div>
                        )}

                        {cand.workPrograms && (
                          <div>
                            <span className="font-bold text-clay uppercase text-[10px] block">
                              Program Kerja Unggulan:
                            </span>
                            <p className="text-muted leading-relaxed mt-0.5 font-mono text-[11px]">
                              {cand.workPrograms}
                            </p>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Penanda terpilih */}
                  {isSelected && (
                    <div className="bg-teal text-white text-[11px] font-black uppercase text-center py-1.5 tracking-wider flex items-center justify-center gap-1.5 border-t-2 border-ink">
                      <Sparkles className="w-3.5 h-3.5 text-gold" />
                      <span>Paslon Terpilih di Bilik Ini</span>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </>
      )}
    </Modal>
  );
};
