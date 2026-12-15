import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { VotingPage } from './pages/VotingPage';
import { ReceiptPage } from './pages/ReceiptPage';
import { VerifyReceiptPage } from './pages/VerifyReceiptPage';
import { AuthCallbackPage } from './pages/AuthCallbackPage';
import { NotRegisteredPage } from './pages/NotRegisteredPage';
import { Button, Panel } from './components/ui';

function App() {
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

          <Navbar />

          <main id="konten-utama" className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/vote" element={<VotingPage />} />
              <Route path="/booth" element={<VotingPage />} />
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
            <div className="max-w-6xl mx-auto text-center">
              <p className="text-[11px] sm:text-xs font-semibold text-muted">
                © 2026 Pemira. All rights reserved.
              </p>
            </div>
          </footer>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
