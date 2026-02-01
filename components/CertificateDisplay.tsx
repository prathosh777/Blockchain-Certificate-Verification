import React from 'react';
import { Certificate } from '../types';
import { CheckCircleIcon, XCircleIcon, QRIcon } from './Icons';

interface CertificateDisplayProps {
  certificate: Certificate;
  isValid: boolean;
}

export const CertificateDisplay: React.FC<CertificateDisplayProps> = ({ certificate, isValid }) => {
  // Logic for the Brutalist Theme (Black & White)
  const statusContainerClass = isValid 
    ? 'bg-black text-white border-b-2 border-black' 
    : 'bg-white text-black border-b-2 border-black border-dashed';
    
  const statusLabel = isValid ? 'Officially Verified' : 'Invalid / Void';
  
  // Icon coloring (Black or "Empty" style)
  const statusIcon = isValid 
    ? <CheckCircleIcon className="w-5 h-5 text-white" /> 
    : <XCircleIcon className="w-5 h-5 text-black" />;

  return (
    <div className="w-full max-w-lg bg-white border-2 border-black rounded-none shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
      
      {/* Status Header */}
      <div className={`absolute top-0 left-0 right-0 py-3 px-4 font-bold uppercase tracking-widest text-sm flex items-center justify-between ${statusContainerClass}`}>
        <span className="flex items-center gap-2">
          {statusIcon}
          {statusLabel}
        </span>
        {/* Timestamp for extra "tech" feel */}
        <span className="font-mono text-xs opacity-60 hidden sm:block">
           {new Date().toISOString().split('T')[0]}
        </span>
      </div>
      
      {/* Main Content */}
      <div className="mt-16 p-6 pb-8 flex flex-col sm:flex-row gap-8">
        <div className="flex-grow space-y-6">
          
          <div className="border-l-2 border-black pl-3">
            <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-1">Student Identity</p>
            <p className="text-xl font-bold text-black">{certificate.studentName}</p>
          </div>

          <div className="border-l-2 border-black pl-3">
            <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-1">Credential Type</p>
            <p className="text-lg text-black">{certificate.courseName}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-1">Institution</p>
              <p className="text-sm font-semibold text-black">{certificate.institution}</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-1">Date Issued</p>
              <p className="text-sm font-mono text-black">{certificate.issueDate}</p>
            </div>
          </div>
        </div>

        {/* QR Section */}
        <div className="flex-shrink-0 flex flex-col items-center justify-start pt-2">
            <div className="border-2 border-black p-2 bg-white">
                <QRIcon className="w-20 h-20 text-black"/>
            </div>
            <p className="text-[10px] font-mono mt-2 uppercase tracking-tight">Scan to Verify</p>
        </div>
      </div>
      
      {/* Footer / Hash Section */}
      <div className="px-6 py-4 bg-zinc-50 border-t-2 border-black space-y-3">
        <div>
            <p className="text-[10px] uppercase font-bold text-zinc-400 mb-1">Certificate ID</p>
            <p className="font-mono text-xs text-black break-all">{certificate.id}</p>
        </div>
         {isValid && (
            <div>
                <p className="text-[10px] uppercase font-bold text-zinc-400 mb-1">Cryptographic Hash</p>
                <p className="font-mono text-[10px] text-zinc-600 break-all leading-tight">
                    {certificate.hash}
                </p>
            </div>
         )}
      </div>
    </div>
  );
};