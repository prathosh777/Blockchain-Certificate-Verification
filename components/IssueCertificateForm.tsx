import React, { useState } from 'react';
import { Certificate } from '../types';

interface IssueCertificateFormProps {
  onIssue: (data: Omit<Certificate, 'id' | 'hash'>) => void;
}

export const IssueCertificateForm: React.FC<IssueCertificateFormProps> = ({ onIssue }) => {
  const [studentName, setStudentName] = useState('');
  const [courseName, setCourseName] = useState('');
  const [institution, setInstitution] = useState('');
  const [issueDate, setIssueDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName || !courseName || !institution || !issueDate) {
        alert('Please fill all fields');
        return;
    }
    onIssue({ studentName, courseName, institution, issueDate });
    // Reset form
    setStudentName('');
    setCourseName('');
    setInstitution('');
    setIssueDate(new Date().toISOString().split('T')[0]);
  };

  const inputClass = "mt-1 block w-full px-3 py-3 bg-white text-black border-2 border-black rounded-none placeholder-zinc-400 focus:outline-none focus:bg-zinc-50 font-mono text-sm transition-colors";
  const labelClass = "block text-xs font-bold uppercase tracking-widest text-zinc-600 mb-1";

  return (
    <div className="w-full max-w-lg p-6 bg-white border-2 border-black rounded-none shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
      <div className="mb-6 border-b-2 border-black pb-2">
        <h3 className="text-lg font-bold uppercase tracking-wide">New Entry Protocol</h3>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="studentName" className={labelClass}>
            Student Identity
          </label>
          <input
            id="studentName"
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            className={inputClass}
            placeholder="NAME SURNAME"
            required
          />
        </div>
        <div>
          <label htmlFor="courseName" className={labelClass}>
            Credential Type
          </label>
          <input
            id="courseName"
            type="text"
            value={courseName}
            onChange={(e) => setCourseName(e.target.value)}
            className={inputClass}
            placeholder="DEGREE / CERTIFICATION"
            required
          />
        </div>
        <div>
          <label htmlFor="institution" className={labelClass}>
            Issuing Authority
          </label>
          <input
            id="institution"
            type="text"
            value={institution}
            onChange={(e) => setInstitution(e.target.value)}
            className={inputClass}
            placeholder="INSTITUTION NAME"
            required
          />
        </div>
        <div>
          <label htmlFor="issueDate" className={labelClass}>
            Date of Issue
          </label>
          <input
            id="issueDate"
            type="date"
            value={issueDate}
            onChange={(e) => setIssueDate(e.target.value)}
            className={inputClass}
            required
          />
        </div>
        
        <button
          type="submit"
          className="w-full flex justify-center py-4 px-4 border-2 border-black rounded-none shadow-sm text-xs font-bold uppercase tracking-widest text-white bg-black hover:bg-white hover:text-black transition-all duration-200 mt-8"
        >
          Generate Block & Sign
        </button>
      </form>
    </div>
  );
};