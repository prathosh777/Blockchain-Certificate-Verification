import React, { useState } from 'react';
import { Certificate } from '../types';
import { CertificateDisplay } from './CertificateDisplay';

interface VerifyCertificateProps {
  blockchain: Certificate[];
}

type VerificationStatus = 'idle' | 'loading' | 'found' | 'not_found';

export const VerifyCertificate: React.FC<VerifyCertificateProps> = ({ blockchain }) => {
  const [certId, setCertId] = useState('');
  const [status, setStatus] = useState<VerificationStatus>('idle');
  const [foundCertificate, setFoundCertificate] = useState<Certificate | null>(null);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certId) return;

    setStatus('loading');
    setFoundCertificate(null);

    setTimeout(() => {
      const certificate = blockchain.find(c => c.id.toLowerCase() === certId.toLowerCase());
      if (certificate) {
        setFoundCertificate(certificate);
        setStatus('found');
      } else {
        setStatus('not_found');
      }
    }, 800); // Slightly longer delay for the "scanning" effect
  };

  return (
    <div className="w-full max-w-lg space-y-10">
      {/* Search Section */}
      <div className="p-6 bg-white border-2 border-black rounded-none shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <label className="block text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 mb-4">
          Verification Portal / Input ID
        </label>
        
        <form onSubmit={handleVerify} className="flex flex-col gap-4">
          <input
            type="text"
            value={certId}
            onChange={(e) => setCertId(e.target.value)}
            className="flex-grow block w-full px-4 py-4 bg-white text-black border-2 border-black rounded-none font-mono text-sm placeholder-zinc-300 focus:outline-none focus:bg-zinc-50 transition-all"
            placeholder="CERT-XXXX-XXXX"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full py-4 px-6 border-2 border-black rounded-none text-xs font-bold uppercase tracking-widest text-white bg-black hover:bg-white hover:text-black disabled:bg-zinc-200 disabled:text-zinc-500 disabled:border-zinc-200 disabled:cursor-not-allowed transition-all duration-200"
          >
            {status === 'loading' ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-2 h-2 bg-zinc-400 animate-ping"></span>
                Querying Ledger...
              </span>
            ) : (
              'Execute Verification'
            )}
          </button>
        </form>
      </div>

      {/* Results Section */}
      <div className="w-full flex justify-center">
        {status === 'found' && foundCertificate && (
          <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
             <CertificateDisplay certificate={foundCertificate} isValid={true} />
          </div>
        )}
        
        {status === 'not_found' && (
           <div className="w-full animate-in zoom-in-95 duration-300">
              <CertificateDisplay certificate={{
                id: certId,
                studentName: 'RECORD NOT FOUND',
                courseName: 'VOID',
                institution: 'NULL',
                issueDate: '0000-00-00',
                hash: 'N/A'
              }} isValid={false} />
           </div>
        )}

        {status === 'loading' && (
          <div className="py-20 flex flex-col items-center gap-4">
            <div className="w-12 h-1 bg-black animate-pulse"></div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">Syncing with Node</p>
          </div>
        )}
      </div>
    </div>
  );
};