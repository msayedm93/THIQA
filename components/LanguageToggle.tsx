
import React from 'react';
import { Language } from '../types';

interface LanguageToggleProps {
  current: Language;
  onToggle: (lang: Language) => void;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({ current, onToggle }) => {
  return (
    <button 
      onClick={() => onToggle(current === 'EN' ? 'AR' : 'EN')}
      className="bg-zinc-800 hover:bg-zinc-700 text-white px-3 py-1 rounded-full text-sm font-bold border border-zinc-700 transition-all flex items-center gap-2"
    >
      <span className={current === 'EN' ? 'text-green-500' : 'text-zinc-400'}>EN</span>
      <span className="text-zinc-600">|</span>
      <span className={current === 'AR' ? 'text-green-500' : 'text-zinc-400'}>AR</span>
    </button>
  );
};
