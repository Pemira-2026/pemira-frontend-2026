import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Vote, Zap, AlertCircle, User, ArrowRight, ChevronLeft, ChevronRight, Clock, Lock, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import type { Chair } from '../types';
import { MonopolyBoard } from '../components/voting/MonopolyBoard';
import type { BoardStep } from '../components/voting/MonopolyBoard';
import { CandidateSelectModal } from '../components/voting/CandidateSelectModal';
import { VoteReceiptCard } from '../components/voting/VoteReceiptCard';
import { TurnstileWidget } from '../components/voting/TurnstileWidget';
import { Badge, Button, Modal, Panel } from '../components/ui';
import {
  ELECTION_OPEN_UTC,
  ELECTION_CLOSE_UTC,
  getElectionPhase,
  formatDuration,
  formatSchedule,
} from '../utils/electionSchedule';

const CONTAINER = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8';

export const VotingPage: React.FC = () => {
  const { voter, token, isLoading: authLoading } = useAuth();

  // Core Data States
  const [chairs, setChairs] = useState<Chair[]>([]);
  const [displayChairs, setDisplayChairs] = useState<Chair[]>([]);
  const [displaySlideIndex, setDisplaySlideIndex] = useState<Record<number, number>>({});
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

  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const electionPhase = getElectionPhase(now);
  const isVotingOpen = electionPhase === 'open';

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
          timestamp:
            localStorage.getItem('pemira_receipt_timestamp') || new Date().toLocaleString('id-ID'),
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
        // Kursi tampil-saja (BEM, MPM Independent) tidak dipilih, hanya visi & misi.
        setChairs(data.filter((chair) => chair.isVotable !== false));
        setDisplayChairs(data.filter((chair) => chair.isVotable === false));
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
    if (!loading && voter && !voter.hasVoted && chairs.length > 0 && !hasShownTutorial && !receiptData && isVotingOpen) {
      const timer = setTimeout(() => {
        setIsTutorialOpen(true);
        setHasShownTutorial(true);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [loading, voter, chairs, hasShownTutorial, receiptData, isVotingOpen]);

  // Prepare Board Steps (Start -> Chairs -> Finish)
  const boardSteps: BoardStep[] = React.useMemo(() => {
    const steps: BoardStep[] = [
      {
        id: 'start-tile',
        type: 'start',
        title: 'START / GO',
        subtitle: 'Daftar Pemilih Tetap',
        isCompleted: true,
        color: 'var(--color-gold)',
      },
    ];

    const colors = [
      'var(--color-paper)',
      'var(--color-teal)',
      'var(--color-clay)',
      'var(--color-muted)',
      'var(--color-line-soft)',
    ];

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
        selectedCandidateName: selectedCand
          ? `${selectedCand.leaderName}${selectedCand.viceName ? ` & ${selectedCand.viceName}` : ''}`
          : undefined,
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
      color: 'var(--color-teal)',
    });

    return steps;
  }, [chairs, selections, receiptData]);

  // Handle Tile Click / Hop Request
  const handleTileClick = (targetIndex: number) => {
    if (!isVotingOpen || isPawnMoving || receiptData) return;

    if (targetIndex === currentStepIndex) {
      // Re-open current modal if on chair or finish
      openModalForIndex(targetIndex);
      return;
    }

    // Only allow navigating forward if previous tiles are completed
    if (targetIndex > 0 && targetIndex <= chairs.length) {
      const previousChairIndex = targetIndex - 1;
      if (previousChairIndex > 0) {
        const prevChair = chairs[previousChairIndex - 1];
        if (!selections[prevChair.id]) {
          setError(`Harap selesaikan pemilihan untuk ${prevChair.name} terlebih dahulu.`);
          return;
        }
      }
    }

    // Initiate Pawn Hop
    setError(null);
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
      setIsTutorialOpen(true);
    } else if (index > 0 && index <= chairs.length) {
      const chair = chairs[index - 1];
      setActiveModalChair(chair);
      setIsCandidateModalOpen(true);
    } else if (index === chairs.length + 1) {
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
    if (!isVotingOpen) {
      setError('Pemungutan suara belum dibuka atau telah ditutup.');
      return;
    }
    setIsSubmitting(true);
    setError(null);
    try {
      const voteItems = Object.entries(selections).map(([chairIdStr, candidateGroupId]) => ({
        chairId: Number(chairIdStr),
        candidateGroupId,
      }));

      const res = await api.submitVote({
        turnstileToken: turnstileToken || 'pemira-verified-human-token',
        votes: voteItems,
      });

      confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 } });

      const nowStr = new Date().toLocaleString('id-ID');
      setReceiptData({ receiptToken: res.receiptToken, timestamp: nowStr });

      localStorage.setItem('pemira_last_receipt', res.receiptToken);
      localStorage.setItem('pemira_receipt_timestamp', nowStr);
      setIsSubmitReviewOpen(false);
    } catch (err: any) {
      setError(err.message || 'Gagal mengirimkan suara ke kotak suara digital.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ----------------------------------------------------
  // RENDER: Loading State
  // ----------------------------------------------------
  if (authLoading || (token && loading)) {
    return (
      <div
        className="min-h-[75vh] flex flex-col items-center justify-center p-6 text-ink"
        role="status"
      >
        <div className="w-14 h-14 border-4 border-line border-t-gold rounded-full animate-spin mb-4" />
        <h3 className="text-base font-black uppercase tracking-wider text-ink">
          Mempersiapkan Bilik Suara Monopoli...
        </h3>
        <p className="text-xs text-muted mt-1">
          Mengambil data DPT &amp; daftar kandidat terverifikasi
        </p>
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
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full"
        >
          <Panel size="lg" className="p-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gold text-ink mx-auto flex items-center justify-center mb-5 shadow-board-sm border-2 border-ink">
              <Vote className="w-9 h-9 stroke-[2.5]" />
            </div>

            <Badge tone="gold" size="md" className="shadow-board-xs">
              OTORISASI PEMILIH
            </Badge>

            <h2 className="text-2xl font-black mt-4 uppercase tracking-wide text-ink">
              Masuk ke Bilik Suara
            </h2>
            <p className="text-xs text-muted mt-2 leading-relaxed">
              Anda harus masuk menggunakan akun mahasiswa aktif untuk memverifikasi hak suara Anda
              pada DPT PEMIRA 2026.
            </p>

            <div className="mt-6 space-y-3">
              <Button href={api.getGoogleLoginUrl()} variant="teal" size="lg" fullWidth>
                <User className="w-4 h-4" />
                <span>Login dengan Email Kampus</span>
              </Button>
            </div>
          </Panel>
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
          <Badge tone="teal" size="md" className="shadow-board-xs">
            HAK SUARA TELAH DITUNAIKAN
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-black text-ink uppercase tracking-wide mt-3">
            Terima Kasih Telah Beripartisipasi!
          </h1>
          <p className="text-xs text-muted mt-1">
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
    <div className={`${CONTAINER} min-h-[88vh] py-6 sm:py-8`}>
      <div className="space-y-6">
        {/* ================= HEADER & KONTROL ================= */}
        <Panel className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          {/* Identitas pemilih */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-ink text-gold flex items-center justify-center font-black text-lg shadow-board-xs-gold border-2 border-ink shrink-0">
              {voter.fullName.charAt(0)}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-sm sm:text-base font-black text-ink">{voter.fullName}</h2>
                <span className="text-[10px] font-mono bg-gold text-ink font-bold px-2 py-0.5 rounded border border-ink">
                  {voter.nim}
                </span>
                <Badge tone="teal" size="sm" className="inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  TERDAFTAR DI DPT
                </Badge>
              </div>
              <p className="text-xs text-muted font-semibold">
                Jurusan: <strong className="text-ink">{voter.major}</strong> • Hak Suara:{' '}
                {totalChairs} Kursi
              </p>
            </div>
          </div>

          {/* Kontrol kanan */}
          {isVotingOpen ? (
            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
              <div className="bg-paper px-3.5 py-2 rounded-xl border-2 border-line flex items-center gap-2">
                <span className="text-xs font-bold text-muted">Pilihan:</span>
                <span
                  className={`text-xs font-mono font-black ${
                    allChairsChosen ? 'text-teal' : 'text-warn'
                  }`}
                >
                  {chosenCount} / {totalChairs} Kursi
                </span>
              </div>

              <button
                type="button"
                onClick={toggleFastMode}
                title="Aktifkan mode tampilan formulir cepat tanpa animasi untuk koneksi lambat"
                aria-pressed={isFastMode}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border-2 transition-all cursor-pointer active:translate-x-0.5 active:translate-y-0.5 ${
                  isFastMode
                    ? 'bg-gold text-ink border-ink font-black shadow-board-xs'
                    : 'bg-white hover:bg-paper text-ink border-ink shadow-board-xs'
                }`}
              >
                <Zap className={`w-3.5 h-3.5 ${isFastMode ? 'fill-current text-ink' : 'text-gold'}`} />
                <span>{isFastMode ? 'Mode Cepat: ON' : 'Mode Cepat'}</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 shrink-0">
              <Badge tone={electionPhase === 'upcoming' ? 'gold' : 'clay'} size="md">
                {electionPhase === 'upcoming' ? 'Belum Dibuka' : 'Pemilihan Ditutup'}
              </Badge>
            </div>
          )}
        </Panel>

        {/* Notifikasi error */}
        {error && (
          <div
            role="alert"
            className="p-4 rounded-2xl bg-white border-2 border-clay shadow-board-sm-clay text-clay text-xs flex items-center gap-3"
          >
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span className="font-semibold">{error}</span>
            <button
              type="button"
              onClick={() => setError(null)}
              className="ml-auto text-[11px] font-black uppercase underline shrink-0"
            >
              Tutup
            </button>
          </div>
        )}

        {/* ================= KURSI TANPA PEMILIHAN (VISI & MISI) ================= */}
        {displayChairs.length > 0 && (
          <Panel className="p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge tone="teal" size="md">
                TANPA PEMILIHAN
              </Badge>
              <h2 className="text-base sm:text-lg font-black text-ink uppercase tracking-wide">
                Visi &amp; Misi BEM dan MPM Independent
              </h2>
            </div>
            <p className="text-xs text-muted font-semibold">
              Kursi ini tidak dipilih pada surat suara. Kandidatnya tetap ditampilkan sebagai
              informasi.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
              {displayChairs.map((chair) => {
                const total = chair.candidates.length;
                const isCarousel = total > 1;
                const activeIdx = isCarousel
                  ? ((displaySlideIndex[chair.id] ?? 0) % total + total) % total
                  : 0;
                const visibleCandidates =
                  total > 0 ? (isCarousel ? [chair.candidates[activeIdx]] : chair.candidates) : [];

                const stepSlide = (delta: number) => {
                  setDisplaySlideIndex((prev) => ({
                    ...prev,
                    [chair.id]: (((prev[chair.id] ?? 0) + delta) % total + total) % total,
                  }));
                };

                return (
                  <div
                    key={chair.id}
                    className="bg-white rounded-2xl border-2 border-ink shadow-board-sm overflow-hidden flex flex-col"
                  >
                    <div className="bg-paper-2 border-b-2 border-ink px-4 py-3 flex items-center justify-between gap-2">
                      <h3 className="text-sm sm:text-base font-black text-ink tracking-tight">
                        {chair.name}
                      </h3>
                      {isCarousel && (
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => stepSlide(-1)}
                            aria-label={`Calon sebelumnya (${chair.name})`}
                            className="w-7 h-7 rounded-lg border-2 border-ink bg-white hover:bg-gold shadow-board-xs flex items-center justify-center text-ink transition-colors"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <span className="text-[11px] font-black font-mono text-ink px-1.5">
                            {activeIdx + 1} / {total}
                          </span>
                          <button
                            type="button"
                            onClick={() => stepSlide(1)}
                            aria-label={`Calon berikutnya (${chair.name})`}
                            className="w-7 h-7 rounded-lg border-2 border-ink bg-white hover:bg-gold shadow-board-xs flex items-center justify-center text-ink transition-colors"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                      {visibleCandidates.map((cand) => (
                        <motion.div
                          key={cand.id}
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.18 }}
                          className="space-y-3"
                        >
                          {cand.imageUrl && (
                            <div
                              className={`relative w-full rounded-xl overflow-hidden border-2 border-ink shadow-board-xs bg-paper-2 ${
                                cand.viceName ? 'aspect-[16/10]' : 'aspect-[4/3] lg:aspect-[16/10]'
                              }`}
                            >
                              <img
                                src={cand.imageUrl}
                                alt={cand.leaderName}
                                className={`w-full h-full object-cover ${
                                  cand.viceName ? 'object-top' : 'object-[50%_25%]'
                                }`}
                                loading="lazy"
                              />
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-ink/35 to-transparent"
                              />
                              <span className="absolute bottom-2.5 left-2.5 bg-gold text-ink text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-md border border-ink shadow-board-xs">
                                {cand.viceName ? 'PASLON' : 'CALON'} #{cand.ballotNumber}
                              </span>
                            </div>
                          )}

                          <div className="text-sm sm:text-base font-black text-ink leading-snug">
                            {cand.leaderName}
                            {cand.viceName && (
                              <>
                                {' '}
                                <span className="text-gold-deep">&amp;</span> {cand.viceName}
                              </>
                            )}
                          </div>

                          {cand.vision && (
                            <div className="bg-paper rounded-xl border border-line border-l-4 border-l-gold p-3 space-y-1">
                              <div className="text-[10px] font-black uppercase tracking-wider text-ink">
                                Visi
                              </div>
                              <p className="text-xs text-ink leading-relaxed break-words">
                                {cand.vision}
                              </p>
                            </div>
                          )}

                          {cand.mission && (
                            <div className="bg-paper rounded-xl border border-line border-l-4 border-l-teal p-3 space-y-1">
                              <div className="text-[10px] font-black uppercase tracking-wider text-teal">
                                Misi
                              </div>
                              <p className="text-xs text-ink/90 leading-relaxed whitespace-pre-line break-words">
                                {cand.mission}
                              </p>
                            </div>
                          )}
                        </motion.div>
                      ))}

                      {isCarousel && (
                        <div className="pt-3 border-t border-line flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold text-muted">
                            Geser untuk melihat calon lain
                          </span>
                          <div className="flex items-center gap-1.5">
                            {chair.candidates.map((cand, idx) => (
                              <button
                                key={cand.id}
                                type="button"
                                onClick={() =>
                                  setDisplaySlideIndex((prev) => ({ ...prev, [chair.id]: idx }))
                                }
                                aria-label={`Lihat ${cand.leaderName}`}
                                className={`h-2 rounded-full transition-all border border-ink ${
                                  idx === activeIdx ? 'w-6 bg-gold' : 'w-2 bg-paper hover:bg-gold/60'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </Panel>
        )}

        {/* ================= PAPAN MONOPOLI / MODE CEPAT ================= */}
        {!isVotingOpen ? (
          <Panel size="lg" className="p-6 sm:p-8 text-center space-y-5">
            {electionPhase === 'upcoming' ? (
              <>
                <div className="flex justify-center">
                  <Badge tone="gold" size="md" className="inline-flex items-center gap-1.5 shadow-board-xs">
                    <Lock className="w-3.5 h-3.5" />
                    BILIK SUARA BELUM DIBUKA
                  </Badge>
                </div>

                <div className="space-y-2 max-w-xl mx-auto">
                  <h2 className="text-xl sm:text-2xl font-black text-ink">
                    Anda Terdaftar di DPT — Menunggu Jam Buka
                  </h2>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    Data Anda terverifikasi untuk jurusan <strong className="text-ink">{voter.major}</strong>{' '}
                    ({voter.faculty}). Bilik pemilihan untuk kursi{' '}
                    <strong className="text-ink">
                      {chairs.length > 0 ? chairs.map((c) => c.name).join(', ') : `${totalChairs} kursi`}
                    </strong>{' '}
                    akan terbuka otomatis saat hitungan mundur mencapai 00:00:00.
                  </p>
                </div>

                {(() => {
                  const { hours, minutes, seconds } = formatDuration(ELECTION_OPEN_UTC - now);
                  const cells = [
                    { label: 'Jam', value: hours, accent: false },
                    { label: 'Menit', value: minutes, accent: false },
                    { label: 'Detik', value: seconds, accent: true },
                  ];
                  return (
                    <div className="flex items-center justify-center gap-2 sm:gap-3 pt-1">
                      {cells.map((cell, index) => (
                        <React.Fragment key={cell.label}>
                          {index > 0 && <span className="text-2xl font-black text-line">:</span>}
                          <div className="flex flex-col items-center bg-paper px-3.5 py-2.5 rounded-xl border-2 border-ink min-w-[68px] shadow-board-xs">
                            <span
                              className={`text-xl sm:text-2xl lg:text-3xl font-black font-mono ${
                                cell.accent ? 'text-clay' : 'text-ink'
                              }`}
                            >
                              {String(cell.value).padStart(2, '0')}
                            </span>
                            <span className="text-[10px] text-muted font-bold uppercase">
                              {cell.label}
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  );
                })()}

                <div className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-ink bg-paper px-4 py-2.5 rounded-xl border-2 border-line">
                  <Clock className="w-4 h-4 text-clay shrink-0" />
                  <span>
                    Dibuka {formatSchedule(ELECTION_OPEN_UTC)} s.d. {formatSchedule(ELECTION_CLOSE_UTC)}
                  </span>
                </div>
              </>
            ) : (
              <>
                <div className="flex justify-center">
                  <Badge tone="clay" size="md" className="inline-flex items-center gap-1.5 shadow-board-xs">
                    <Lock className="w-3.5 h-3.5" />
                    PEMILIHAN TELAH DITUTUP
                  </Badge>
                </div>

                <div className="space-y-2 max-w-xl mx-auto">
                  <h2 className="text-xl sm:text-2xl font-black text-ink">
                    Masa Pemungutan Suara Telah Berakhir
                  </h2>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    Ditutup {formatSchedule(ELECTION_CLOSE_UTC)}. Silakan tunggu pengumuman hasil resmi
                    dari panitia PEMIRA PNJ 2026.
                  </p>
                </div>
              </>
            )}
          </Panel>
        ) : !isFastMode ? (
          <div className="space-y-6">
            <MonopolyBoard
              steps={boardSteps}
              currentStepIndex={currentStepIndex}
              isPawnMoving={isPawnMoving}
              onTileClick={handleTileClick}
              onPawnAnimationComplete={handlePawnAnimationComplete}
              onOpenTutorial={() => setIsTutorialOpen(true)}
            />

            {/* Bilah tahap berjalan */}
            <Panel className="p-4 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 sm:gap-4">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
                <span className="text-xs font-bold text-muted shrink-0">Tahap Saat Ini:</span>
                <Badge
                  tone="gold"
                  size="md"
                  className="shadow-board-xs whitespace-normal text-left leading-snug break-words max-w-full"
                >
                  {boardSteps[currentStepIndex]?.title}
                </Badge>
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto min-w-0">
                {currentStepIndex > 0 && currentStepIndex <= chairs.length && (
                  <Button
                    variant="gold"
                    className="w-full sm:w-auto whitespace-normal text-left sm:text-center leading-snug max-w-full"
                    onClick={() => openModalForIndex(currentStepIndex)}
                  >
                    <Vote className="w-4 h-4 shrink-0" />
                    <span className="break-words">
                      Buka Bilik Paslon ({chairs[currentStepIndex - 1]?.name})
                    </span>
                  </Button>
                )}

                {allChairsChosen && (
                  <Button
                    variant="teal"
                    className="w-full sm:w-auto whitespace-normal"
                    onClick={() => {
                      setCurrentStepIndex(chairs.length + 1);
                      setIsSubmitReviewOpen(true);
                    }}
                  >
                    <span>Lanjut ke Kotak Suara</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </Button>
                )}
              </div>
            </Panel>
          </div>
        ) : (
          /* MODE CEPAT: formulir standar */
          <Panel size="lg" className="p-6 sm:p-8 space-y-6">
            <div className="border-b-2 border-line pb-4">
              <Badge tone="gold" size="md" className="shadow-board-xs">
                MODE CEPAT &amp; FORMULIR STANDAR
              </Badge>
              <h2 className="text-xl sm:text-2xl font-black text-ink mt-2">
                Pemilihan Suara Cepat (Semua Kategori)
              </h2>
              <p className="text-xs text-muted mt-1">
                Tentukan pasangan calon pilihan Anda pada seluruh kategori kursi di bawah ini.
              </p>
            </div>

            <div className="space-y-6">
              {chairs.map((chair, cIdx) => (
                <div
                  key={chair.id}
                  className="bg-paper p-5 rounded-2xl border-2 border-ink shadow-board-sm space-y-4"
                >
                  <div className="flex items-center justify-between gap-3 border-b-2 border-line pb-3">
                    <div>
                      <span className="text-[10px] font-bold text-warn uppercase">
                        Kategori {cIdx + 1}
                      </span>
                      <h3 className="text-base font-black text-ink">{chair.name}</h3>
                    </div>
                    <span className="text-xs text-muted font-semibold">{chair.scope}</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {chair.candidates.map((cand) => {
                      const isSelected = selections[chair.id] === cand.id;
                      return (
                        <button
                          type="button"
                          key={cand.id}
                          onClick={() => setSelections((prev) => ({ ...prev, [chair.id]: cand.id }))}
                          aria-pressed={isSelected}
                          className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between gap-3 text-left ${
                            isSelected
                              ? 'bg-white border-ink shadow-board-sm ring-2 ring-gold'
                              : 'bg-white border-line hover:border-ink'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-8 h-8 rounded-lg bg-gold text-ink font-black text-sm flex items-center justify-center shrink-0 border-2 border-ink">
                              {cand.ballotNumber === 0 ? 'K' : `#${cand.ballotNumber}`}
                            </span>
                            <div className="min-w-0">
                              <div className="text-sm font-black text-ink truncate">
                                {cand.leaderName}
                              </div>
                              {cand.viceName && (
                                <div className="text-xs text-muted font-semibold truncate">
                                  {cand.viceName}
                                </div>
                              )}
                            </div>
                          </div>

                          <span
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                              isSelected ? 'border-ink bg-teal text-white' : 'border-line'
                            }`}
                          >
                            {isSelected && <span className="text-xs">✓</span>}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t-2 border-line flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-muted">
                {allChairsChosen
                  ? '✓ Semua pilihan telah lengkap. Siap dimasukkan ke kotak suara digital.'
                  : '*Lengkapi seluruh kategori kursi sebelum mengirim suara.'}
              </span>

              <Button
                variant="teal"
                size="lg"
                disabled={!allChairsChosen || isSubmitting}
                onClick={() => setIsSubmitReviewOpen(true)}
                className="w-full sm:w-auto whitespace-normal text-center leading-snug"
              >
                <span>Tinjau & Masukkan ke Kotak Suara</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </Panel>
        )}
      </div>

      {/* ================= MODAL 1: PANDUAN PEMILIHAN ================= */}
      <Modal
        isOpen={isTutorialOpen}
        onClose={() => setIsTutorialOpen(false)}
        title="Tata Cara Pemilihan Suara (PEMIRA 2026)"
        subtitle="Panduan pemilih resmi"
        icon={
          <div className="w-12 h-12 rounded-2xl bg-gold text-ink flex items-center justify-center font-black shadow-board-xs border-2 border-ink shrink-0">
            <Vote className="w-7 h-7 stroke-[2.5]" />
          </div>
        }
        bodyClassName="p-6 space-y-5"
        footer={
          <Button variant="primary" size="lg" fullWidth onClick={handleStartVotingFromTutorial}>
            <span>Mulai Memilih Sekarang</span>
            <ArrowRight className="w-4 h-4 stroke-[3]" />
          </Button>
        }
      >
        <div className="space-y-3 text-xs text-muted bg-paper p-4 rounded-2xl border-2 border-line">
          {[
            {
              number: '1',
              badge: 'bg-gold text-ink',
              title: 'Asas LUBER JURDIL:',
              body: 'Gunakan hak suara Anda secara bebas, langsung, dan rahasia tanpa paksaan dari pihak mana pun.',
            },
            {
              number: '2',
              badge: 'bg-teal text-white',
              title: 'Satu Suara per Kursi:',
              body: 'Pion Anda akan melangkah dari kursi BEM, MPM, hingga HMJ. Tentukan 1 pasangan calon pilihan di setiap blok.',
            },
            {
              number: '3',
              badge: 'bg-clay text-white',
              title: 'Zero-Linkability Terjamin:',
              body: 'Pilihan Anda terputus total dari identitas Anda di database. Anda akan menerima tanda terima digital HMAC setelah memilih.',
            },
          ].map((item) => (
            <div key={item.number} className="flex items-start gap-2.5">
              <span
                className={`w-5 h-5 rounded ${item.badge} font-bold text-xs flex items-center justify-center shrink-0 border border-ink`}
              >
                {item.number}
              </span>
              <p>
                <strong className="text-ink">{item.title}</strong> {item.body}
              </p>
            </div>
          ))}
        </div>
      </Modal>

      {/* ================= MODAL 2: PILIH PASLON ================= */}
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
        onClose={() => setIsCandidateModalOpen(false)}
        stepNumber={currentStepIndex}
        totalSteps={chairs.length}
      />

      {/* ================= MODAL 3: KONFIRMASI KOTAK SUARA ================= */}
      <Modal
        isOpen={isSubmitReviewOpen}
        onClose={() => setIsSubmitReviewOpen(false)}
        size="lg"
        title="Konfirmasi Akhir Pilihan Suara Anda"
        subtitle="Kotak suara digital"
        icon={
          <div className="w-12 h-12 rounded-2xl bg-teal border-2 border-ink text-white flex items-center justify-center shadow-board-xs shrink-0">
            <Vote className="w-7 h-7" />
          </div>
        }
        bodyClassName="p-6 space-y-5"
        footer={
          <div className="flex flex-col-reverse sm:flex-row gap-3">
            <Button
              variant="subtle"
              onClick={() => setIsSubmitReviewOpen(false)}
              disabled={isSubmitting}
            >
              Ubah Pilihan
            </Button>
            <Button
              variant="teal"
              size="lg"
              onClick={handleFinalSubmit}
              disabled={isSubmitting || !allChairsChosen || !turnstileToken}
              className="flex-1"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Memasukkan ke Kotak Suara...</span>
                </>
              ) : (
                <>
                  <Vote className="w-4 h-4 shrink-0" />
                  <span>Masukkan ke Kotak Suara</span>
                </>
              )}
            </Button>
          </div>
        }
      >
        {/* Ringkasan pilihan */}
        <div className="space-y-2.5 max-h-[40vh] overflow-y-auto pr-1">
          {chairs.map((chair) => {
            const candId = selections[chair.id];
            const cand = chair.candidates.find((c) => c.id === candId);

            return (
              <div
                key={chair.id}
                className="p-3.5 rounded-xl bg-paper border-2 border-line flex items-center justify-between text-xs gap-3"
              >
                <div className="min-w-0">
                  <div className="text-[11px] text-muted font-bold">{chair.name}</div>
                  <div className="text-sm font-black text-ink mt-0.5 break-words">
                    {cand ? cand.leaderName : 'Belum Memilih'}
                    {cand?.viceName && ` & ${cand.viceName}`}
                  </div>
                </div>

                {cand ? (
                  <Badge tone="teal" className="font-mono shrink-0">
                    #{cand.ballotNumber}
                  </Badge>
                ) : (
                  <span className="text-clay text-xs font-bold shrink-0">Belum Dipilih</span>
                )}
              </div>
            );
          })}
        </div>

        {/* Peringatan keamanan */}
        <div className="p-3.5 rounded-xl bg-gold-soft border-2 border-gold text-xs text-ink flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-warn shrink-0 mt-0.5" />
          <span>
            Pilihan Anda bersifat <strong>final dan rahasia</strong>. Setelah dimasukkan ke kotak
            suara, suara tidak dapat diubah kembali dan Anda akan menerima tanda terima resmi.
          </span>
        </div>

        {/* Widget Turnstile */}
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
            <p className="mt-1 text-xs text-danger font-bold" role="alert">
              {turnstileError}
            </p>
          )}
        </div>
      </Modal>
    </div>
  );
};
