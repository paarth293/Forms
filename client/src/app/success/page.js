'use client';

import { CheckCircle2, ArrowLeft, Home } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function SuccessPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center font-sans px-4">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xl max-w-lg w-full p-8 text-center animate-fade-in">
        
        {/* Banner Logo */}
        <div className="flex justify-center mb-6">
          <img 
            src="/kiet_logo.png" 
            alt="KIET University" 
            className="h-16 w-auto object-contain"
          />
        </div>

        {/* Success Icon */}
        <div className="flex justify-center mb-4 text-green-500">
          <CheckCircle2 size={64} className="stroke-[1.5]" />
        </div>

        {/* Headings */}
        <h1 className="text-2xl font-black text-slate-900 mb-2">Form Submitted Successfully!</h1>
        <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-4">Department of Computer Science & Engineering</p>
        
        {/* Message */}
        <p className="text-sm text-gray-500 leading-relaxed mb-8">
          Thank you, <strong>Priyanshu Raj</strong>. Your placement profile details, coding links, certificates, and preferences have been successfully uploaded and saved into the <strong>VidyaSetu Placement Database</strong>.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center border-t border-gray-100 pt-6">
          <button 
            onClick={() => router.push('/')}
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 transition-all"
          >
            <ArrowLeft size={16} /> Edit Submission
          </button>
          
          <button 
            onClick={() => window.location.href = 'http://localhost:3000/integrations'}
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-sm"
          >
            <Home size={16} /> Return to Dashboard
          </button>
        </div>

      </div>

      <p className="text-xs text-gray-400 mt-8">
        © 2026 KIET Deemed to be University · Educator Analytics OS
      </p>
    </div>
  );
}
