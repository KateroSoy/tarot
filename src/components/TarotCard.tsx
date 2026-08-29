import React from 'react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { useApp } from '../context/AppContext';
import { Sun } from 'lucide-react'; // Or a custom starburst

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface TarotCardProps {
  card?: { name: string; image: string; meaning: string };
  isFlipped?: boolean;
  onClick?: () => void;
  className?: string;
  delay?: number;
}

export const TarotCard: React.FC<TarotCardProps> = ({ card, isFlipped = false, onClick, className, delay = 0 }) => {
  const { state } = useApp();
  const isLight = state.theme === 'light';

  return (
    <motion.div
      className={cn("relative w-48 h-80 cursor-pointer perspective-1000", className)}
      onClick={onClick}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      whileHover={{ scale: 1.02, y: -5 }}
    >
      <motion.div
        className="w-full h-full relative preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 60, damping: 15 }}
      >
        {/* Back of card */}
        <div className={cn(
          "absolute inset-0 backface-hidden rounded-2xl border overflow-hidden shadow-2xl flex items-center justify-center",
          isLight ? "bg-white border-gold/40" : "bg-gradient-to-br from-slate-800 to-midnight border-white/10"
        )}>
          {!isLight && <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-overlay"></div>}
          
          {isLight ? (
             <div className="text-gold-light opacity-80">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M4.9 19.1l14.2-14.2" />
                </svg>
             </div>
          ) : (
            <div className="absolute inset-2 border border-gold/30 rounded-xl flex items-center justify-center">
               <div className="w-16 h-16 border-2 border-gold/40 rotate-45 flex items-center justify-center">
                  <div className="w-8 h-8 border border-gold/60 rounded-full"></div>
               </div>
            </div>
          )}
        </div>

        {/* Front of card */}
        <div className="absolute inset-0 backface-hidden rounded-2xl border border-gold/40 overflow-hidden shadow-2xl bg-midnight rotate-y-180">
          {card && (
            <>
              <img src={card.image} alt={card.name} className="w-full h-full object-cover opacity-80" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-4 text-center">
                <h3 className="font-serif text-lg text-gold-light tracking-wide">{card.name}</h3>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};
