import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import type { Chair, CandidateGroup } from '../types';
import { CandidateModal } from '../components/CandidateModal';
import { ReviewModal } from '../components/ReviewModal';
import {
  Vote,
  CheckCircle,
  FileText,
  AlertCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Award,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface VotingBoothPageProps {
  onOpenDevModal: () => void;
}

export const VotingBoothPage: React.FC<VotingBoothPageProps> = ({ onOpenDevModal }) => {
  const { voter, token, isLoading: authLoading, refreshVoter } = useAuth();
  const navigate = useNavigate();

  const [chairs, setChairs] = useState<Chair[]>([]);
  const [activeChairId, setActiveChairId] = useState<number | null>(null);
  const [selections, setSelections] = useState<Record<number, string>>({}); // chairId -> candidateGroupId
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Modal states
  const [modalCandidate, setModalCandidate] = useState<CandidateGroup | null>(null);
  const [modalChairName, setModalChairName] = useState<string>('');
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch Candidates when voter is available
  useEffect(() => {
    if (!token || !voter) {
      setLoading(false);
      return;
    }

    if (voter.hasVoted) {
      setLoading(false);
      return;
    }

    const loadCandidates = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await api.getBoothCandidates();
        setChairs(data);
        if (data.length > 0) {
          setActiveChairId(data[0].id);
        }
      } catch (err: any) {
        setError(err.message || 'Gagal memuat kandidat');
      } finally {
        setLoading(false);
      }
    };

    loadCandidates();
  }, [token, voter]);

  const handleSelectCandidate = (chairId: number, candidateId: string) => {
    setSelections((prev) => ({
      ...prev,
      [chairId]: candidateId,
    }));
  };

  const activeChair = chairs.find((c) => c.id === activeChairId);
  const totalChairs = chairs.length;
  const selectedCount = Object.keys(selections).length;
  const allSelected = totalChairs > 0 && selectedCount === totalChairs;

  // Submit Vote Handler
  const handleConfirmVote = async (turnstileToken: string) => {
    setIsSubmitting(true);
    try {
      const voteItems = Object.entries(selections).map(([chairIdStr, candidateGroupId]) => ({
        chairId: Number(chairIdStr),
        candidateGroupId,
      }));

      const res = await api.submitVote({
        turnstileToken,
        votes: voteItems,
      });

      // Confetti celebration!
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
      });

      // Simpan receipt di localStorage untuk halaman receipt
      localStorage.setItem('pemira_last_receipt', res.receiptToken);
      localStorage.setItem('pemira_receipt_timestamp', res.timestamp);

      await refreshVoter();
      setIsReviewOpen(false);
      navigate('/receipt');
    } catch (err: any) {
      alert(`Gagal mengirim suara: ${err.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  // 1. Loading State
  if (authLoading || loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center">
        <div className="w-12 h-12 rounded-2xl border-4 border-indigo-500 border-t-transparent animate-spin mb-4" />
        <p className="text-sm font-semibold text-slate-400">Menghubungkan ke Bilik Suara Digital...</p>
      </div>
    );
  }

  // 2. Unauthenticated State (Login Card)
  if (!voter) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-indigo-500/30 shadow-2xl">
          <div className="w-16 h-16 rounded-3xl bg-indigo-600/20 border border-indigo-500/40 text-indigo-400 mx-auto flex items-center justify-center mb-6 shadow-glow">
            <Vote className="w-8 h-8" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Bilik Suara Terproteksi</h2>
          <p className="mt-3 text-sm text-slate-400 leading-relaxed">
            Hanya mahasiswa aktif yang terdaftar di Daftar Pemilih Tetap (DPT) yang berhak menggunakan hak suara.
          </p>

          <div className="mt-8 space-y-3">
            <a
              href={api.getGoogleLoginUrl()}
              className="w-full py-3.5 px-6 rounded-2xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-sm transition-all flex items-center justify-center gap-3 shadow-lg"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>Masuk dengan Google SSO Kampus</span>
            </a>

            <button
              onClick={onOpenDevModal}
              className="w-full py-3.5 px-6 rounded-2xl glass-card text-indigo-300 hover:text-white hover:bg-slate-800 font-semibold text-sm transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span>Simulasi Uji Coba Akun (Dev Mode)</span>
            </button>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-800 text-[11px] text-slate-500 flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Dilindungi Single Session & Dynamic State CSRF Protection</span>
          </div>
        </div>
      </div>
    );
  }

  // 3. Already Voted State
  if (voter.hasVoted) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-emerald-500/30 shadow-2xl">
          <div className="w-16 h-16 rounded-3xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mx-auto flex items-center justify-center mb-6 shadow-glow-emerald">
            <CheckCircle className="w-8 h-8" />
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider">
            Hak Suara Telah Digunakan
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-3">Terima Kasih, {voter.fullName}!</h2>
          <p className="mt-3 text-sm text-slate-400 leading-relaxed">
            Anda telah berhasil menyalurkan aspirasi Anda pada PEMIRA 2026. Suara Anda telah aman tersimpan di dalam kotak suara anonim.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => navigate('/receipt')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-glow transition-all flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" />
              <span>Lihat Tanda Terima Digital</span>
            </button>
            <button
              onClick={() => navigate('/verify-receipt')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl glass-card text-slate-300 hover:text-white font-semibold text-sm transition-all"
            >
              Cek Keabsahan Token
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 4. Error State
  if (error || chairs.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <div className="glass-panel p-8 rounded-3xl border border-rose-500/30">
          <AlertCircle className="w-12 h-12 text-rose-400 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-white">Tidak Ada Kategori Pemilihan</h3>
          <p className="text-xs text-slate-400 mt-2">{error || 'Data kursi pemilihan belum tersedia untuk jurusan Anda.'}</p>
        </div>
      </div>
    );
  }

  // 5. Active Voting Booth Experience
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-32">
      {/* Voter Profile Banner */}
      <div className="glass-card p-4 sm:p-5 rounded-2xl mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <h1 className="text-lg sm:text-xl font-bold text-white">Bilik Suara Resmi PEMIRA 2026</h1>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Pemilih: <strong className="text-slate-200">{voter.fullName}</strong> ({voter.nim}) • Jurusan:{' '}
            <strong className="text-indigo-400">{voter.major}</strong>
          </p>
        </div>
        <div className="px-3 py-1.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-300 flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Zero-Linkability Active</span>
        </div>
      </div>

      {/* Category Tabs (BEM, MPM, HMJ) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-8 no-scrollbar">
        {chairs.map((chair) => {
          const isSelected = !!selections[chair.id];
          const isActive = chair.id === activeChairId;

          return (
            <button
              key={chair.id}
              onClick={() => setActiveChairId(chair.id)}
              className={`px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all flex items-center gap-2 border ${
                isActive
                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-glow'
                  : 'glass-card text-slate-400 hover:text-white border-slate-800'
              }`}
            >
              <span>{chair.name}</span>
              {isSelected ? (
                <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs">
                  ✓
                </span>
              ) : (
                <span className="w-2 h-2 rounded-full bg-slate-600" />
              )}
            </button>
          );
        })}
      </div>

      {/* Candidate Cards Grid */}
      {activeChair && (
        <div>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">{activeChair.name}</h2>
              <p className="text-xs text-slate-400 mt-1">Pilih 1 pasangan calon untuk kategori ini.</p>
            </div>
            {selections[activeChair.id] && (
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                ✓ Sudah Dipilih
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeChair.candidates && activeChair.candidates.length > 0 ? (
              activeChair.candidates.map((cand) => {
                const isSelected = selections[activeChair.id] === cand.id;

                return (
                  <div
                    key={cand.id}
                    className={`relative rounded-3xl p-6 transition-all duration-300 flex flex-col justify-between border ${
                      isSelected
                        ? 'bg-slate-900 border-indigo-500 shadow-glow'
                        : 'glass-card border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {/* Ballot Number Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white font-extrabold text-xl flex items-center justify-center shadow-glow">
                        #{cand.ballotNumber}
                      </div>
                      {isSelected && (
                        <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold flex items-center gap-1">
                          <CheckCircle className="w-3.5 h-3.5" />
                          Pilihan Anda
                        </span>
                      )}
                    </div>

                    {/* Image / Placeholder */}
                    <div className="h-44 rounded-2xl overflow-hidden bg-slate-900/90 border border-slate-800 flex items-center justify-center mb-4">
                      {cand.imageUrl ? (
                        <img src={cand.imageUrl} alt={cand.leaderName} className="w-full h-full object-cover" />
                      ) : (
                        <div className="text-center p-4">
                          <Award className="w-10 h-10 text-indigo-400 mx-auto mb-2 opacity-60" />
                          <span className="text-xs font-semibold text-slate-400">Paslon No. {cand.ballotNumber}</span>
                        </div>
                      )}
                    </div>

                    {/* Candidate Names */}
                    <div className="mb-6">
                      <h3 className="text-lg font-bold text-white leading-snug">
                        {cand.leaderName}
                        {cand.viceName && (
                          <span className="block text-sm font-semibold text-slate-300 mt-0.5">
                            & {cand.viceName}
                          </span>
                        )}
                      </h3>
                      {cand.vision && (
                        <p className="mt-2 text-xs text-slate-400 line-clamp-2 italic">"{cand.vision}"</p>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="grid grid-cols-2 gap-2 mt-auto">
                      <button
                        onClick={() => {
                          setModalCandidate(cand);
                          setModalChairName(activeChair.name);
                        }}
                        className="py-2.5 px-3 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors flex items-center justify-center gap-1"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Visi Misi</span>
                      </button>

                      <button
                        onClick={() => handleSelectCandidate(activeChair.id, cand.id)}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 ${
                          isSelected
                            ? 'bg-emerald-600 text-white shadow-glow-emerald'
                            : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-glow'
                        }`}
                      >
                        <span>{isSelected ? 'Terpilih' : 'Pilih'}</span>
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-full text-center py-12 glass-card rounded-3xl text-slate-400 text-sm">
                Belum ada calon yang didaftarkan untuk kategori ini.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating Bottom Sticky Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 glass-panel border-t border-slate-800 p-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 flex items-center justify-center font-bold text-sm">
              {selectedCount}/{totalChairs}
            </div>
            <div>
              <div className="text-sm font-bold text-white">
                {allSelected ? 'Seluruh Kategori Selesai Dipilih' : `${selectedCount} dari ${totalChairs} Kursi Dipilih`}
              </div>
              <div className="text-xs text-slate-400">
                {allSelected ? 'Anda siap melakukan verifikasi & pengiriman suara.' : 'Lengkapi pilihan pada seluruh tab kategori.'}
              </div>
            </div>
          </div>

          <button
            disabled={!allSelected}
            onClick={() => setIsReviewOpen(true)}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-extrabold text-sm shadow-glow-emerald transition-all flex items-center justify-center gap-2"
          >
            <span>Konfirmasi & Kirim Suara</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Candidate Modal (Visi Misi) */}
      <CandidateModal
        candidate={modalCandidate}
        chairName={modalChairName}
        isSelected={modalCandidate ? selections[activeChair?.id || 0] === modalCandidate.id : false}
        onSelect={(cid) => activeChair && handleSelectCandidate(activeChair.id, cid)}
        onClose={() => setModalCandidate(null)}
      />

      {/* Review Modal */}
      <ReviewModal
        isOpen={isReviewOpen}
        chairs={chairs}
        selections={selections}
        isSubmitting={isSubmitting}
        onConfirm={handleConfirmVote}
        onClose={() => setIsReviewOpen(false)}
      />
    </div>
  );
};
