
import React, { useState, useRef } from 'react';
import { Language, Business } from '../types';
import { TRANSLATIONS } from '../constants';
import { extractReceiptData } from '../geminiService';

export const AddBusiness: React.FC<{ lang: Language, onComplete: () => void }> = ({ lang, onComplete }) => {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'AR';
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [ocrData, setOcrData] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = async () => {
      setIsProcessing(true);
      const base64 = (reader.result as string).split(',')[1];
      const data = await extractReceiptData(base64);
      setOcrData(data);
      setIsProcessing(false);
      setStep(2);
    };
    reader.readAsDataURL(file);
  };

  const handleFinalize = () => {
    // Add missing required properties for Business type
    const newBiz: Business = {
      id: `biz-${Date.now()}`,
      name: ocrData?.businessName || 'New Store',
      nameAr: ocrData?.businessName || 'محل جديد',
      category: 'General',
      categoryAr: 'عام',
      status: 'PENDING',
      onboardingType: 'SCOUT', // Set default onboarding type for user-added business
      trustScore: 70,
      reliability: 0,
      resolutionRate: 0,
      scoutConfidence: 10,
      responseTime: '---',
      avgPrice: ocrData?.amount || 0,
      location: { lat: 30.0444, lng: 31.2357, address: 'Pending verification' },
      hasVerifiedShield: false,
      recentComplaints: [],
      addedBy: 'You'
    };
    const saved = JSON.parse(localStorage.getItem('thiqa_businesses') || '[]');
    localStorage.setItem('thiqa_businesses', JSON.stringify([...saved, newBiz]));
    setStep(3);
  };

  return (
    <div className="max-w-2xl mx-auto py-12 animate-fade-in space-y-10">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-black text-gray-900 dark:text-white uppercase italic">{t.addBusiness}</h2>
        <p className="text-gray-500">{isRtl ? 'ضيف محل جديد بالوصل بتاعك عشان الكل يستفيد.' : 'Add a new spot using your receipt to help the community.'}</p>
      </div>

      {step === 1 && (
        <div className="glass-panel p-12 rounded-[40px] flex flex-col items-center gap-8 border-dashed border-2 border-primary/20">
          <div onClick={() => fileInputRef.current?.click()} className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center text-primary cursor-pointer hover:scale-110 transition-transform shadow-glow">
            <span className="material-symbols-outlined text-4xl">add_a_photo</span>
          </div>
          <p className="font-bold text-gray-500">{isRtl ? 'صور الوصل أو ارفعه من هنا' : 'Snap receipt or upload'}</p>
          <input type="file" ref={fileInputRef} onChange={handleFile} className="hidden" accept="image/*" />
          {isProcessing && <div className="text-primary animate-pulse font-black uppercase tracking-widest text-xs">AI is Analyzing Receipt...</div>}
        </div>
      )}

      {step === 2 && (
        <div className="glass-panel p-8 rounded-card space-y-6">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-2">Detected Business</label>
            <input value={ocrData?.businessName} className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white" disabled />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-2">Total Amount</label>
            <input value={ocrData?.amount || ''} className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white" disabled />
          </div>
          <button onClick={handleFinalize} className="w-full bg-primary text-black font-black py-5 rounded-2xl shadow-glow">Confirm & Add Business</button>
        </div>
      )}

      {step === 3 && (
        <div className="text-center space-y-8 animate-in zoom-in-95">
           <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto text-primary">
             <span className="material-symbols-outlined text-5xl">verified</span>
           </div>
           <h3 className="text-2xl font-bold">{isRtl ? 'تم بنجاح! المحل تحت المراجعة' : 'Submitted! Waiting for verification'}</h3>
           <button onClick={onComplete} className="bg-white text-black font-bold px-10 py-3 rounded-full">Back Home</button>
        </div>
      )}
    </div>
  );
};
