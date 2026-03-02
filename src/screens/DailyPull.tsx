import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TarotCard } from '../components/TarotCard';
import { getRandomCard } from '../data/tarot';
import { ArrowLeft, BookHeart } from 'lucide-react';

export const DailyPull = () => {
  const [step, setStep] = useState<'shuffle' | 'draw' | 'reveal' | 'journal'>('shuffle');
  const [card, setCard] = useState<any>(null);
  const [note, setNote] = useState('');
  const { recordDailyPull, addJournalEntry } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate shuffle
    const timer = setTimeout(() => {
      setCard(getRandomCard());
      setStep('draw');
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleReveal = () => {
    setStep('reveal');
    recordDailyPull();
  };

  const handleSave = () => {
    addJournalEntry({
      id: Date.now().toString(),
      date: new Date().toISOString(),
      type: 'Tarikan Harian',
      cards: [card],
      note,
    });
    navigate('/journal');
  };

  return (
    <div className="min-h-screen bg-midnight text-ivory relative overflow-hidden flex flex-col">
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-amber-900/20 blur-[120px]"></div>

      <header className="flex items-center justify-between px-6 py-6 relative z-10">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-ivory-muted hover:text-ivory">
          <ArrowLeft size={24} />
        </button>
        <span className="text-sm font-medium tracking-widest uppercase text-gold-light">Tarikan Harian</span>
        <div className="w-10"></div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 relative z-10 pb-20">
        <AnimatePresence mode="wait">
          {step === 'shuffle' && (
            <motion.div key="shuffle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center">
              <div className="w-16 h-16 border-4 border-gold/30 border-t-gold rounded-full animate-spin mb-8"></div>
              <p className="text-lg font-serif italic text-ivory-muted">Mengacak kartu...</p>
            </motion.div>
          )}

          {step === 'draw' && (
            <motion.div key="draw" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, y: -50 }} className="flex flex-col items-center">
              <TarotCard isFlipped={false} onClick={handleReveal} />
              <p className="mt-12 text-ivory-muted/80 text-center max-w-xs">
                Kartu Anda sudah siap. Ketuk untuk melihat pesannya.
              </p>
            </motion.div>
          )}

          {step === 'reveal' && (
            <motion.div key="reveal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center w-full max-w-md">
              <TarotCard card={card} isFlipped={true} className="mb-8" />
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="text-center w-full">
                <h2 className="text-3xl font-serif mb-4 text-gold-light">{card.name}</h2>
                <p className="text-lg leading-relaxed text-ivory-muted mb-8">{card.meaning}</p>
                <button onClick={() => setStep('journal')} className="w-full py-4 rounded-full bg-ivory text-midnight font-medium text-lg hover:bg-gold-light transition-colors">
                  Renungkan & Simpan
                </button>
              </motion.div>
            </motion.div>
          )}

          {step === 'journal' && (
            <motion.div key="journal" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col w-full max-w-md h-full">
              <div className="flex items-center space-x-4 mb-8 p-4 rounded-2xl bg-white/5 border border-white/10">
                <img src={card.image} alt={card.name} className="w-16 h-24 object-cover rounded-lg" referrerPolicy="no-referrer" />
                <div>
                  <h3 className="font-serif text-lg text-gold-light">{card.name}</h3>
                  <p className="text-sm text-ivory-muted/70 line-clamp-2">{card.meaning}</p>
                </div>
              </div>

              <h2 className="text-2xl font-serif mb-4">Tulis jurnal pikiran Anda</h2>
              <p className="text-ivory-muted/70 mb-6">Perhatikan apa yang menonjol—tidak ada pembacaan yang salah. Bagaimana kartu ini berhubungan dengan hari Anda?</p>

              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Tulis refleksi Anda di sini..."
                className="w-full flex-1 min-h-[200px] bg-white/5 border border-white/10 rounded-2xl p-4 text-ivory placeholder:text-ivory-muted/30 focus:outline-none focus:border-gold/50 resize-none mb-8"
              />

              <button onClick={handleSave} className="w-full py-4 rounded-full bg-ivory text-midnight font-medium text-lg hover:bg-gold-light transition-colors flex items-center justify-center">
                <BookHeart className="mr-2" size={20} />
                Simpan ke Jurnal
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};
