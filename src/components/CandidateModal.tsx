import type { CandidateGroup } from '../types';
import { Check, Award, Target, BookOpen } from 'lucide-react';
import { Button, Modal } from './ui';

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
  return (
    <Modal
      isOpen={Boolean(candidate)}
      onClose={onClose}
      size="lg"
      title={
        candidate ? (
          <span>
            #{candidate.ballotNumber} {candidate.leaderName}
            {candidate.viceName && ` & ${candidate.viceName}`}
          </span>
        ) : null
      }
      subtitle={chairName}
      icon={
        <div className="w-9 h-9 rounded-xl bg-ink text-white font-black flex items-center justify-center text-sm border-2 border-ink shadow-board-xs shrink-0">
          {candidate ? `#${candidate.ballotNumber}` : ''}
        </div>
      }
      bodyClassName="p-6 space-y-5"
      footer={
        <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
          <Button variant="subtle" onClick={onClose}>
            Tutup
          </Button>
          <Button
            variant={isSelected ? 'teal' : 'primary'}
            onClick={() => {
              if (!candidate) return;
              onSelect(candidate.id);
              onClose();
            }}
          >
            <Check className="w-4 h-4" />
            <span>{isSelected ? 'Terpilih Sebagai Pilihan' : 'Pilih Paslon Ini'}</span>
          </Button>
        </div>
      }
    >
      {candidate && (
        <>
          {/* Foto paslon */}
          <div className="relative h-56 rounded-2xl overflow-hidden bg-mist border-2 border-line flex items-center justify-center">
            {candidate.imageUrl ? (
              <img
                src={candidate.imageUrl}
                alt={candidate.leaderName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center p-6">
                <div className="w-16 h-16 rounded-2xl bg-warn-soft border-2 border-warn text-warn mx-auto flex items-center justify-center mb-2 shadow-board-xs-warn">
                  <Award className="w-8 h-8" />
                </div>
                <span className="text-xs font-black text-muted">
                  Paslon No. Urut #{candidate.ballotNumber}
                </span>
              </div>
            )}
          </div>

          {/* Profil pasangan */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-paper-2 border-2 border-line">
              <span className="text-[10px] font-black text-teal uppercase tracking-wider block">
                Calon Ketua
              </span>
              <div className="text-base font-black text-ink mt-0.5">{candidate.leaderName}</div>
            </div>
            {candidate.viceName && (
              <div className="p-4 rounded-2xl bg-paper-2 border-2 border-line">
                <span className="text-[10px] font-black text-teal uppercase tracking-wider block">
                  Calon Wakil Ketua
                </span>
                <div className="text-base font-black text-ink mt-0.5">{candidate.viceName}</div>
              </div>
            )}
          </div>

          {/* Visi */}
          {candidate.vision && (
            <div className="p-5 rounded-2xl bg-warn-soft border-2 border-warn-line">
              <div className="flex items-center gap-2 text-xs font-black text-warn uppercase tracking-wider mb-2">
                <Target className="w-4 h-4" />
                <span>Visi Kepemimpinan</span>
              </div>
              <p className="text-sm font-semibold text-ink leading-relaxed italic">
                &ldquo;{candidate.vision}&rdquo;
              </p>
            </div>
          )}

          {/* Misi */}
          {candidate.mission && (
            <div className="p-5 rounded-2xl bg-teal-soft border-2 border-teal">
              <div className="flex items-center gap-2 text-xs font-black text-teal-deep uppercase tracking-wider mb-2">
                <BookOpen className="w-4 h-4" />
                <span>Program Kerja &amp; Misi Strategis</span>
              </div>
              <div className="text-xs sm:text-sm font-medium text-ink whitespace-pre-line leading-relaxed">
                {candidate.mission}
              </div>
            </div>
          )}
        </>
      )}
    </Modal>
  );
};
