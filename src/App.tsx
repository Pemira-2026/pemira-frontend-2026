import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { VotingBoothPage } from './pages/VotingBoothPage';
import { ReceiptPage } from './pages/ReceiptPage';
import { VerifyReceiptPage } from './pages/VerifyReceiptPage';
import { AuthCallbackPage } from './pages/AuthCallbackPage';
import { DevLoginModal } from './components/DevLoginModal';

function App() {
  const [isDevModalOpen, setIsDevModalOpen] = useState(false);

  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-navy-950 text-slate-100">
          <Navbar onOpenDevModal={() => setIsDevModalOpen(true)} />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage onOpenDevModal={() => setIsDevModalOpen(true)} />} />
              <Route path="/booth" element={<VotingBoothPage onOpenDevModal={() => setIsDevModalOpen(true)} />} />
              <Route path="/receipt" element={<ReceiptPage />} />
              <Route path="/verify-receipt" element={<VerifyReceiptPage />} />
              <Route path="/auth/callback" element={<AuthCallbackPage />} />
              <Route
                path="*"
                element={
                  <div className="py-24 text-center">
                    <h2 className="text-2xl font-bold text-white">404 - Halaman Tidak Ditemukan</h2>
                    <p className="text-sm text-slate-400 mt-2">Halaman yang Anda tuju tidak tersedia.</p>
                  </div>
                }
              />
            </Routes>
          </main>

          {/* Footer */}
          <footer className="glass-panel border-t border-slate-850 py-8 px-4 text-center text-xs text-slate-500">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-300">PEMIRA DIGITAL 2026</span>
                <span>•</span>
                <span>Komisi Pemilihan Umum Mahasiswa</span>
              </div>
              <div>Arsitektur Kriptografis Zero-Linkability • LUBER JURDIL</div>
            </div>
          </footer>

          {/* Quick Dev Simulation Modal */}
          <DevLoginModal
            isOpen={isDevModalOpen}
            onClose={() => setIsDevModalOpen(false)}
          />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
