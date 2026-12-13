import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { VotingPage } from './pages/VotingPage';
import { ReceiptPage } from './pages/ReceiptPage';
import { VerifyReceiptPage } from './pages/VerifyReceiptPage';
import { AuthCallbackPage } from './pages/AuthCallbackPage';
import { NotRegisteredPage } from './pages/NotRegisteredPage';
import { DevLoginModal } from './components/DevLoginModal';
import { Button, Panel } from './components/ui';
import { ShieldCheck } from 'lucide-react';

function App() {
  const [isDevModalOpen, setIsDevModalOpen] = useState(false);
  const openDevModal = import.meta.env.DEV ? () => setIsDevModalOpen(true) : undefined;

  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-pattern text-ink selection:bg-gold selection:text-ink overflow-x-hidden">
          {/* Link lompat ke konten utama (aksesibilitas keyboard) */}
          <a
            href="#konten-utama"
            className="sr-only-focusable absolute top-3 left-3 z-50 px-4 py-2 bg-ink text-white font-black text-xs rounded-xl border-2 border-ink shadow-board-sm"
          >
            Lompat ke konten utama
          </a>

          <Navbar onOpenDevModal={openDevModal} />

          <main id="konten-utama" className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage onOpenDevModal={openDevModal} />} />
              <Route path="/vote" element={<VotingPage onOpenDevModal={openDevModal} />} />
              <Route path="/booth" element={<VotingPage onOpenDevModal={openDevModal} />} />
              <Route path="/receipt" element={<ReceiptPage />} />
              <Route path="/verify-receipt" element={<VerifyReceiptPage />} />
              <Route path="/auth/callback" element={<AuthCallbackPage />} />
              <Route path="/not-registered" element={<NotRegisteredPage />} />
              <Route
                path="*"
                element={
                  <div className="py-24 max-w-md mx-auto px-4">
                    <Panel className="p-8 text-center">
                      <div className="stamp-rubber mb-4 inline-block">404 NOT FOUND</div>
                      <h2 className="text-2xl font-black text-ink">Petak Tidak Ditemukan!</h2>
                      <p className="text-sm text-muted mt-2">
                        Pion Anda mendarat di luar area papan permainan. Silakan kembali ke petak awal.
                      </p>
                      <Button to="/" variant="primary" className="mt-6">
                        Kembali ke Beranda
                      </Button>
                    </Panel>
                  </div>
                }
              />
            </Routes>
          </main>

          {/* Footer papan permainan */}
          <footer className="mt-16 bg-white border-t-4 border-ink py-8 px-4 text-xs text-muted shadow-[0_-4px_10px_rgba(33,46,93,0.04)] print:hidden">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <div className="bg-teal text-white font-title text-sm px-3 py-1 rounded border-2 border-ink shadow-board-xs">
                  PEMIRA IKM PNJ
                </div>
                <div>
                  <div className="font-anton text-base tracking-wide text-ink">
                    EDISI KHUSUS DEMOKRASI KAMPUS 2026
                  </div>
                  <div className="text-[11px] text-muted font-semibold">
                    Komisi Pemilihan Umum Mahasiswa • Papan Pemilihan Terverifikasi
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 font-bold text-teal">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Zero-Linkability Guard</span>
                </div>
                <div className="h-4 w-px bg-line" aria-hidden="true" />
                <div className="rotate-[-2deg] border-2 border-dashed border-clay text-clay font-title px-3 py-0.5 rounded text-sm uppercase tracking-wider">
                  LUBER JURDIL
                </div>
              </div>
            </div>
          </footer>

          {/* Modal simulasi login (hanya pada build pengembangan) */}
          {import.meta.env.DEV && (
            <DevLoginModal isOpen={isDevModalOpen} onClose={() => setIsDevModalOpen(false)} />
          )}
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
