import type { VoterProfile, Chair, SubmitVotePayload, SubmitVoteResponse, PublicTurnout } from '../types';

// Production must explicitly configure VITE_API_BASE_URL. Never silently fall
// back to localhost in a production build; that would send real ballots to a
// developer machine (or fail confusingly for voters).
function resolveApiBaseUrl(): string {
  const configured = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim();
  if (configured) {
    if (!import.meta.env.DEV && /localhost|127\.0\.0\.1/i.test(configured)) {
      throw new Error('VITE_API_BASE_URL tidak boleh localhost pada build production');
    }
    return configured.replace(/\/+$/, '');
  }
  if (import.meta.env.DEV) {
    return 'http://localhost:8080/api/v1';
  }
  throw new Error('VITE_API_BASE_URL wajib diisi untuk build production');
}

const API_BASE_URL = resolveApiBaseUrl();

function getAuthHeader(): HeadersInit {
  const token = localStorage.getItem('pemira_voter_token');
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

export const api = {
  // --- Auth Endpoints ---
  getGoogleLoginUrl(): string {
    return `${API_BASE_URL}/auth/google/login`;
  },

  async mockLogin(payload: { email: string; nim: string; name: string; major: string }): Promise<{ token: string; voter: VoterProfile }> {
    const res = await fetch(`${API_BASE_URL}/auth/mock-login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Gagal melakukan login simulasi');
    }
    return res.json();
  },

  async getMe(): Promise<VoterProfile> {
    const res = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: getAuthHeader(),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Sesi login tidak valid atau telah berakhir');
    }
    return res.json();
  },

  // --- Booth Endpoints ---
  async getBoothCandidates(): Promise<Chair[]> {
    const res = await fetch(`${API_BASE_URL}/booth/candidates`, {
      headers: getAuthHeader(),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Gagal memuat daftar kandidat');
    }
    return res.json();
  },

  async getAllChairs(): Promise<Chair[]> {
    const res = await fetch(`${API_BASE_URL}/booth/all-chairs`);
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Gagal memuat informasi pemilihan');
    }
    return res.json();
  },

  // --- Vote & Receipt Endpoints ---
  async submitVote(payload: SubmitVotePayload): Promise<SubmitVoteResponse> {
    const res = await fetch(`${API_BASE_URL}/vote/submit`, {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Gagal mengirim surat suara');
    }
    return data;
  },

  async verifyReceipt(code: string): Promise<{ valid: boolean; receipt: string; status: string }> {
      const res = await fetch(`${API_BASE_URL}/vote/receipt/${encodeURIComponent(code)}`);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Tanda terima tidak ditemukan');
      }
      return data;
    },

    // --- Statistik Publik (tanpa auth) ---
    async getPublicTurnout(): Promise<PublicTurnout> {
      const res = await fetch(`${API_BASE_URL}/public/turnout`);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Gagal memuat statistik partisipasi');
      }
      return data;
    },
  };
