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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[90vh] flex flex-col bg-white rounded-3xl border-4 border-[#1e293b] shadow-[8px_8px_0px_0px_#1e293b] overflow-hidden text-[#173059]">
        {/* Header Modal */}
        <div className="p-6 border-b-2 border-slate-200 flex items-center justify-between">
          <div>
            <span className="text-xs font-black text-[#0c7a87] tracking-wider uppercase">
              {chairName}
            </span>
            <div className="flex items-center gap-3 mt-1">
              <span className="w-9 h-9 rounded-xl bg-[#173059] text-white font-black flex items-center justify-center text-sm border-2 border-[#1e293b] shadow-[2px_2px_0px_0px_#1e293b]">
                #{candidate.ballotNumber}
              </span>
              <h2 className="text-xl font-black text-[#173059]">
                {candidate.leaderName}
                {candidate.viceName && ` & ${candidate.viceName}`}
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-black hover:bg-slate-100 rounded-xl border border-slate-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scroll Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Foto Paslon */}
          <div className="relative h-56 rounded-2xl overflow-hidden bg-slate-100 border-2 border-slate-700 flex items-center justify-center">
            {candidate.imageUrl ? (
              <img
                src={candidate.imageUrl}
                alt={candidate.leaderName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center p-6">
                <div className="w-16 h-16 rounded-2xl bg-amber-100 border-2 border-amber-600 text-amber-700 mx-auto flex items-center justify-center mb-2 shadow-[2px_2px_0px_0px_#b45309]">
                  <Award className="w-8 h-8" />
                </div>
                <span className="text-xs font-black text-slate-600">Paslon No. Urut #{candidate.ballotNumber}</span>
              </div>
            )}
          </div>

          {/* Profil Pasangan */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-300">
              <span className="text-[10px] font-black text-[#0c7a87] uppercase tracking-wider block">Calon Ketua</span>
              <div className="text-base font-black text-[#173059] mt-0.5">{candidate.leaderName}</div>
            </div>
            {candidate.viceName && (
              <div className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-300">
                <span className="text-[10px] font-black text-[#0c7a87] uppercase tracking-wider block">Calon Wakil Ketua</span>
                <div className="text-base font-black text-[#173059] mt-0.5">{candidate.viceName}</div>
              </div>
            )}
          </div>

          {/* Visi */}
          {candidate.vision && (
            <div className="p-5 rounded-2xl bg-amber-50 border-2 border-amber-400 shadow-[2px_2px_0px_0px_#d97706]">
              <div className="flex items-center gap-2 text-xs font-black text-amber-900 uppercase tracking-wider mb-2">
                <Target className="w-4 h-4 text-amber-700" />
                <span>Visi Kepemimpinan</span>
              </div>
              <p className="text-sm font-semibold text-slate-800 leading-relaxed italic">
                "{candidate.vision}"
              </p>
            </div>
          )}

          {/* Misi */}
          {candidate.mission && (
            <div className="p-5 rounded-2xl bg-teal-50 border-2 border-teal-400 shadow-[2px_2px_0px_0px_#0d9488]">
              <div className="flex items-center gap-2 text-xs font-black text-teal-900 uppercase tracking-wider mb-2">
                <BookOpen className="w-4 h-4 text-teal-700" />
                <span>Program Kerja & Misi Strategis</span>
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-800 whitespace-pre-line leading-relaxed">
                {candidate.mission}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t-2 border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border-2 border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-200"
          >
            Tutup
          </button>
          <button
            onClick={() => {
              onSelect(candidate.id);
              onClose();
            }}
            className={`px-6 py-2.5 rounded-xl font-black text-xs border-2 border-[#1e293b] shadow-[2px_2px_0px_0px_#1e293b] flex items-center gap-2 active:translate-x-0.5 active:translate-y-0.5 ${
              isSelected
                ? 'bg-emerald-600 text-white'
                : 'bg-[#173059] hover:bg-[#1f3f73] text-white'
            }`}
          >
            <Check className="w-4 h-4" />
            <span>{isSelected ? '✓ Terpilih Sebagai Pilihan' : 'Pilih Paslon Ini'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
