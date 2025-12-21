
import React, { useState, useRef } from 'react';
import { Language, UserProfile } from '../types';
import { TRANSLATIONS } from '../constants';
import { extractReceiptData } from '../geminiService';

interface ReviewLabProps {
  lang: Language;
  scout: UserProfile;
}

export const ReviewLab: React.FC<ReviewLabProps> = ({ lang, scout }) => {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'AR';
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [ocrData, setOcrData] = useState<any>(null);
  const [locationVerified, setLocationVerified] = useState<boolean | null>(null);
  const [vote, setVote] = useState<'Reliable' | 'Risky' | null>(null);
  const [comment, setComment] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;
      setCapturedImage(base64);
      setIsProcessing(true);
      
      navigator.geolocation.getCurrentPosition(
        () => setLocationVerified(true),
        () => setLocationVerified(false)
      );

      const cleanBase64 = base64.split(',')[1];
      const data = await extractReceiptData(cleanBase64);
      setOcrData(data);
      setIsProcessing(false);
      setStep(2);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-4xl mx-auto py-10 space-y-12 animate-fade-in">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold tracking-tight">{t.reviewLab}</h2>
        <p className="text-gray-400">Neural Verification Engine</p>
        <div className="flex gap-3 justify-center">
          {[1, 2, 3].map(s => (
            <div key={s} className={`h-1.5 w-12 rounded-full transition-all duration-500 ${step >= s ? 'bg-primary shadow-glow' : 'bg-white/10'}`}></div>
          ))}
        </div>
      </div>

      {step === 1 && (
        <div className="flex flex-col items-center gap-8 py-10">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="w-48 h-48 glass-panel rounded-[40px] flex flex-col items-center justify-center border-primary/20 group hover:border-primary transition-all cursor-pointer shadow-glow-strong"
          >
            <span className="material-symbols-outlined text-[80px] text-primary group-hover:scale-110 transition-transform">scan_delete</span>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/60 mt-4">Initialize Scanner</p>
          </div>
          <div className="text-center space-y-3">
            <h3 className="text-2xl font-bold">{t.uploadProof}</h3>
            <p className="text-gray-400 max-w-sm mx-auto">
              Our AI automatically detects the business name, address, and products from your receipt or storefront photo.
            </p>
          </div>
          <input type="file" ref={fileInputRef} onChange={handleCapture} accept="image/*" className="hidden" capture="environment" />
        </div>
      )}

      {step === 2 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="glass-panel rounded-card overflow-hidden aspect-[4/5] relative border-primary/30">
            {capturedImage && <img src={capturedImage} className="w-full h-full object-cover" />}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            {isProcessing && (
              <div className="absolute inset-0 bg-black/40 backdrop-blur-md flex flex-col items-center justify-center gap-6">
                <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                <div className="text-center">
                  <p className="text-lg font-bold text-primary animate-pulse">Neural OCR Scanning...</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest">Detecting Business Integrity</p>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between py-4">
            <div className="space-y-8">
              <div>
                <h4 className="text-2xl font-bold mb-6">AI Discovery Results</h4>
                <div className="space-y-4">
                  <div className="p-6 glass-panel rounded-2xl border-l-4 border-l-primary flex justify-between items-center group hover:bg-white/5 transition-colors">
                    <div>
                      <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Detected Entity</p>
                      <p className="text-xl font-bold text-white">{ocrData?.businessName || 'Analysing...'}</p>
                    </div>
                    <span className="material-symbols-outlined text-primary">verified_user</span>
                  </div>
                  
                  <div className="p-6 glass-panel rounded-2xl border-l-4 border-l-blue-500 flex justify-between items-center">
                    <div>
                      <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Geo-Spatial Status</p>
                      <p className="text-xl font-bold text-white">{locationVerified ? 'Location Confirmed' : 'Verification Required'}</p>
                    </div>
                    <span className={`material-symbols-outlined ${locationVerified ? 'text-blue-500' : 'text-gray-600'}`}>explore</span>
                  </div>

                  {ocrData?.isTampered && (
                    <div className="bg-red-500/10 border border-red-500/30 p-6 rounded-2xl flex gap-4 text-red-400">
                      <span className="material-symbols-outlined text-3xl">emergency_home</span>
                      <div>
                         <p className="text-sm font-black uppercase tracking-wider">Forgery Detected</p>
                         <p className="text-xs text-red-400/80 mt-1">{ocrData.tamperReason}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            <button 
              disabled={isProcessing}
              onClick={() => setStep(3)}
              className="w-full bg-primary text-[#050a09] font-bold py-5 rounded-2xl shadow-glow transform hover:scale-[1.02] transition-all disabled:opacity-50"
            >
              Initialize Peer Voting
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-10">
          <div className="text-center space-y-6">
            <h3 className="text-3xl font-bold tracking-tight">{t.vote}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <button 
                onClick={() => setVote('Reliable')}
                className={`flex flex-col items-center gap-6 p-10 glass-panel rounded-card border-2 transition-all group ${vote === 'Reliable' ? 'border-primary bg-primary/10 shadow-glow-strong' : 'border-white/5'}`}
              >
                <div className={`w-20 h-20 rounded-full flex items-center justify-center transition-colors ${vote === 'Reliable' ? 'bg-primary text-[#050a09]' : 'bg-white/5 text-primary'}`}>
                  <span className="material-symbols-outlined text-[48px]">security</span>
                </div>
                <span className="text-xl font-bold uppercase tracking-[0.2em]">{t.reliable}</span>
              </button>
              
              <button 
                onClick={() => setVote('Risky')}
                className={`flex flex-col items-center gap-6 p-10 glass-panel rounded-card border-2 transition-all group ${vote === 'Risky' ? 'border-red-500 bg-red-500/10 shadow-[0_0_30px_rgba(239,68,68,0.2)]' : 'border-white/5'}`}
              >
                <div className={`w-20 h-20 rounded-full flex items-center justify-center transition-colors ${vote === 'Risky' ? 'bg-red-500 text-white' : 'bg-white/5 text-red-500'}`}>
                  <span className="material-symbols-outlined text-[48px]">dangerous</span>
                </div>
                <span className="text-xl font-bold uppercase tracking-[0.2em]">{t.risky}</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
             <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-2">Detailed Observations</label>
             <textarea 
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Expose hidden charges, analyze wait times, or rate technical expertise..."
                className="w-full glass-panel border-white/10 rounded-3xl p-8 text-lg text-white placeholder-gray-700 focus:border-primary transition-all min-h-[200px]"
             />
          </div>

          <button 
            onClick={() => setStep(4)}
            className="w-full bg-primary text-[#050a09] font-bold py-6 rounded-3xl shadow-glow text-xl transform hover:scale-[1.01] transition-all"
          >
            {t.submit}
          </button>
        </div>
      )}

      {step === 4 && (
        <div className="text-center space-y-10 py-24 animate-in zoom-in-95">
          <div className="w-40 h-40 bg-primary/20 rounded-full flex items-center justify-center mx-auto shadow-glow relative">
             <div className="absolute inset-0 border-4 border-primary/40 rounded-full animate-ping"></div>
             <span className="material-symbols-outlined text-primary text-[80px]">task_alt</span>
          </div>
          <div className="space-y-4">
            <h2 className="text-5xl font-black text-white italic">+50 XP</h2>
            <p className="text-xl text-gray-400 max-w-md mx-auto">Neural check complete. Submission sent to Peer Consensus Queue.</p>
          </div>
          <button 
            onClick={() => setStep(1)}
            className="px-12 py-4 glass-panel border-primary/30 rounded-full hover:bg-primary/10 transition-colors font-bold text-primary"
          >
            New Verification
          </button>
        </div>
      )}
    </div>
  );
};
