export interface VoterProfile {
  id: string;
  nim: string;
  fullName: string;
  email: string;
  faculty: string;
  major: string;
  generation: number;
  role: string;
  hasVoted: boolean;
  eligibleChairs: {
    id: number;
    name: string;
  }[];
}

export interface CandidateGroup {
  id: string;
  chairId: number;
  ballotNumber: number;
  leaderName: string;
  viceName?: string;
  vision?: string;
  mission?: string;
  workPrograms?: string;
  imageUrl?: string;
}

export interface Chair {
  id: number;
  name: string;
  scope: string;
  maxSelection: number;
  isActive: boolean;
  // false = kursi tampil-saja (visi & misi saja, tanpa surat suara)
  isVotable?: boolean;
  candidates: CandidateGroup[];
}

export interface SingleVote {
  chairId: number;
  candidateGroupId: string;
}

export interface SubmitVotePayload {
  turnstileToken: string;
  votes: SingleVote[];
}

export interface SubmitVoteResponse {
  success: boolean;
  receiptToken: string;
  message: string;
  timestamp: string;
}

// Statistik partisipasi publik (endpoint /public/turnout, tanpa auth).
// Hanya angka agregat; perolehan suara per paslon tidak pernah diekspos.
export interface PublicTurnout {
  totalVoters: number;
  votedCount: number;
  notVoted: number;
  percentage: number;
  timestamp: string;
}
