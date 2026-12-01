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
import { ShieldCheck } from 'lucide-react';

function App() {
  const [isDevModalOpen, setIsDevModalOpen] = useState(false);
  const openDevModal = import.meta.env.DEV ? () => setIsDevModalOpen(true) : undefined;

  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-[#efefef] text-[#212e5d] selection:bg-[#dca92b] selection:text-[#212e5d]">
          <Navbar onOpenDevModal={openDevModal} />

          <main className="flex-1">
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
                  <div className="py-24 text-center max-w-md mx-auto px-4">
                    <div className="board-card p-8 bg-white text-center">
                      <div className="stamp-rubber mb-4">404 NOT FOUND</div>
                      <h2 className="text-2xl font-black text-[#173059]">Petak Tidak Ditemukan!</h2>
                      <p className="text-sm text-slate-600 mt-2">
                        Pion Anda mendarat di luar area papan permainan. Silakan kembali ke petak awal.
                      </p>
                      <a 
                        href="/" 
                        className="mt-6 inline-block bg-[#173059] text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-[2px_2px_0px_0px_#000] hover:bg-slate-800"
                      >
                        Kembali ke Beranda
                      </a>
                    </div>
                  </div>
                }
              />
            </Routes>
          </main>

          {/* Board Game Box Footer */}
          <footer className="mt-16 bg-white border-t-4 border-[#212e5d] py-8 px-4 text-xs text-[#57607e] shadow-[0_-4px_10px_rgba(33,46,93,0.04)]">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <div className="bg-[#00828a] text-white font-bebas text-sm px-3 py-1 rounded border-2 border-[#212e5d] shadow-[2px_2px_0px_0px_#212e5d]">
                  PEMIRA IKM PNJ
                </div>
                <div>
                  <div className="font-anton text-base tracking-wide text-[#212e5d]">EDISI KHUSUS DEMOKRASI KAMPUS 2026</div>
                  <div className="text-[11px] text-[#57607e] font-semibold">Komisi Pemilihan Umum Mahasiswa • Papan Pemilihan Terverifikasi</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 font-bold text-[#00828a]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Zero-Linkability Guard</span>
                </div>
                <div className="h-4 w-px bg-[#c8d1d9]"></div>
                <div className="rotate-[-2deg] border-2 border-dashed border-[#9f5550] text-[#9f5550] font-bebas px-3 py-0.5 rounded text-sm uppercase tracking-wider">
                  LUBER JURDIL
                </div>
              </div>
            </div>
          </footer>

          {/* Dev Simulation Modal (development builds only) */}
          {import.meta.env.DEV && (
            <DevLoginModal
              isOpen={isDevModalOpen}
              onClose={() => setIsDevModalOpen(false)}
            />
          )}
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
