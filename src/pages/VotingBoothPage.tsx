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
  const { voter, token, isLoading: authLoading } = useAuth();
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

      // Simpan receipt di localStorage untuk dicetak di halaman receipt
      localStorage.setItem('pemira_last_receipt', res.receiptToken);
      localStorage.setItem('pemira_receipt_timestamp', new Date().toISOString());

      // Redirect ke receipt
      setIsReviewOpen(false);
      navigate('/receipt');
    } catch (err: any) {
      alert(err.message || 'Gagal mengirim suara');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 1. Loading State
  if (authLoading || (token && loading)) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4 text-[#173059]">
        <div className="w-12 h-12 border-4 border-slate-300 border-t-[#0c7a87] rounded-full animate-spin mb-4" />
        <p className="text-sm font-bold">Mempersiapkan Bilik Suara...</p>
      </div>
    );
  }

  // 2. Unauthenticated State
  if (!voter) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center text-[#173059]">
        <div className="bg-white p-8 sm:p-10 rounded-3xl border-4 border-[#1e293b] shadow-[6px_6px_0px_0px_#1e293b]">
          <div className="w-16 h-16 rounded-2xl bg-[#173059] border-2 border-[#1e293b] text-white mx-auto flex items-center justify-center mb-6 shadow-[3px_3px_0px_0px_#000]">
            <Vote className="w-8 h-8 text-amber-300" />
          </div>
          <span className="stamp-rubber text-[10px] mb-2">OTORISASI PEMILIH</span>
          <h2 className="text-2xl font-black text-[#173059] mt-2">Masuk ke Bilik Suara</h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 font-medium">
            Gunakan akun Google SSO resmi kampus untuk memverifikasi hak suara Anda pada DPT PEMIRA 2026.
          </p>

          <div className="mt-8 space-y-3">
            <a
              href={`${import.meta.env.VITE_BACKEND_API_URL || 'http://localhost:8080'}/api/auth/google/login`}
              className="w-full py-3.5 px-6 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-black text-sm border-2 border-[#1e293b] shadow-[3px_3px_0px_0px_#1e293b] transition-all flex items-center justify-center gap-3 active:translate-x-0.5 active:translate-y-0.5"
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
              className="w-full py-3.5 px-6 rounded-2xl bg-[#0c7a87] hover:bg-[#095f69] text-white font-black text-sm border-2 border-[#1e293b] shadow-[3px_3px_0px_0px_#1e293b] transition-all flex items-center justify-center gap-2 active:translate-x-0.5 active:translate-y-0.5"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Simulasi Uji Coba Akun (Dev Mode)</span>
            </button>
          </div>

          <div className="mt-6 pt-6 border-t-2 border-slate-200 text-[11px] text-slate-500 font-semibold flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Dilindungi Single Session & Dynamic State CSRF Protection</span>
          </div>
        </div>
      </div>
    );
  }

  // 3. Already Voted State
  if (voter.hasVoted) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center text-[#173059]">
        <div className="bg-white p-8 sm:p-10 rounded-3xl border-4 border-[#1e293b] shadow-[6px_6px_0px_0px_#1e293b]">
          <div className="w-16 h-16 rounded-3xl bg-emerald-100 border-2 border-emerald-600 text-emerald-700 mx-auto flex items-center justify-center mb-4 shadow-[3px_3px_0px_0px_#047857]">
            <CheckCircle className="w-8 h-8" />
          </div>
          <span className="stamp-rubber text-[10px]">SUDAH COBLOS</span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#173059] mt-3">Terima Kasih, {voter.fullName}!</h2>
          <p className="mt-2 text-sm text-slate-600 font-medium leading-relaxed">
            Anda telah berhasil menyalurkan hak suara Anda pada PEMIRA 2026. Suara Anda telah aman tersimpan di dalam kotak suara anonim.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => navigate('/receipt')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-[#173059] hover:bg-[#1f3f73] text-white font-black text-sm border-2 border-[#1e293b] shadow-[3px_3px_0px_0px_#1e293b] transition-all flex items-center justify-center gap-2 active:translate-x-0.5 active:translate-y-0.5"
            >
              <FileText className="w-4 h-4" />
              <span>Lihat Tanda Terima Digital</span>
            </button>
            <button
              onClick={() => navigate('/verify-receipt')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-[#0c7a87] font-black text-sm border-2 border-[#1e293b] shadow-[3px_3px_0px_0px_#1e293b] transition-all active:translate-x-0.5 active:translate-y-0.5"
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
      <div className="max-w-md mx-auto px-4 py-16 text-center text-[#173059]">
        <div className="bg-white p-8 rounded-3xl border-4 border-rose-600 shadow-[6px_6px_0px_0px_#b91c1c]">
          <AlertCircle className="w-12 h-12 text-rose-600 mx-auto mb-4" />
          <h3 className="text-lg font-black text-rose-800">Tidak Ada Kategori Pemilihan</h3>
          <p className="text-xs text-slate-600 mt-2 font-medium">{error || 'Data kursi pemilihan belum tersedia untuk jurusan Anda.'}</p>
        </div>
      </div>
    );
  }

  // 5. Active Voting Booth Experience
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-32 text-[#173059]">
      
      {/* Voter Profile Banner */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-3 border-[#1e293b] shadow-[4px_4px_0px_0px_#1e293b]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse border border-emerald-700" />
            <h1 className="text-lg sm:text-xl font-black text-[#173059]">Bilik Suara Resmi PEMIRA 2026</h1>
          </div>
          <p className="text-xs text-slate-600 mt-1 font-medium">
            Pemilih: <strong className="text-[#173059] font-black">{voter.fullName}</strong> ({voter.nim}) • Jurusan:{' '}
            <strong className="text-[#0c7a87] font-black">{voter.major}</strong>
          </p>
        </div>
        <div className="px-3.5 py-1.5 rounded-xl bg-teal-50 border-2 border-[#0c7a87] text-xs font-black text-[#0c7a87] flex items-center gap-1.5 shadow-[1px_1px_0px_0px_#0c7a87]">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Zero-Linkability Guard Aktif</span>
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
              className={`px-5 py-3 rounded-2xl font-black text-xs sm:text-sm whitespace-nowrap transition-all flex items-center gap-2 border-2 ${
                isActive
                  ? 'bg-[#173059] text-white border-[#1e293b] shadow-[3px_3px_0px_0px_#1e293b]'
                  : 'bg-white text-slate-700 hover:text-black border-slate-400 shadow-[2px_2px_0px_0px_#94a3b8]'
              }`}
            >
              <span>{chair.name}</span>
              {isSelected ? (
                <span className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold shadow-sm">
                  ✓
                </span>
              ) : (
                <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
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
              <h2 className="text-xl sm:text-2xl font-black text-[#173059]">{activeChair.name}</h2>
              <p className="text-xs text-slate-600 font-medium mt-1">Pilih 1 pasangan calon untuk kategori ini.</p>
            </div>
            {selections[activeChair.id] && (
              <span className="px-3 py-1 rounded-full bg-emerald-100 border-2 border-emerald-500 text-emerald-800 text-xs font-black">
                ✓ Pilihan Tersimpan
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
                    className={`relative rounded-3xl p-6 transition-all duration-200 flex flex-col justify-between border-3 ${
                      isSelected
                        ? 'bg-amber-50 border-[#1e293b] shadow-[6px_6px_0px_0px_#1e293b] ring-2 ring-amber-400'
                        : 'bg-white border-[#1e293b] shadow-[4px_4px_0px_0px_#1e293b] hover:-translate-y-1'
                    }`}
                  >
                    {/* Ballot Number Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-[#173059] text-white font-black text-xl flex items-center justify-center border-2 border-[#1e293b] shadow-[2px_2px_0px_0px_#1e293b]">
                        #{cand.ballotNumber}
                      </div>
                      {isSelected && (
                        <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border-2 border-emerald-600 text-xs font-black flex items-center gap-1 shadow-sm">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-700" />
                          Pilihan Anda
                        </span>
                      )}
                    </div>

                    {/* Image / Placeholder */}
                    <div className="h-44 rounded-2xl overflow-hidden bg-slate-100 border-2 border-slate-700 flex items-center justify-center mb-4">
                      {cand.imageUrl ? (
                        <img src={cand.imageUrl} alt={cand.leaderName} className="w-full h-full object-cover" />
                      ) : (
                        <div className="text-center p-4">
                          <Award className="w-10 h-10 text-slate-500 mx-auto mb-2 opacity-70" />
                          <span className="text-xs font-bold text-slate-600">Paslon No. {cand.ballotNumber}</span>
                        </div>
                      )}
                    </div>

                    {/* Candidate Names */}
                    <div className="mb-6">
                      <h3 className="text-lg font-black text-[#173059] leading-snug">
                        {cand.leaderName}
                        {cand.viceName && (
                          <span className="block text-sm font-bold text-slate-600 mt-0.5">
                            & {cand.viceName}
                          </span>
                        )}
                      </h3>
                      {cand.vision && (
                        <p className="mt-2 text-xs text-slate-600 line-clamp-2 italic font-medium">"{cand.vision}"</p>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="grid grid-cols-2 gap-2 mt-auto">
                      <button
                        onClick={() => {
                          setModalCandidate(cand);
                          setModalChairName(activeChair.name);
                        }}
                        className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold border-2 border-slate-400 transition-colors flex items-center justify-center gap-1 shadow-[1px_1px_0px_0px_#000]"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Visi Misi</span>
                      </button>

                      <button
                        onClick={() => handleSelectCandidate(activeChair.id, cand.id)}
                        className={`py-2.5 px-3 rounded-xl text-xs font-black border-2 border-[#1e293b] transition-all flex items-center justify-center gap-1 shadow-[2px_2px_0px_0px_#1e293b] active:translate-x-0.5 active:translate-y-0.5 ${
                          isSelected
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#173059] hover:bg-[#1f3f73] text-white'
                        }`}
                      >
                        <span>{isSelected ? '✓ Terpilih' : 'Coblos'}</span>
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-full text-center py-12 bg-white rounded-3xl border-3 border-slate-400 text-slate-500 font-bold text-sm">
                Belum ada calon yang didaftarkan untuk kategori ini.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating Bottom Sticky Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t-4 border-[#1e293b] p-4 shadow-[0_-4px_12px_rgba(0,0,0,0.08)]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-amber-100 border-2 border-[#1e293b] text-[#173059] flex items-center justify-center font-black text-sm shadow-[2px_2px_0px_0px_#1e293b]">
              {selectedCount}/{totalChairs}
            </div>
            <div>
              <div className="text-sm font-black text-[#173059]">
                {allSelected ? 'Seluruh Kursi Selesai Dipilih!' : `${selectedCount} dari ${totalChairs} Kursi Dipilih`}
              </div>
              <div className="text-xs text-slate-600 font-medium">
                {allSelected ? 'Anda siap melakukan verifikasi & submit ke kotak suara.' : 'Lengkapi pilihan pada seluruh tab kategori.'}
              </div>
            </div>
          </div>

          <button
            disabled={!allSelected}
            onClick={() => setIsReviewOpen(true)}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-black text-sm border-2 border-[#1e293b] shadow-[3px_3px_0px_0px_#1e293b] transition-all flex items-center justify-center gap-2 active:translate-x-0.5 active:translate-y-0.5"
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
