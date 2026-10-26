import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { 
  Vote, 
  Zap, 
  AlertCircle, 
  User, 
  ArrowRight, 
  Sparkles
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import type { Chair } from '../types';
import { MonopolyBoard } from '../components/voting/MonopolyBoard';
import type { BoardStep } from '../components/voting/MonopolyBoard';
import { CandidateSelectModal } from '../components/voting/CandidateSelectModal';
import { VoteReceiptCard } from '../components/voting/VoteReceiptCard';

interface VotingPageProps {
  onOpenDevModal?: () => void;
}

export const VotingPage: React.FC<VotingPageProps> = ({ onOpenDevModal }) => {
  const { voter, token, isLoading: authLoading } = useAuth();

  // Core Data States
  const [chairs, setChairs] = useState<Chair[]>([]);
  const [selections, setSelections] = useState<Record<number, string>>({}); // chairId -> candidateGroupId
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Board Navigation States
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPawnMoving, setIsPawnMoving] = useState(false);
  const [hasShownTutorial, setHasShownTutorial] = useState(false);

  // Modals & Panels
  const [isTutorialOpen, setIsTutorialOpen] = useState(false);
  const [isCandidateModalOpen, setIsCandidateModalOpen] = useState(false);
  const [activeModalChair, setActiveModalChair] = useState<Chair | null>(null);
  const [isSubmitReviewOpen, setIsSubmitReviewOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Completed Receipt State
  const [receiptData, setReceiptData] = useState<{
    receiptToken: string;
    timestamp: string;
  } | null>(null);

  // Fast Mode Toggle (Accessibility for low-end devices)
  const [isFastMode, setIsFastMode] = useState<boolean>(() => {
    return localStorage.getItem('pemira_fast_mode') === 'true';
  });

  // Toggle Fast Mode Handler
  const toggleFastMode = () => {
    setIsFastMode((prev) => {
      const next = !prev;
      localStorage.setItem('pemira_fast_mode', String(next));
      return next;
    });
  };

  // 1. Load Candidates for the voter
  useEffect(() => {
    if (!token || !voter) {
      setLoading(false);
      return;
    }

    // Check if voter has already voted
    if (voter.hasVoted) {
      const savedReceipt = localStorage.getItem('pemira_last_receipt');
      if (savedReceipt) {
        setReceiptData({
          receiptToken: savedReceipt,
          timestamp: localStorage.getItem('pemira_receipt_timestamp') || new Date().toLocaleString('id-ID'),
        });
      }
      setLoading(false);
      return;
    }

    const fetchCandidates = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await api.getBoothCandidates();
        setChairs(data);
      } catch (err: any) {
        setError(err.message || 'Gagal memuat daftar kursi dan kandidat');
      } finally {
        setLoading(false);
      }
    };

    fetchCandidates();
  }, [token, voter]);

  // 2. Automatically trigger Tutorial Modal once voter and board are loaded
  useEffect(() => {
    if (!loading && voter && !voter.hasVoted && chairs.length > 0 && !hasShownTutorial && !receiptData) {
      const timer = setTimeout(() => {
        setIsTutorialOpen(true);
        setHasShownTutorial(true);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [loading, voter, chairs, hasShownTutorial, receiptData]);

  // Prepare Board Steps (Start -> Chairs -> Finish)
  const boardSteps: BoardStep[] = React.useMemo(() => {
    const steps: BoardStep[] = [
      {
        id: 'start-tile',
        type: 'start',
        title: 'START / GO',
        subtitle: 'Daftar Pemilih Tetap',
        isCompleted: true,
        color: '#dca92b',
      },
    ];

    const colors = ['#212e5d', '#00828a', '#9f5550', '#4a4e69', '#3d5a80'];

    chairs.forEach((chair, idx) => {
      const selectedCandId = selections[chair.id];
      const selectedCand = chair.candidates.find((c) => c.id === selectedCandId);

      steps.push({
        id: `chair-${chair.id}`,
        type: 'chair',
        title: chair.name,
        subtitle: chair.scope,
        chairId: chair.id,
        chair: chair,
        selectedCandidateName: selectedCand ? `${selectedCand.leaderName}${selectedCand.viceName ? ` & ${selectedCand.viceName}` : ''}` : undefined,
        ballotNumber: selectedCand?.ballotNumber,
        isCompleted: Boolean(selectedCandId),
        color: colors[idx % colors.length],
      });
    });

    steps.push({
      id: 'finish-tile',
      type: 'finish',
      title: 'KOTAK SUARA',
      subtitle: 'Submit & Receipt',
      isCompleted: Boolean(receiptData),
      color: '#06d6a0',
    });

    return steps;
  }, [chairs, selections, receiptData]);

  // Handle Tile Click / Hop Request
  const handleTileClick = (targetIndex: number) => {
    if (isPawnMoving || receiptData) return;

    if (targetIndex === currentStepIndex) {
      // Re-open current modal if on chair or finish
      openModalForIndex(targetIndex);
      return;
    }

    // Only allow navigating forward if previous tiles are completed
    if (targetIndex > 0 && targetIndex <= chairs.length) {
      // Check if previous chairs are chosen
      const previousChairIndex = targetIndex - 1;
      if (previousChairIndex > 0) {
        const prevChair = chairs[previousChairIndex - 1];
        if (!selections[prevChair.id]) {
          alert(`Harap selesaikan pemilihan untuk ${prevChair.name} terlebih dahulu.`);
          return;
        }
      }
    }

    // Initiate Pawn Hop
    setIsPawnMoving(true);
    setCurrentStepIndex(targetIndex);
  };

  // On Pawn Landed on Target Tile
  const handlePawnAnimationComplete = () => {
    setIsPawnMoving(false);
    openModalForIndex(currentStepIndex);
  };

  // Open appropriate modal for a step index
  const openModalForIndex = (index: number) => {
    if (index === 0) {
      // Start tile
      setIsTutorialOpen(true);
    } else if (index > 0 && index <= chairs.length) {
      // Chair tile
      const chair = chairs[index - 1];
      setActiveModalChair(chair);
      setIsCandidateModalOpen(true);
    } else if (index === chairs.length + 1) {
      // Finish / Ballot Box tile
      setIsSubmitReviewOpen(true);
    }
  };

  // Handle Tutorial "Mulai Memilih" button
  const handleStartVotingFromTutorial = () => {
    setIsTutorialOpen(false);
    if (chairs.length > 0) {
      // Hop pawn to first chair
      setIsPawnMoving(true);
      setCurrentStepIndex(1);
    }
  };

  // Handle Candidate Selection confirmation
  const handleConfirmCandidateModal = () => {
    setIsCandidateModalOpen(false);

    // If there is another chair, hop to next
    if (currentStepIndex < chairs.length) {
      setIsPawnMoving(true);
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      // Last chair finished -> Hop to Kotak Suara / Finish
      setIsPawnMoving(true);
      setCurrentStepIndex(chairs.length + 1);
    }
  };

  // Final Submit Vote API Call
  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    try {
      const voteItems = Object.entries(selections).map(([chairIdStr, candidateGroupId]) => ({
        chairId: Number(chairIdStr),
        candidateGroupId,
      }));

      const res = await api.submitVote({
        turnstileToken: 'pemira-verified-human-token',
        votes: voteItems,
      });

      // Confetti effect
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
      });

      // Save receipt data
      const nowStr = new Date().toLocaleString('id-ID');
      setReceiptData({
        receiptToken: res.receiptToken,
        timestamp: nowStr,
      });

      localStorage.setItem('pemira_last_receipt', res.receiptToken);
      localStorage.setItem('pemira_receipt_timestamp', nowStr);
      setIsSubmitReviewOpen(false);
    } catch (err: any) {
      alert(err.message || 'Gagal mengirimkan suara ke kotak suara digital.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ----------------------------------------------------
  // RENDER: Loading State
  // ----------------------------------------------------
  if (authLoading || (token && loading)) {
    return (
      <div className="min-h-[75vh] flex flex-col items-center justify-center p-6 text-white bg-[#0B132B]">
        <div className="w-14 h-14 border-4 border-slate-700 border-t-amber-400 rounded-full animate-spin mb-4" />
        <h3 className="text-base font-black uppercase tracking-wider text-amber-300">
          Mempersiapkan Bilik Suara Monopoli...
        </h3>
        <p className="text-xs text-slate-400 mt-1">Mengambil data DPT & daftar kandidat terverifikasi</p>
      </div>
    );
  }

  // ----------------------------------------------------
  // RENDER: Unauthenticated State
  // ----------------------------------------------------
  if (!voter) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4 bg-[#0B132B]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-[#1C2541] rounded-3xl p-8 border-4 border-[#3A506B] shadow-[0_20px_50px_rgba(0,0,0,0.6)] text-center text-white"
        >
          <div className="w-16 h-16 rounded-2xl bg-amber-400 text-[#0B132B] mx-auto flex items-center justify-center mb-5 shadow-lg border-2 border-white">
            <Vote className="w-9 h-9 stroke-[2.5]" />
          </div>

          <span className="text-[10px] font-black uppercase tracking-widest bg-amber-400/20 text-amber-300 px-3 py-1 rounded-full border border-amber-400/40">
            OTORISASI PEMILIH
          </span>

          <h2 className="text-2xl font-black mt-3 uppercase tracking-wide">
            Masuk ke Bilik Suara
          </h2>
          <p className="text-xs text-slate-300 mt-2 leading-relaxed">
            Anda harus masuk menggunakan akun mahasiswa aktif untuk memverifikasi hak suara Anda pada DPT PEMIRA 2026.
          </p>

          <div className="mt-6 space-y-3">
            <a
              href={api.getGoogleLoginUrl()}
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold text-sm tracking-wide flex items-center justify-center gap-2 shadow-lg transition-all"
            >
              <User className="w-4 h-4" />
              <span>Login dengan Email Kampus</span>
            </a>

            {onOpenDevModal && (
              <button
                type="button"
                onClick={onOpenDevModal}
                className="w-full py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs tracking-wider border border-amber-400/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Simulasi Akun Mahasiswa (Dev Mock)</span>
              </button>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  // ----------------------------------------------------
  // RENDER: Already Voted / Receipt Displayed State
  // ----------------------------------------------------
  if (receiptData) {
    return (
      <div className="min-h-[85vh] py-10 px-4 bg-[#0B132B]">
        <div className="max-w-2xl mx-auto mb-6 text-center">
          <span className="text-[10px] font-black uppercase tracking-widest bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full border border-emerald-500/40">
            HAK SUARA TELAH DITUNAIKAN
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-wide mt-2">
            Terima Kasih Telah Berpartisipasi!
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Simpan atau cetak kode tanda terima digital ini sebagai bukti sah keikutsertaan Anda.
          </p>
        </div>

        <VoteReceiptCard
          receiptToken={receiptData.receiptToken}
          voterName={voter.fullName}
          nim={voter.nim}
          major={voter.major}
          timestamp={receiptData.timestamp}
        />
      </div>
    );
  }

  // All chairs chosen check
  const totalChairs = chairs.length;
  const chosenCount = Object.keys(selections).length;
  const allChairsChosen = totalChairs > 0 && chosenCount === totalChairs;

  return (
    <div className="min-h-[88vh] bg-[#0B132B] text-white py-6 sm:py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* ================= TOP HEADER BAR & CONTROLS ================= */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#1C2541] p-4 sm:p-5 rounded-2xl border-3 border-[#3A506B] shadow-lg">
          
          {/* Voter Identity & Status */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 text-[#0B132B] flex items-center justify-center font-black text-lg shadow-md border-2 border-white/20">
              {voter.fullName.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm sm:text-base font-black text-white">
                  {voter.fullName}
                </h2>
                <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-400 font-bold px-2 py-0.5 rounded border border-emerald-500/30">
                  {voter.nim}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-semibold">
                Jurusan: <strong className="text-slate-200">{voter.major}</strong> • Hak Suara: {totalChairs} Kursi
              </p>
            </div>
          </div>

          {/* Right Controls: Fast Mode Toggle & Summary Badge */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            {/* Progress Badge */}
            <div className="bg-[#0B132B] px-3.5 py-2 rounded-xl border border-white/10 flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400">Pilihan:</span>
              <span className={`text-xs font-mono font-black ${allChairsChosen ? 'text-emerald-400' : 'text-amber-400'}`}>
                {chosenCount} / {totalChairs} Kursi
              </span>
            </div>

            {/* Accessibility "Fast Mode" Toggle */}
            <button
              type="button"
              onClick={toggleFastMode}
              title="Aktifkan mode tampilan formulir cepat tanpa animasi untuk koneksi lambat"
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all cursor-pointer shadow-sm ${
                isFastMode
                  ? 'bg-amber-400 text-[#0B132B] border-amber-300 font-black'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-white/20'
              }`}
            >
              <Zap className={`w-3.5 h-3.5 ${isFastMode ? 'fill-current text-[#0B132B]' : 'text-amber-400'}`} />
              <span>{isFastMode ? 'Mode Cepat: ON' : 'Mode Cepat'}</span>
            </button>
          </div>
        </div>

        {/* Error Notification if any */}
        {error && (
          <div className="p-4 rounded-2xl bg-red-950/80 border-2 border-red-500 text-red-200 text-xs flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* ================= MAIN INTERFACE: MONOPOLY BOARD VS FAST MODE ================= */}
        {!isFastMode ? (
          /* GAMIFIED ISOMETRIC MONOPOLY BOARD VIEW */
          <div className="space-y-6">
            <MonopolyBoard
              steps={boardSteps}
              currentStepIndex={currentStepIndex}
              isPawnMoving={isPawnMoving}
              onTileClick={handleTileClick}
              onPawnAnimationComplete={handlePawnAnimationComplete}
              onOpenTutorial={() => setIsTutorialOpen(true)}
            />

            {/* Bottom Floating Step Bar */}
            <div className="bg-[#1C2541] p-4 rounded-2xl border-3 border-[#3A506B] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-300">
                  Tahapan Saat Ini:
                </span>
                <span className="text-xs font-black uppercase text-amber-300 bg-[#0B132B] px-3 py-1 rounded-lg border border-white/10">
                  {boardSteps[currentStepIndex]?.title}
                </span>
              </div>

              <div className="flex items-center gap-3">
                {currentStepIndex > 0 && currentStepIndex <= chairs.length && (
                  <button
                    onClick={() => openModalForIndex(currentStepIndex)}
                    className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0B132B] font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer"
                  >
                    <Vote className="w-4 h-4" />
                    <span>Buka Bilik Paslon ({chairs[currentStepIndex - 1]?.name})</span>
                  </button>
                )}

                {allChairsChosen && (
                  <button
                    onClick={() => {
                      setCurrentStepIndex(chairs.length + 1);
                      setIsSubmitReviewOpen(true);
                    }}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg transition-all active:scale-95 cursor-pointer"
                  >
                    <span>Lanjut ke Kotak Suara</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* ACCESSIBILITY FAST MODE FORM VIEW (Standard Streamlined Form) */
          <div className="bg-[#1C2541] rounded-3xl p-6 sm:p-8 border-4 border-[#3A506B] space-y-6">
            <div className="border-b-2 border-white/10 pb-4">
              <span className="text-[10px] font-black uppercase tracking-widest bg-amber-400/20 text-amber-300 px-3 py-1 rounded-full border border-amber-400/30">
                MODE CEPAT & FORMULIR STANDAR
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white mt-2">
                Pemilihan Suara Cepat (Semua Kategori)
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Tentukan pasangan calon pilihan Anda pada seluruh kategori kursi di bawah ini.
              </p>
            </div>

            {/* List of Chairs & Candidates */}
            <div className="space-y-6">
              {chairs.map((chair, cIdx) => (
                <div key={chair.id} className="bg-[#0B132B] p-5 rounded-2xl border-2 border-[#3A506B] space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div>
                      <span className="text-[10px] font-bold text-amber-400 uppercase">Kategori {cIdx + 1}</span>
                      <h3 className="text-base font-black text-white">{chair.name}</h3>
                    </div>
                    <span className="text-xs text-slate-400 font-semibold">{chair.scope}</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {chair.candidates.map((cand) => {
                      const isSelected = selections[chair.id] === cand.id;
                      return (
                        <div
                          key={cand.id}
                          onClick={() => setSelections((prev) => ({ ...prev, [chair.id]: cand.id }))}
                          className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                            isSelected
                              ? 'bg-[#1C2541] border-emerald-400 shadow-md ring-1 ring-emerald-400'
                              : 'bg-[#14213d] border-slate-700 hover:border-slate-500'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-lg bg-amber-400 text-[#0B132B] font-black text-sm flex items-center justify-center shrink-0">
                              #{cand.ballotNumber}
                            </span>
                            <div>
                              <div className="text-sm font-black text-white">{cand.leaderName}</div>
                              {cand.viceName && (
                                <div className="text-xs text-slate-300 font-semibold">{cand.viceName}</div>
                              )}
                            </div>
                          </div>

                          <div
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              isSelected ? 'border-emerald-400 bg-emerald-500 text-white' : 'border-slate-600'
                            }`}
                          >
                            {isSelected && <span className="text-xs">✓</span>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Fast Mode Submit Confirmation */}
            <div className="pt-4 border-t-2 border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-slate-300">
                {allChairsChosen
                  ? '✓ Semua pilihan telah lengkap. Siap dimasukkan ke kotak suara digital.'
                  : '*Lengkapi seluruh kategori kursi sebelum mengirim suara.'}
              </span>

              <button
                disabled={!allChairsChosen || isSubmitting}
                onClick={() => setIsSubmitReviewOpen(true)}
                className={`w-full sm:w-auto px-8 py-3.5 rounded-xl font-black text-sm uppercase tracking-wide flex items-center justify-center gap-2 transition-all ${
                  allChairsChosen
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white shadow-lg cursor-pointer'
                    : 'bg-slate-700 text-slate-400 border border-slate-600 cursor-not-allowed'
                }`}
              >
                <span>Tinjau & Masukkan ke Kotak Suara</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

      </div>

      {/* ================= MODAL 1: ONBOARDING & TUTORIAL MODAL ================= */}
      <AnimatePresence>
        {isTutorialOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#0B132B]/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-[#1C2541] rounded-3xl border-4 border-[#3A506B] shadow-2xl p-6 sm:p-8 text-white z-10 space-y-5"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-400 text-[#0B132B] flex items-center justify-center font-black shadow-md">
                  <Vote className="w-7 h-7 stroke-[2.5]" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 block">
                    PANDUAN PEMILIHAN RESMI
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-white">
                    Tata Cara Pemilihan Suara (PEMIRA 2026)
                  </h3>
                </div>
              </div>

              <div className="space-y-3 text-xs text-slate-300 bg-[#0B132B] p-4 rounded-2xl border border-white/10">
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-amber-400 text-[#0B132B] font-bold text-xs flex items-center justify-center shrink-0">
                    1
                  </span>
                  <p>
                    <strong className="text-white">Asas LUBER JURDIL:</strong> Gunakan hak suara Anda secara bebas, langsung, dan rahasia tanpa paksaan dari pihak mana pun.
                  </p>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-400 text-[#0B132B] font-bold text-xs flex items-center justify-center shrink-0">
                    2
                  </span>
                  <p>
                    <strong className="text-white">Satu Suara per Kursi:</strong> Pion Anda akan melangkah dari kursi BEM, MPM, hingga HMJ. Tentukan 1 pasangan calon pilihan di setiap blok.
                  </p>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-cyan-400 text-[#0B132B] font-bold text-xs flex items-center justify-center shrink-0">
                    3
                  </span>
                  <p>
                    <strong className="text-white">Zero-Linkability Terjamin:</strong> Pilihan Anda terputus total dari identitas Anda di database. Anda akan menerima tanda terima digital HMAC setelah memilih.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleStartVotingFromTutorial}
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-[#0B132B] font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95 cursor-pointer"
                >
                  <span>Mulai Memilih Sekarang</span>
                  <ArrowRight className="w-4 h-4 stroke-[3]" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ================= MODAL 2: CANDIDATE SELECTION MODAL ================= */}
      <CandidateSelectModal
        isOpen={isCandidateModalOpen}
        chair={activeModalChair}
        selectedCandidateId={activeModalChair ? selections[activeModalChair.id] : undefined}
        onSelectCandidate={(candId) => {
          if (activeModalChair) {
            setSelections((prev) => ({
              ...prev,
              [activeModalChair.id]: candId,
            }));
          }
        }}
        onConfirm={handleConfirmCandidateModal}
        stepNumber={currentStepIndex}
        totalSteps={chairs.length}
      />

      {/* ================= MODAL 3: KOTAK SUARA FINAL REVIEW & ATOMIC SUBMIT ================= */}
      <AnimatePresence>
        {isSubmitReviewOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#0B132B]/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-xl bg-[#1C2541] rounded-3xl border-4 border-[#3A506B] shadow-2xl p-6 sm:p-8 text-white z-10 space-y-5"
            >
              <div className="flex items-center gap-3 border-b-2 border-white/10 pb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 text-white flex items-center justify-center shadow-lg">
                  <Vote className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-cyan-300 block">
                    KOTAK SUARA DIGITAL
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-white">
                    Konfirmasi Akhir Pilihan Suara Anda
                  </h3>
                </div>
              </div>

              {/* Review Choices Summary */}
              <div className="space-y-2.5 max-h-[40vh] overflow-y-auto pr-1">
                {chairs.map((chair) => {
                  const candId = selections[chair.id];
                  const cand = chair.candidates.find((c) => c.id === candId);

                  return (
                    <div
                      key={chair.id}
                      className="p-3.5 rounded-xl bg-[#0B132B] border border-white/10 flex items-center justify-between text-xs"
                    >
                      <div>
                        <div className="text-[11px] text-slate-400 font-bold">{chair.name}</div>
                        <div className="text-sm font-black text-white mt-0.5">
                          {cand ? cand.leaderName : 'Belum Memilih'}
                          {cand?.viceName && ` & ${cand.viceName}`}
                        </div>
                      </div>

                      {cand ? (
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 font-mono font-bold text-xs border border-emerald-500/30">
                          #{cand.ballotNumber}
                        </span>
                      ) : (
                        <span className="text-red-400 text-xs font-bold">Belum Dipilih</span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Security Alert Reminder */}
              <div className="p-3.5 rounded-xl bg-amber-400/10 border border-amber-400/30 text-xs text-amber-200 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  Pilihan Anda bersifat <strong>final dan rahasia</strong>. Setelah dimasukkan ke kotak suara, suara tidak dapat diubah kembali dan Anda akan menerima tanda terima resmi.
                </span>
              </div>

              {/* Actions */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => setIsSubmitReviewOpen(false)}
                  className="flex-1 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs uppercase tracking-wider transition-all border border-white/10 cursor-pointer"
                >
                  Ubah Pilihan
                </button>

                <button
                  type="button"
                  disabled={isSubmitting || !allChairsChosen}
                  onClick={handleFinalSubmit}
                  className="flex-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Memasukkan ke Kotak Suara...</span>
                    </>
                  ) : (
                    <>
                      <Vote className="w-4 h-4" />
                      <span>Masukkan ke Kotak Suara</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
