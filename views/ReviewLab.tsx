
import React, { useState, useRef, useEffect } from 'react';
import { Language, UserProfile, Business } from '../types';
import { TRANSLATIONS } from '../constants';
import { extractReceiptData } from '../geminiService';

interface ReviewLabProps {
  lang: Language;
  scout: UserProfile;
  preSelectedBusiness?: Business | null;
  onComplete: () => void;
}

export const ReviewLab: React.FC<ReviewLabProps> = ({ lang, scout, preSelectedBusiness, onComplete }) => {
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

  const handleSubmitIntel = () => {
    if (!vote) return;
    setStep(4);
  };

  return (
    <div className="max-w-4xl mx-auto py-10 space-y-12 animate-fade-in">
      <div className="text-center space-y-6">
        <h2 className="text-5xl font-black tracking-tighter text-gray-900 dark:text-white uppercase italic">{t.reviewLab}</h2>
        <div className="flex flex-col items-center gap-2">
          <p className="text-primary font-black uppercase tracking-[0.2em] text-xs">AI-Neural Verification Engine</p>
          {preSelectedBusiness && (
            <div className="bg-white/5 border border-primary/20 px-6 py-2 rounded-full text-sm font-bold mt-2">
              {isRtl ? 'توثيق: ' : 'Verifying: '} <span className="text-primary">{isRtl ? preSelectedBusiness.nameAr : preSelectedBusiness.name}</span>
            </div>
          )}
        </div>
        <div className="flex gap-4 justify-center">
          {[1, 2, 3].map(s => (
            <div key={s} className={`h-2 w-16 rounded-full transition-all duration-700 ${step >= s ? 'bg-primary shadow-glow' : 'bg-gray-200 dark:bg-white/10'}`}></div>
          ))}
        </div>
      </div>

      {step === 1 && (
        <div className="flex flex-col items-center gap-10 py-10">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="w-56 h-56 glass-panel rounded-[48px] flex flex-col items-center justify-center border-primary/20 group hover:border-primary transition-all cursor-pointer shadow-glow-strong transform hover:-translate-y-2"
          >
            <span className="material-symbols-outlined text-[100px] text-primary group-hover:scale-110 transition-transform">document_scanner</span>
            <p className="text-[11px] font-black uppercase tracking-[0.4em] text-primary/60 mt-6">{isRtl ? 'افتح الكاميرا' : 'Open Camera'}</p>
          </div>
          <div className="text-center space-y-4 max-w-lg">
            <h3 className="text-3xl font-black italic">{t.uploadProof}</h3>
            <p className="text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
              {isRtl ? 'ارفع صورة الوصل بتاعك، والذكاء الاصطناعي هيعرف لوحده المكان والسعر والتفاصيل.' : 'Snap your receipt, and our AI will automatically detect the business, price, and details.'}
            </p>
          </div>
          <input type="file" ref={fileInputRef} onChange={handleCapture} accept="image/*" className="hidden" capture="environment" />
        </div>
      )}

      {step === 2 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="glass-panel rounded-[40px] overflow-hidden aspect-[4/5] relative border-primary/30 shadow-2xl">
            {capturedImage && <img src={capturedImage} className="w-full h-full object-cover" />}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            {isProcessing && (
              <div className="absolute inset-0 bg-black/50 backdrop-blur-xl flex flex-col items-center justify-center gap-8">
                <div className="relative">
                  <div className="w-20 h-20 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                     <span className="material-symbols-outlined text-primary text-3xl animate-pulse">neurology</span>
                  </div>
                </div>
                <div className="text-center space-y-2">
                  <p className="text-2xl font-black text-primary animate-pulse">{isRtl ? 'جاري تحليل الوصل...' : 'Neural OCR Scanning...'}</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-black">{isRtl ? 'بنراجع درجة الأمان والصدق' : 'Detecting Business Integrity'}</p>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between py-6">
            <div className="space-y-10">
              <div className="space-y-6">
                <h4 className="text-3xl font-black italic uppercase tracking-tighter">{isRtl ? 'نتايج الذكاء الاصطناعي' : 'AI Analysis Results'}</h4>
                <div className="space-y-6">
                  <div className="p-8 glass-panel rounded-[32px] border-l-4 border-l-primary flex justify-between items-center group hover:bg-white/5 transition-all">
                    <div>
                      <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Business Detected</p>
                      <p className="text-2xl font-black text-gray-900 dark:text-white">{ocrData?.businessName || (preSelectedBusiness?.nameAr || preSelectedBusiness?.name) || '...'}</p>
                    </div>
                    <span className="material-symbols-outlined text-primary text-[32px]">verified_user</span>
                  </div>
                  
                  <div className="p-8 glass-panel rounded-[32px] border-l-4 border-l-blue-500 flex justify-between items-center">
                    <div>
                      <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Location Lock</p>
                      <p className="text-2xl font-black text-gray-900 dark:text-white">{locationVerified ? (isRtl ? 'المكان تمام' : 'Location Locked') : (isRtl ? 'افتح الـ GPS' : 'GPS Required')}</p>
                    </div>
                    <span className={`material-symbols-outlined text-[32px] ${locationVerified ? 'text-blue-500 animate-pulse' : 'text-gray-600'}`}>explore</span>
                  </div>

                  {ocrData?.isTampered && (
                    <div className="bg-red-500/10 border border-red-500/30 p-8 rounded-[32px] flex gap-6 text-red-500">
                      <span className="material-symbols-outlined text-4xl">warning</span>
                      <div className="space-y-1">
                         <p className="text-lg font-black uppercase tracking-tight italic">{isRtl ? 'تم كشف تلاعب' : 'Forgery Detected'}</p>
                         <p className="text-sm text-red-500/80 font-medium leading-relaxed">{ocrData.tamperReason}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            <button 
              disabled={isProcessing}
              onClick={() => setStep(3)}
              className="w-full bg-primary text-black font-black py-6 rounded-[28px] shadow-glow text-xl transform hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 mt-10"
            >
              {isRtl ? 'وثق كلامك' : 'Initialize Peer Voting'}
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-12 animate-fade-in max-w-3xl mx-auto">
          <div className="text-center space-y-10">
            <h3 className="text-4xl font-black italic tracking-tighter">{t.vote}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <button 
                onClick={() => setVote('Reliable')}
                className={`flex flex-col items-center gap-8 p-12 glass-panel rounded-[40px] border-4 transition-all group ${vote === 'Reliable' ? 'border-primary bg-primary/10 shadow-glow' : 'border-white/5'}`}
              >
                <div className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${vote === 'Reliable' ? 'bg-primary text-black' : 'bg-white/5 text-primary'}`}>
                  <span className="material-symbols-outlined text-[56px]">check_circle</span>
                </div>
                <span className="text-2xl font-black uppercase tracking-[0.2em]">{t.reliable}</span>
              </button>
              
              <button 
                onClick={() => setVote('Risky')}
                className={`flex flex-col items-center gap-8 p-12 glass-panel rounded-[40px] border-4 transition-all group ${vote === 'Risky' ? 'border-red-500 bg-red-500/10 shadow-[0_0_40px_rgba(239,68,68,0.2)]' : 'border-white/5'}`}
              >
                <div className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${vote === 'Risky' ? 'bg-red-500 text-white' : 'bg-white/5 text-red-500'}`}>
                  <span className="material-symbols-outlined text-[56px]">dangerous</span>
                </div>
                <span className="text-2xl font-black uppercase tracking-[0.2em]">{t.risky}</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
             <label className="text-[11px] font-black text-gray-500 uppercase tracking-[0.3em] px-4">{isRtl ? 'احكي لنا إيه اللي حصل بالظبط' : 'Qualitative Insights'}</label>
             <textarea 
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={isRtl ? "مثلاً: 'السعر كان مختلف عن المكتوب'، 'الناس ذوق جداً'، 'استنيت كتير'..." : "Analyze wait times, technical expertise, or hidden charges..."}
                className="w-full glass-panel border-white/10 rounded-[40px] p-10 text-xl text-gray-900 dark:text-white placeholder-gray-500 focus:border-primary transition-all min-h-[250px] outline-none shadow-inner"
             />
          </div>

          <button 
            disabled={!vote}
            onClick={handleSubmitIntel}
            className="w-full bg-primary text-black font-black py-7 rounded-[32px] shadow-glow text-2xl transform hover:scale-[1.01] active:scale-95 transition-all disabled:opacity-20"
          >
            {t.submit}
          </button>
        </div>
      )}

      {step === 4 && (
        <div className="text-center space-y-12 py-24 animate-in zoom-in-95">
          <div className="w-48 h-48 bg-primary/20 rounded-full flex items-center justify-center mx-auto shadow-glow relative">
             <div className="absolute inset-0 border-4 border-primary/40 rounded-full animate-ping opacity-20"></div>
             <span className="material-symbols-outlined text-primary text-[100px] animate-in zoom-in duration-500">verified</span>
          </div>
          <div className="space-y-6">
            <h2 className="text-6xl font-black text-primary italic uppercase tracking-tighter">+100 XP</h2>
            <p className="text-2xl text-gray-500 font-medium max-w-lg mx-auto leading-relaxed">
              {isRtl ? 'عاش يا بطل! التوثيق بتاعك اتسلم وهيتراجع من كشافة تانيين دلوقتي.' : 'Intel submitted! Your verification is now being audited by the peer consensus network.'}
            </p>
          </div>
          <button 
            onClick={onComplete}
            className="px-16 py-5 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white rounded-full hover:bg-primary hover:text-black transition-all font-black text-lg uppercase tracking-widest shadow-xl"
          >
            {isRtl ? 'الرجوع للرئيسية' : 'Back Home'}
          </button>
        </div>
      )}
    </div>
  );
};
