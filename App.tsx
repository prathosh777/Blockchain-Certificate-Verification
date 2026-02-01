import React, { useState } from 'react';
import { Certificate } from './types';
import { IssueCertificateForm } from './components/IssueCertificateForm';
import { VerifyCertificate } from './components/VerifyCertificate';
import { BlockchainIcon, UniversityIcon, VerifierIcon, StudentIcon } from './components/Icons';

// Mock hashing function (Unchanged)
const createHash = (data: string): string => {
  let hash = 0;
  for (let i = 0; i < data.length; i++) {
    const char = data.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0; 
  }
  return '0x' + Math.abs(hash).toString(16).padStart(8, '0');
};

const App: React.FC = () => {
  const [blockchain, setBlockchain] = useState<Certificate[]>([
    {
      id: 'cert-2024-001',
      studentName: 'Alice Johnson',
      courseName: 'B.Sc. in Computer Science',
      institution: 'Tech University',
      issueDate: '2024-05-20',
      hash: createHash('cert-2024-001Alice JohnsonB.Sc. in Computer ScienceTech University2024-05-20'),
    },
    {
      id: 'cert-2024-002',
      studentName: 'Bob Williams',
      courseName: 'M.A. in Digital Arts',
      institution: 'Creative College',
      issueDate: '2024-06-15',
      hash: createHash('cert-2024-002Bob WilliamsM.A. in Digital ArtsCreative College2024-06-15'),
    },
  ]);
  const [issuedCertificate, setIssuedCertificate] = useState<Certificate | null>(null);

  const handleIssueCertificate = (data: Omit<Certificate, 'id' | 'hash'>) => {
    const id = `cert-${new Date().getFullYear()}-${String(blockchain.length + 1).padStart(3, '0')}`;
    const hashData = `${id}${data.studentName}${data.courseName}${data.institution}${data.issueDate}`;
    const newCertificate: Certificate = {
      ...data,
      id,
      hash: createHash(hashData),
    };

    setBlockchain(prev => [...prev, newCertificate]);
    setIssuedCertificate(newCertificate);
  };

  return (
    // changed: bg-slate-50 -> bg-white, text-slate-800 -> text-zinc-950
    <div className="min-h-screen bg-white text-zinc-950 font-sans p-6 lg:p-12 selection:bg-black selection:text-white">
      <div className="max-w-6xl mx-auto border-x border-zinc-200 min-h-[90vh] px-4 sm:px-8">
        
        {/* Header: Clean, minimalist, serif-style feel */}
        <header className="text-center py-12 border-b border-zinc-200 mb-12">
          {/* <div className="inline-block p-3 border-2 border-black mb-4">
            <BlockchainIcon className="w-8 h-8 text-black" />
          </div> */}
          <h1 className="text-4xl lg:text-5xl font-bold tracking-tighter text-black uppercase">
            Blockchain Certificate <span className="text-zinc-400">Verification</span>
          </h1>
          {/* <p className="mt-4 text-zinc-500 max-w-lg mx-auto font-mono text-sm">
            // Decentralized Verification Protocol v1.0
          </p> */}
        </header>

        <main className="flex flex-col lg:flex-row items-start justify-center gap-12 lg:gap-20">
          
          {/* Left Panel: Issuing */}
          <div className="w-full lg:w-1/2 flex flex-col">
            <div className="flex items-center gap-3 mb-6 pb-2 border-b-2 border-black">
              <UniversityIcon className="w-6 h-6 text-black" />
              <h2 className="text-xl font-bold uppercase tracking-wide">Issuer Node</h2>
            </div>
            
            {/* Note: You might need to update IssueCertificateForm internal styles to remove colors too */}
            <IssueCertificateForm onIssue={handleIssueCertificate} />

            {/* Success Message: High contrast black box */}
            {issuedCertificate && (
               <div className="mt-8 p-6 bg-black text-white border border-black w-full shadow-[8px_8px_0px_0px_rgba(0,0,0,0.2)]">
                <div className="flex items-center justify-between mb-4 border-b border-zinc-700 pb-2">
                    <p className="font-bold uppercase text-sm tracking-widest">Transaction Success</p>
                    {/* <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div> */}
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-zinc-400 text-sm">
                    <StudentIcon className="w-4 h-4"/>
                    <span>ID Generated:</span>
                  </div>
                  <strong className="block font-mono text-lg tracking-wider text-white border-l-2 border-white pl-3">
                    {issuedCertificate.id}
                  </strong>
                </div>
               </div>
            )}
          </div>
          
          {/* Right Panel: Verification */}
          <div className="w-full lg:w-1/2 flex flex-col">
            <div className="flex items-center gap-3 mb-6 pb-2 border-b-2 border-black">
              <VerifierIcon className="w-6 h-6 text-black" />
              <h2 className="text-xl font-bold uppercase tracking-wide">Verifier Node</h2>
            </div>
            <VerifyCertificate blockchain={blockchain} />
          </div>
        </main>
        
        {/* <footer className="text-center mt-20 py-8 border-t border-zinc-200">
           <div className="flex items-center justify-center gap-3 text-zinc-400 text-xs font-mono uppercase tracking-widest">
             <div className="w-2 h-2 bg-black rounded-none"></div>
             <span>Ledger Status: Active &bull; {blockchain.length} Blocks Mined</span>
           </div>
        </footer> */}
      </div>
    </div>
  );
};

export default App;