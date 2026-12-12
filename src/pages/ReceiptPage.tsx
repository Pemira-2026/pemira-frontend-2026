import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { VoteReceiptCard } from '../components/voting/VoteReceiptCard';
import { Button } from '../components/ui';
import { ArrowLeft } from 'lucide-react';

export const ReceiptPage: React.FC = () => {
  const { voter } = useAuth();
  const [receiptToken] = useState<string>(() => {
    return localStorage.getItem('pemira_last_receipt') || 'VOTE-RCPT-A79B3E8C12FA90B1-18F2E4A9';
  });
  const [receiptTime] = useState<string>(() => {
    return localStorage.getItem('pemira_receipt_timestamp') || new Date().toISOString();
  });

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="mb-6">
        <Button to="/" variant="outline" size="sm">
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Papan Utama</span>
        </Button>
      </div>

      <VoteReceiptCard
        receiptToken={receiptToken}
        voterName={voter?.fullName || 'Mahasiswa Aktif'}
        nim={voter?.nim || '13523001'}
        major={voter?.major || 'Teknik Informatika'}
        timestamp={new Date(receiptTime).toLocaleString('id-ID')}
      />
    </div>
  );
};
