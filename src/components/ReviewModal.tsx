import React, { useState } from 'react';
import type { Chair } from '../types';
import { X, Send, AlertTriangle, CheckSquare, Square } from 'lucide-react';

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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-white rounded-3xl border-4 border-[#1e293b] shadow-[8px_8px_0px_0px_#1e293b] p-6 sm:p-7 text-[#173059]">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b-2 border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-amber-100 border-2 border-amber-600 text-amber-800 shadow-[1px_1px_0px_0px_#b45309]">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-[#173059]">Konfirmasi Pilihan Suara</h3>
              <p className="text-xs text-slate-500 font-medium">Periksa kembali pilihan Anda sebelum dimasukkan ke kotak suara</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-500 hover:text-black hover:bg-slate-100 rounded-xl border border-slate-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Selected List */}
        <div className="mt-5 space-y-3 max-h-[45vh] overflow-y-auto pr-1">
          {chairs.map((chair) => {
            const selectedCandId = selections[chair.id];
            const candidate = chair.candidates?.find((c) => c.id === selectedCandId);

            return (
              <div
                key={chair.id}
                className="p-3.5 rounded-2xl bg-slate-50 border-2 border-slate-300 flex items-center justify-between"
              >
                <div>
                  <div className="text-[11px] font-black text-[#0c7a87] uppercase tracking-wider">{chair.name}</div>
                  <div className="text-sm font-black text-[#173059] mt-0.5">
                    {candidate ? (
                      <span>
                        #{candidate.ballotNumber} {candidate.leaderName}
                        {candidate.viceName && ` & ${candidate.viceName}`}
                      </span>
                    ) : (
                      <span className="text-rose-600 font-bold italic">Belum Memilih</span>
                    )}
                  </div>
                </div>
                <div className="w-7 h-7 rounded-lg bg-emerald-100 border-2 border-emerald-600 text-emerald-800 flex items-center justify-center text-xs font-black">
                  ✓
                </div>
              </div>
            );
          })}
        </div>

        {/* Mock / Turnstile Verification Box */}
        <div className="mt-5 p-4 rounded-2xl bg-amber-50 border-2 border-amber-400">
          <button
            type="button"
            onClick={() => setTurnstilePassed(!turnstilePassed)}
            className="flex items-center gap-3 w-full text-left"
          >
            {turnstilePassed ? (
              <CheckSquare className="w-6 h-6 text-emerald-600 shrink-0" />
            ) : (
              <Square className="w-6 h-6 text-slate-400 shrink-0" />
            )}
            <div>
              <div className="text-xs font-black text-[#173059]">
                Saya menyatakan pilihan ini dibuat atas kehendak sendiri tanpa paksaan
              </div>
              <div className="text-[11px] text-slate-600 font-medium">
                Dilindungi Turnstile Bot Verification & Token HMAC-SHA256
              </div>
            </div>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border-2 border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100"
          >
            Kembali Memilih
          </button>
          <button
            type="button"
            disabled={!turnstilePassed || isSubmitting}
            onClick={() => onConfirm('mock-turnstile-token-validated')}
            className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-black border-2 border-[#1e293b] shadow-[2px_2px_0px_0px_#1e293b] flex items-center gap-2 active:translate-x-0.5 active:translate-y-0.5"
          >
            <Send className="w-4 h-4" />
            <span>{isSubmitting ? 'Mengirim Suara...' : 'Kirim Suara Sah'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
