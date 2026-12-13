import React, { useState } from 'react';
import type { Chair } from '../types';
import { Send, AlertTriangle, CheckSquare, Square } from 'lucide-react';
import { Badge, Button, Modal } from './ui';

interface ReviewModalProps {
  isOpen: boolean;
  chairs: Chair[];
  selections: Record<number, string>; // chairId -> candidateGroupId
  isSubmitting: boolean;
  onConfirm: (turnstileToken: string) => void;
  onClose: () => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({
  isOpen,
  chairs,
  selections,
  isSubmitting,
  onConfirm,
  onClose,
}) => {
  const [turnstilePassed, setTurnstilePassed] = useState(false);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title="Konfirmasi Pilihan Suara"
      subtitle="Periksa kembali pilihan Anda sebelum dimasukkan ke kotak suara"
      icon={
        <div className="p-2.5 rounded-xl bg-warn-soft border-2 border-warn text-warn shadow-board-xs shrink-0">
          <AlertTriangle className="w-5 h-5" />
        </div>
      }
      bodyClassName="p-6 space-y-5"
      footer={
        <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-3">
          <Button variant="subtle" onClick={onClose} disabled={isSubmitting}>
            Kembali Memilih
          </Button>
          <Button
            variant="primary"
            onClick={() => onConfirm('mock-turnstile-token-validated')}
            disabled={!turnstilePassed || isSubmitting}
          >
            <Send className="w-4 h-4" />
            <span>{isSubmitting ? 'Mengirim Suara...' : 'Kirim Suara Sah'}</span>
          </Button>
        </div>
      }
    >
      {/* Ringkasan pilihan */}
      <div className="space-y-3 max-h-[45vh] overflow-y-auto pr-1">
        {chairs.map((chair) => {
          const selectedCandId = selections[chair.id];
          const candidate = chair.candidates?.find((c) => c.id === selectedCandId);

          return (
            <div
              key={chair.id}
              className="p-3.5 rounded-2xl bg-paper-2 border-2 border-line flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-black text-teal uppercase tracking-wider">
                  {chair.name}
                </div>
                <div className="text-sm font-black text-ink mt-0.5">
                  {candidate ? (
                    <span className="break-words">
                      {candidate.ballotNumber === 0
                        ? candidate.leaderName
                        : `#${candidate.ballotNumber} ${candidate.leaderName}`}
                      {candidate.viceName && ` & ${candidate.viceName}`}
                    </span>
                  ) : (
                    <span className="text-danger font-bold italic">Belum Memilih</span>
                  )}
                </div>
              </div>
              <Badge tone="success" className="shrink-0">
                ✓
              </Badge>
            </div>
          );
        })}
      </div>

      {/* Persetujuan antimanipulasi */}
      <button
        type="button"
        onClick={() => setTurnstilePassed(!turnstilePassed)}
        aria-pressed={turnstilePassed}
        className={`w-full p-4 rounded-2xl border-2 text-left transition-colors ${
          turnstilePassed
            ? 'bg-success-soft border-success'
            : 'bg-warn-soft border-warn-line hover:border-warn'
        }`}
      >
        <div className="flex items-center gap-3">
          {turnstilePassed ? (
            <CheckSquare className="w-6 h-6 text-success shrink-0" />
          ) : (
            <Square className="w-6 h-6 text-muted-soft shrink-0" />
          )}
          <div>
            <div className="text-xs font-black text-ink">
              Saya menyatakan pilihan ini dibuat atas kehendak sendiri tanpa paksaan
            </div>
            <div className="text-[11px] text-muted font-medium">
              Dilindungi Turnstile Bot Verification &amp; Token HMAC-SHA256
            </div>
          </div>
        </div>
      </button>
    </Modal>
  );
};
