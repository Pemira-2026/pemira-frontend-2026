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
import { TurnstileWidget } from '../components/voting/TurnstileWidget';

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
  const [turnstileToken, setTurnstileToken] = useState<string>('');
  const [turnstileError, setTurnstileError] = useState<string | null>(null);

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

    const colors = ['#efefef', '#00828a', '#9f5550', '#57607e', '#9ca5c7'];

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
      color: '#00828a',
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
        turnstileToken: turnstileToken || 'pemira-verified-human-token',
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
      <div className="min-h-[75vh] flex flex-col items-center justify-center p-6 text-[#212e5d]">
        <div className="w-14 h-14 border-4 border-[#c8d1d9] border-t-[#dca92b] rounded-full animate-spin mb-4" />
        <h3 className="text-base font-black uppercase tracking-wider text-[#212e5d]">
          Mempersiapkan Bilik Suara Monopoli...
        </h3>
        <p className="text-xs text-[#57607e] mt-1">Mengambil data DPT & daftar kandidat terverifikasi</p>
      </div>
    );
  }

  // ----------------------------------------------------
  // RENDER: Unauthenticated State
  // ----------------------------------------------------
  if (!voter) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white rounded-3xl p-8 border-3 border-[#212e5d] shadow-[8px_8px_0px_0px_#212e5d] text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-[#dca92b] text-[#212e5d] mx-auto flex items-center justify-center mb-5 shadow-[3px_3px_0px_0px_#212e5d] border-2 border-[#212e5d]">
            <Vote className="w-9 h-9 stroke-[2.5]" />
          </div>

          <span className="text-[10px] font-black uppercase tracking-widest bg-[#dca92b] text-[#212e5d] px-3 py-1 rounded border-2 border-[#212e5d] shadow-[2px_2px_0px_0px_#212e5d]">
            OTORISASI PEMILIH
          </span>

          <h2 className="text-2xl font-black mt-4 uppercase tracking-wide text-[#212e5d]">
            Masuk ke Bilik Suara
          </h2>
          <p className="text-xs text-[#57607e] mt-2 leading-relaxed">
            Anda harus masuk menggunakan akun mahasiswa aktif untuk memverifikasi hak suara Anda pada DPT PEMIRA 2026.
          </p>

          <div className="mt-6 space-y-3">
            <a
              href={api.getGoogleLoginUrl()}
              className="w-full py-3.5 px-4 rounded-2xl bg-[#00828a] hover:bg-[#006e74] text-white font-bold text-sm tracking-wide flex items-center justify-center gap-2 border-2 border-[#212e5d] shadow-[3px_3px_0px_0px_#212e5d] transition-all active:translate-x-0.5 active:translate-y-0.5"
            >
              <User className="w-4 h-4" />
              <span>Login dengan Email Kampus</span>
            </a>

            {onOpenDevModal && (
              <button
                type="button"
                onClick={onOpenDevModal}
                className="w-full py-3 px-4 rounded-2xl bg-white hover:bg-[#efefef] text-[#212e5d] font-bold text-xs tracking-wider border-2 border-[#212e5d] shadow-[3px_3px_0px_0px_#212e5d] flex items-center justify-center gap-2 transition-all cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
              >
                <Sparkles className="w-4 h-4 text-[#dca92b]" />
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
      <div className="min-h-[85vh] py-10 px-4">
        <div className="max-w-2xl mx-auto mb-6 text-center">
          <span className="text-[10px] font-black uppercase tracking-widest bg-[#00828a] text-white px-3 py-1 rounded border-2 border-[#212e5d] shadow-[2px_2px_0px_0px_#212e5d]">
            HAK SUARA TELAH DITUNAIKAN
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-[#212e5d] uppercase tracking-wide mt-3">
            Terima Kasih Telah Berpartisipasi!
          </h1>
          <p className="text-xs text-[#57607e] mt-1">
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
    <div className="min-h-[88vh] py-6 sm:py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* ================= TOP HEADER BAR & CONTROLS ================= */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-4 sm:p-5 rounded-2xl border-3 border-[#212e5d] shadow-[4px_4px_0px_0px_#212e5d]">

          {/* Voter Identity & Status */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#212e5d] text-[#dca92b] flex items-center justify-center font-black text-lg shadow-[2px_2px_0px_0px_#dca92b] border-2 border-[#212e5d]">
              {voter.fullName.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm sm:text-base font-black text-[#212e5d]">
                  {voter.fullName}
                </h2>
                <span className="text-[10px] font-mono bg-[#dca92b] text-[#212e5d] font-bold px-2 py-0.5 rounded border border-[#212e5d]">
                  {voter.nim}
                </span>
              </div>
              <p className="text-xs text-[#57607e] font-semibold">
                Jurusan: <strong className="text-[#212e5d]">{voter.major}</strong> • Hak Suara: {totalChairs} Kursi
              </p>
            </div>
          </div>

          {/* Right Controls: Fast Mode Toggle & Summary Badge */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            {/* Progress Badge */}
            <div className="bg-[#efefef] px-3.5 py-2 rounded-xl border-2 border-[#c8d1d9] flex items-center gap-2">
              <span className="text-xs font-bold text-[#57607e]">Pilihan:</span>
              <span className={`text-xs font-mono font-black ${allChairsChosen ? 'text-[#00828a]' : 'text-[#dca92b]'}`}>
                {chosenCount} / {totalChairs} Kursi
              </span>
            </div>

            {/* Accessibility "Fast Mode" Toggle */}
            <button
              type="button"
              onClick={toggleFastMode}
              title="Aktifkan mode tampilan formulir cepat tanpa animasi untuk koneksi lambat"
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border-2 transition-all cursor-pointer active:translate-x-0.5 active:translate-y-0.5 ${
                isFastMode
                  ? 'bg-[#dca92b] text-[#212e5d] border-[#212e5d] font-black shadow-[2px_2px_0px_0px_#212e5d]'
                  : 'bg-white hover:bg-[#efefef] text-[#212e5d] border-[#212e5d] shadow-[2px_2px_0px_0px_#212e5d]'
              }`}
            >
              <Zap className={`w-3.5 h-3.5 ${isFastMode ? 'fill-current text-[#212e5d]' : 'text-[#dca92b]'}`} />
              <span>{isFastMode ? 'Mode Cepat: ON' : 'Mode Cepat'}</span>
            </button>
          </div>
        </div>

        {/* Error Notification if any */}
        {error && (
          <div className="p-4 rounded-2xl bg-white border-2 border-[#9f5550] shadow-[3px_3px_0px_0px_#9f5550] text-[#9f5550] text-xs flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-[#9f5550] shrink-0" />
            <span className="font-semibold">{error}</span>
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
            <div className="bg-white p-4 rounded-2xl border-3 border-[#212e5d] shadow-[4px_4px_0px_0px_#212e5d] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-[#57607e]">
                  Tahapan Saat Ini:
                </span>
                <span className="text-xs font-black uppercase text-[#212e5d] bg-[#dca92b] px-3 py-1 rounded border-2 border-[#212e5d] shadow-[1px_1px_0px_0px_#212e5d]">
                  {boardSteps[currentStepIndex]?.title}
                </span>
              </div>

              <div className="flex items-center gap-3">
                {currentStepIndex > 0 && currentStepIndex <= chairs.length && (
                  <button
                    onClick={() => openModalForIndex(currentStepIndex)}
                    className="px-5 py-2.5 rounded-xl bg-[#dca92b] hover:bg-[#c49520] text-[#212e5d] font-black text-xs uppercase tracking-wider flex items-center gap-2 border-2 border-[#212e5d] shadow-[3px_3px_0px_0px_#212e5d] transition-all active:translate-x-0.5 active:translate-y-0.5 cursor-pointer"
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
                    className="px-6 py-2.5 rounded-xl bg-[#00828a] hover:bg-[#006e74] text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 border-2 border-[#212e5d] shadow-[3px_3px_0px_0px_#212e5d] transition-all active:translate-x-0.5 active:translate-y-0.5 cursor-pointer"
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
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-3 border-[#212e5d] shadow-[6px_6px_0px_0px_#212e5d] space-y-6">
            <div className="border-b-2 border-[#c8d1d9] pb-4">
              <span className="text-[10px] font-black uppercase tracking-widest bg-[#dca92b] text-[#212e5d] px-3 py-1 rounded border-2 border-[#212e5d] shadow-[1px_1px_0px_0px_#212e5d]">
                MODE CEPAT & FORMULIR STANDAR
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-[#212e5d] mt-2">
                Pemilihan Suara Cepat (Semua Kategori)
              </h2>
              <p className="text-xs text-[#57607e] mt-1">
                Tentukan pasangan calon pilihan Anda pada seluruh kategori kursi di bawah ini.
              </p>
            </div>

            {/* List of Chairs & Candidates */}
            <div className="space-y-6">
              {chairs.map((chair, cIdx) => (
                <div key={chair.id} className="bg-[#efefef] p-5 rounded-2xl border-2 border-[#212e5d] shadow-[3px_3px_0px_0px_#212e5d] space-y-4">
                  <div className="flex items-center justify-between border-b-2 border-[#c8d1d9] pb-3">
                    <div>
                      <span className="text-[10px] font-bold text-[#dca92b] uppercase">Kategori {cIdx + 1}</span>
                      <h3 className="text-base font-black text-[#212e5d]">{chair.name}</h3>
                    </div>
                    <span className="text-xs text-[#57607e] font-semibold">{chair.scope}</span>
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
                              ? 'bg-white border-[#212e5d] shadow-[3px_3px_0px_0px_#212e5d] ring-2 ring-[#dca92b]'
                              : 'bg-white border-[#c8d1d9] hover:border-[#212e5d]'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-lg bg-[#dca92b] text-[#212e5d] font-black text-sm flex items-center justify-center shrink-0 border-2 border-[#212e5d]">
                              #{cand.ballotNumber}
                            </span>
                            <div>
                              <div className="text-sm font-black text-[#212e5d]">{cand.leaderName}</div>
                              {cand.viceName && (
                                <div className="text-xs text-[#57607e] font-semibold">{cand.viceName}</div>
                              )}
                            </div>
                          </div>

                          <div
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              isSelected ? 'border-[#212e5d] bg-[#00828a] text-white' : 'border-[#c8d1d9]'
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
            <div className="pt-4 border-t-2 border-[#c8d1d9] flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-[#57607e]">
                {allChairsChosen
                  ? '✓ Semua pilihan telah lengkap. Siap dimasukkan ke kotak suara digital.'
                  : '*Lengkapi seluruh kategori kursi sebelum mengirim suara.'}
              </span>

              <button
                disabled={!allChairsChosen || isSubmitting}
                onClick={() => setIsSubmitReviewOpen(true)}
                className={`w-full sm:w-auto px-8 py-3.5 rounded-xl font-black text-sm uppercase tracking-wide flex items-center justify-center gap-2 transition-all border-2 ${
                  allChairsChosen
                    ? 'bg-[#00828a] hover:bg-[#006e74] text-white border-[#212e5d] shadow-[3px_3px_0px_0px_#212e5d] cursor-pointer active:translate-x-0.5 active:translate-y-0.5'
                    : 'bg-[#c8d1d9] text-[#9ca5c7] border-[#c8d1d9] cursor-not-allowed'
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
              className="fixed inset-0 bg-[#212e5d]/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-3xl border-3 border-[#212e5d] shadow-[8px_8px_0px_0px_#212e5d] p-6 sm:p-8 z-10 space-y-5"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#dca92b] text-[#212e5d] flex items-center justify-center font-black shadow-[2px_2px_0px_0px_#212e5d] border-2 border-[#212e5d]">
                  <Vote className="w-7 h-7 stroke-[2.5]" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#dca92b] block">
                    PANDUAN PEMILIHAN RESMI
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-[#212e5d]">
                    Tata Cara Pemilihan Suara (PEMIRA 2026)
                  </h3>
                </div>
              </div>

              <div className="space-y-3 text-xs text-[#57607e] bg-[#efefef] p-4 rounded-2xl border-2 border-[#c8d1d9]">
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded bg-[#dca92b] text-[#212e5d] font-bold text-xs flex items-center justify-center shrink-0 border border-[#212e5d]">
                    1
                  </span>
                  <p>
                    <strong className="text-[#212e5d]">Asas LUBER JURDIL:</strong> Gunakan hak suara Anda secara bebas, langsung, dan rahasia tanpa paksaan dari pihak mana pun.
                  </p>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded bg-[#00828a] text-white font-bold text-xs flex items-center justify-center shrink-0 border border-[#212e5d]">
                    2
                  </span>
                  <p>
                    <strong className="text-[#212e5d]">Satu Suara per Kursi:</strong> Pion Anda akan melangkah dari kursi BEM, MPM, hingga HMJ. Tentukan 1 pasangan calon pilihan di setiap blok.
                  </p>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded bg-[#9f5550] text-white font-bold text-xs flex items-center justify-center shrink-0 border border-[#212e5d]">
                    3
                  </span>
                  <p>
                    <strong className="text-[#212e5d]">Zero-Linkability Terjamin:</strong> Pilihan Anda terputus total dari identitas Anda di database. Anda akan menerima tanda terima digital HMAC setelah memilih.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleStartVotingFromTutorial}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#212e5d] hover:bg-[#232f64] text-white font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 border-2 border-[#212e5d] shadow-[3px_3px_0px_0px_#dca92b] transition-all active:translate-x-0.5 active:translate-y-0.5 cursor-pointer"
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
              className="fixed inset-0 bg-[#57607e]/70 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-xl bg-white rounded-3xl border-4 border-[#212e5d] shadow-[8px_8px_0px_0px_#212e5d] p-6 sm:p-8 text-[#212e5d] z-10 space-y-5"
            >
              <div className="flex items-center gap-3 border-b-2 border-[#c8d1d9] pb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#00828a] border-2 border-[#212e5d] text-white flex items-center justify-center shadow-[2px_2px_0px_0px_#212e5d]">
                  <Vote className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#00828a] block">
                    KOTAK SUARA DIGITAL
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-[#212e5d]">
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
                      className="p-3.5 rounded-xl bg-[#efefef] border-2 border-[#c8d1d9] flex items-center justify-between text-xs"
                    >
                      <div>
                        <div className="text-[11px] text-[#57607e] font-bold">{chair.name}</div>
                        <div className="text-sm font-black text-[#212e5d] mt-0.5">
                          {cand ? cand.leaderName : 'Belum Memilih'}
                          {cand?.viceName && ` & ${cand.viceName}`}
                        </div>
                      </div>

                      {cand ? (
                        <span className="px-2.5 py-1 rounded-lg bg-[#00828a]/10 text-[#00828a] font-mono font-bold text-xs border border-[#00828a]/40">
                          #{cand.ballotNumber}
                        </span>
                      ) : (
                        <span className="text-[#9f5550] text-xs font-bold">Belum Dipilih</span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Security Alert Reminder */}
              <div className="p-3.5 rounded-xl bg-[#dca92b]/10 border-2 border-[#dca92b] text-xs text-[#212e5d] flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-[#dca92b] shrink-0 mt-0.5" />
                <span>
                  Pilihan Anda bersifat <strong>final dan rahasia</strong>. Setelah dimasukkan ke kotak suara, suara tidak dapat diubah kembali dan Anda akan menerima tanda terima resmi.
                </span>
              </div>

              {/* Turnstile Bot Protection Widget */}
              <div>
                <TurnstileWidget
                  onVerify={(tok) => {
                    setTurnstileToken(tok);
                    setTurnstileError(null);
                  }}
                  onExpire={() => setTurnstileToken('')}
                  onError={(err) => setTurnstileError(err)}
                />
                {turnstileError && (
                  <p className="mt-1 text-xs text-[#9f5550] font-bold">{turnstileError}</p>
                )}
              </div>

              {/* Actions */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => setIsSubmitReviewOpen(false)}
                  className="flex-1 py-3 px-4 rounded-xl bg-[#efefef] hover:bg-[#c8d1d9] text-[#57607e] font-bold text-xs uppercase tracking-wider transition-all border-2 border-[#c8d1d9] cursor-pointer"
                >
                  Ubah Pilihan
                </button>

                <button
                  type="button"
                  disabled={isSubmitting || !allChairsChosen || !turnstileToken}
                  onClick={handleFinalSubmit}
                  className="flex-2 py-3.5 px-6 rounded-xl bg-[#00828a] hover:bg-[#006e74] text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 border-2 border-[#212e5d] shadow-[3px_3px_0px_0px_#212e5d] transition-all active:scale-95 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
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
