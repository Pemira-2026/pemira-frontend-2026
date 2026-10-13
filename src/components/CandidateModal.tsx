import type { CandidateGroup } from '../types';
import { X, Check, Award, Target, BookOpen } from 'lucide-react';

interface CandidateModalProps {
  candidate: CandidateGroup | null;
  chairName: string;
  isSelected: boolean;
  onSelect: (candidateId: string) => void;
  onClose: () => void;
}

export const CandidateModal: React.FC<CandidateModalProps> = ({
  candidate,
  chairName,
  isSelected,
  onSelect,
  onClose,
}) => {
  if (!candidate) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[90vh] flex flex-col glass-panel rounded-3xl border border-slate-700/80 shadow-2xl overflow-hidden">
        {/* Header Modal */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-indigo-400 tracking-wider uppercase">
              {chairName}
            </span>
            <div className="flex items-center gap-3 mt-1">
              <span className="w-8 h-8 rounded-xl bg-indigo-600 text-white font-extrabold flex items-center justify-center text-sm shadow-glow">
                #{candidate.ballotNumber}
              </span>
              <h2 className="text-xl font-bold text-white">
                {candidate.leaderName}
                {candidate.viceName && ` & ${candidate.viceName}`}
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scroll Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Foto Paslon */}
          <div className="relative h-56 rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center">
            {candidate.imageUrl ? (
              <img
                src={candidate.imageUrl}
                alt={candidate.leaderName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center p-6">
                <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mx-auto flex items-center justify-center mb-2">
                  <Award className="w-8 h-8" />
                </div>
                <p className="text-sm font-semibold text-slate-300">
                  Pasangan Calon No. {candidate.ballotNumber}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{chairName}</p>
              </div>
            )}
            <div className="absolute top-3 left-3 px-3 py-1 bg-navy-950/80 backdrop-blur-md rounded-full text-xs font-bold text-indigo-300 border border-indigo-500/30">
              Kandidat Resmi PEMIRA
            </div>
          </div>

          {/* Visi */}
          {candidate.vision && (
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
              <div className="flex items-center gap-2 text-sm font-bold text-indigo-400 mb-2">
                <Target className="w-4 h-4" />
                <span>VISI</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                {candidate.vision}
              </p>
            </div>
          )}

          {/* Misi */}
          {candidate.mission && (
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
              <div className="flex items-center gap-2 text-sm font-bold text-indigo-400 mb-2">
                <BookOpen className="w-4 h-4" />
                <span>MISI</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                {candidate.mission}
              </p>
            </div>
          )}

          {/* Program Kerja */}
          {candidate.workPrograms && (
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
              <div className="flex items-center gap-2 text-sm font-bold text-indigo-400 mb-2">
                <Award className="w-4 h-4" />
                <span>PROGRAM KERJA UNGGULAN</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                {candidate.workPrograms}
              </p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-5 border-t border-slate-800 flex items-center justify-end gap-3 bg-slate-900/50">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-semibold text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
          >
            Tutup
          </button>
          <button
            onClick={() => {
              onSelect(candidate.id);
              onClose();
            }}
            className={`px-6 py-2.5 text-sm font-bold rounded-xl transition-all flex items-center gap-2 ${
              isSelected
                ? 'bg-emerald-600 text-white shadow-glow-emerald hover:bg-emerald-500'
                : 'bg-indigo-600 text-white shadow-glow hover:bg-indigo-500'
            }`}
          >
            <Check className="w-4 h-4" />
            <span>{isSelected ? 'Pilihan Terpilih' : 'Pilih Paslon Ini'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
