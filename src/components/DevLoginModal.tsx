import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Sparkles, UserCheck } from 'lucide-react';
import { Button, Modal } from './ui';

interface DevLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const SAMPLE_STUDENTS = [
  {
    name: 'Andi Pratama',
    nim: '13523001',
    email: '13523001@stu.pnj.ac.id',
    major: 'Teknik Informatika dan Komputer',
  },
  {
    name: 'Bella Safitri',
    nim: '13523002',
    email: '13523002@stu.pnj.ac.id',
    major: 'Teknik Elektro',
  },
  {
    name: 'Citra Kirana',
    nim: '13523003',
    email: '13523003@stu.pnj.ac.id',
    major: 'Akuntansi',
  },
];

const FIELD_CLASS =
  'w-full px-3.5 py-2.5 rounded-xl bg-paper-2 border-2 border-line text-sm text-ink font-semibold ' +
  'transition-colors placeholder:text-muted-soft focus:border-teal focus:bg-white';

export const DevLoginModal: React.FC<DevLoginModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { devLogin } = useAuth();
  const [email, setEmail] = useState(SAMPLE_STUDENTS[0].email);
  const [nim, setNim] = useState(SAMPLE_STUDENTS[0].nim);
  const [name, setName] = useState(SAMPLE_STUDENTS[0].name);
  const [major, setMajor] = useState(SAMPLE_STUDENTS[0].major);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSelectSample = (sample: typeof SAMPLE_STUDENTS[0]) => {
    setEmail(sample.email);
    setNim(sample.nim);
    setName(sample.name);
    setMajor(sample.major);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await devLogin({ email, nim, name, major });
      onClose();
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setError(err.message || 'Gagal login simulasi dev');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Dev Simulation Login"
      subtitle="Uji coba pion pemilih instan tanpa Google OAuth"
      icon={
        <div className="p-2.5 rounded-xl bg-teal text-white border-2 border-ink shadow-board-xs shrink-0">
          <Sparkles className="w-5 h-5" />
        </div>
      }
      bodyClassName="p-6 space-y-4"
    >
      {error && (
        <div className="p-3 rounded-xl bg-danger-soft border-2 border-danger-line text-danger text-xs font-bold">
          {error}
        </div>
      )}

      {/* Pilih sampel mahasiswa */}
      <div>
        <label className="text-xs font-black text-ink-soft block mb-2 uppercase tracking-wider">
          Pilih Pion Mahasiswa Sampel (DPT):
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {SAMPLE_STUDENTS.map((sample) => {
            const isActive = nim === sample.nim;
            return (
              <button
                key={sample.nim}
                type="button"
                onClick={() => handleSelectSample(sample)}
                aria-pressed={isActive}
                className={`p-2.5 rounded-xl border-2 text-left transition-all ${
                  isActive
                    ? 'bg-gold-soft border-ink shadow-board-xs font-bold'
                    : 'bg-paper-2 border-line text-muted hover:border-line-soft'
                }`}
              >
                <div className="text-xs font-black text-ink truncate">{sample.name}</div>
                <div className="text-[10px] text-teal font-mono font-bold mt-0.5">{sample.nim}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Formulir manual */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label htmlFor="dev-name" className="text-xs font-bold text-ink-soft block mb-1">
            Nama Mahasiswa
          </label>
          <input
            id="dev-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className={FIELD_CLASS}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="dev-nim" className="text-xs font-bold text-ink-soft block mb-1">
              NIM
            </label>
            <input
              id="dev-nim"
              type="text"
              value={nim}
              onChange={(e) => setNim(e.target.value)}
              required
              className={`${FIELD_CLASS} font-mono`}
            />
          </div>
          <div>
            <label htmlFor="dev-major" className="text-xs font-bold text-ink-soft block mb-1">
              Jurusan
            </label>
            <input
              id="dev-major"
              type="text"
              value={major}
              onChange={(e) => setMajor(e.target.value)}
              required
              className={FIELD_CLASS}
            />
          </div>
        </div>

        <div>
          <label htmlFor="dev-email" className="text-xs font-bold text-ink-soft block mb-1">
            Email Kampus (@stu.pnj.ac.id)
          </label>
          <input
            id="dev-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={`${FIELD_CLASS} font-mono`}
          />
        </div>

        <div className="pt-2 flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
          <Button type="button" variant="subtle" onClick={onClose}>
            Batal
          </Button>
          <Button type="submit" variant="primary" disabled={loading}>
            <UserCheck className="w-4 h-4" />
            <span>{loading ? 'Memproses...' : 'Aktifkan Pion Pemilih'}</span>
          </Button>
        </div>
      </form>
    </Modal>
  );
};
