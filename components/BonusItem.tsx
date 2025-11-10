import React from 'react';
import type { Bonus } from '../types';
import BonusContent from './BonusContent';

interface BonusItemProps {
  bonus: Bonus;
  index: number;
  isOpen: boolean;
  onToggle: (index: number) => void;
}

const ChevronIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth={3} 
    stroke="currentColor" 
    className={`w-5 h-5 transition-transform duration-300 ${className}`}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
  </svg>
);

const BonusItem: React.FC<BonusItemProps> = ({ bonus, index, isOpen, onToggle }) => {
  return (
    <div className="border border-slate-700 rounded-xl bg-slate-800/50 backdrop-blur-sm shadow-lg overflow-hidden transition-all duration-300 ease-in-out">
      <button
        className="w-full flex justify-between items-center p-4 sm:p-6 text-left cursor-pointer hover:bg-slate-700/50"
        onClick={() => onToggle(index)}
        aria-expanded={isOpen}
        aria-controls={`bonus-content-${index}`}
      >
        <div className="flex items-center space-x-4">
          <div className="hidden sm:block text-5xl font-extrabold text-slate-600/50 select-none">
            {index + 1}
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-orange-400">{bonus.category}</p>
            <h3 className="text-lg sm:text-xl font-bold text-slate-100">{bonus.title}</h3>
          </div>
        </div>
        <div className="flex items-center space-x-4 shrink-0">
          <ChevronIcon className={`${isOpen ? 'rotate-180' : ''}`} />
        </div>
      </button>
      
      <div
        id={`bonus-content-${index}`}
        className={`transition-all duration-500 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-[9999px]' : 'max-h-0'
        }`}
      >
        <div className="px-4 sm:px-6 pb-6 pt-2 border-t border-slate-700">
           {bonus.detailedContent && <BonusContent content={bonus.detailedContent} />}
        </div>
      </div>
    </div>
  );
};

export default BonusItem;