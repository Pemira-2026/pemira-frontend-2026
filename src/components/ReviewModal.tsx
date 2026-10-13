import React, { useState } from 'react';
import type { Chair } from '../types';
import { X, Send, AlertTriangle, ShieldCheck, CheckSquare, Square } from 'lucide-react';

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl glass-panel rounded-3xl border border-slate-700/80 shadow-2xl p-6 sm:p-7">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">Konfirmasi Pilihan Suara</h3>
              <p className="text-xs text-slate-400">Periksa kembali pilihan Anda sebelum dimasukkan ke kotak suara</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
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
                className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 flex items-center justify-between"
              >
                <div>
                  <div className="text-[11px] font-bold text-indigo-400 uppercase tracking-wider">{chair.name}</div>
                  <div className="text-sm font-bold text-white mt-0.5">
                    {candidate ? (
                      <span>
                        #{candidate.ballotNumber} - {candidate.leaderName}
                        {candidate.viceName && ` & ${candidate.viceName}`}
                      </span>
                    ) : (
                      <span className="text-rose-400 italic text-xs">Belum memilih paslon</span>
                    )}
                  </div>
                </div>
                {candidate ? (
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Sah
                  </span>
                ) : (
                  <span className="px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold">
                    Kosong
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Cloudflare Turnstile Human Verification Box */}
        <div className="mt-5 p-4 rounded-2xl bg-slate-900 border border-indigo-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setTurnstilePassed(!turnstilePassed)}
              className="text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              {turnstilePassed ? (
                <CheckSquare className="w-6 h-6 text-emerald-400" />
              ) : (
                <Square className="w-6 h-6 text-slate-500" />
              )}
            </button>
            <div>
              <div className="text-xs font-bold text-white">Verifikasi Manusia (Bot Protection)</div>
              <div className="text-[11px] text-slate-400">Saya menyatakan saya pemilih sah dan bukan bot</div>
            </div>
          </div>
          <div className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
            <span>Turnstile Secured</span>
          </div>
        </div>

        {/* Warning Note */}
        <p className="mt-4 text-center text-xs text-slate-400">
          ⚠️ Pilihan bersifat <strong className="text-white">final & rahasia</strong>. Setelah dikirim, hak suara Anda tidak dapat diubah kembali.
        </p>

        {/* Action Buttons */}
        <div className="mt-5 flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="w-1/3 py-3 px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-sm rounded-xl transition-colors"
          >
            Ubah Pilihan
          </button>
          <button
            type="button"
            disabled={!turnstilePassed || isSubmitting}
            onClick={() => onConfirm('mock-turnstile-token-client')}
            className="w-2/3 py-3 px-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-sm rounded-xl shadow-glow-emerald transition-all flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span>{isSubmitting ? 'Memasukkan ke Kotak Suara...' : 'Kirim Suara Sekarang'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
