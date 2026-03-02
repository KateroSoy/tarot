import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TarotCard } from '../components/TarotCard';
import { getRandomCards } from '../data/tarot';
import { ArrowLeft, BookHeart } from 'lucide-react';

export const SpreadReading = () => {
  const { spreadId } = useParams();
  const navigate = useNavigate();
  const { addJournalEntry } = useApp();

  const cardCount = spreadId === '3-card' ? 3 : 1;
  const [step, setStep] = useState<'intent' | 'shuffle' | 'read' | 'summary'>('intent');
  const [intent, setIntent] = useState('');
  const [cards, setCards] = useState<any[]>([]);
  const [revealed, setRevealed] = useState<boolean[]>(Array(cardCount).fill(false));

  const handleStart = () => {
    setStep('shuffle');
    setTimeout(() => {
      setCards(getRandomCards(cardCount));
      setStep('read');
    }, 2000);
  };

  const toggleReveal = (index: number) => {
    const newRevealed = [...revealed];
    newRevealed[index] = true;
    setRevealed(newRevealed);

    if (newRevealed.every(r => r)) {
      setTimeout(() => setStep('summary'), 2000);
    }
  };

  const handleSave = () => {
    addJournalEntry({
      id: Date.now().toString(),
      date: new Date().toISOString(),
      type: spreadId === '3-card' ? 'Masa Lalu, Sekarang, Depan' : 'Satu Kartu',
      intent,
      cards,
      note: '',
    });
    navigate('/journal');
  };

  return (
    <div className="min-h-screen bg-midnight text-ivory relative overflow-hidden flex flex-col">
      <header className="flex items-center justify-between px-6 py-6 relative z-10">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-ivory-muted hover:text-ivory">
          <ArrowLeft size={24} />
        </button>
        <span className="text-sm font-medium tracking-widest uppercase text-gold-light">
          {spreadId === '3-card' ? 'Tebaran 3-Kartu' : 'Satu Kartu'}
        </span>
        <div className="w-10"></div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 relative z-10 pb-20">
        <AnimatePresence mode="wait">
          {step === 'intent' && (
            <motion.div key="intent" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full max-w-md">
              <h2 className="text-3xl font-serif mb-4">Tetapkan niat Anda</h2>
              <p className="text-ivory-muted/70 mb-8">Pertanyaan atau situasi apa yang ingin Anda cari panduannya?</p>
              <textarea
                value={intent}
                onChange={(e) => setIntent(e.target.value)}
                placeholder="Misal: Apa yang perlu saya ketahui tentang jalur karier saya?"
                className="w-full min-h-[120px] bg-white/5 border border-white/10 rounded-2xl p-4 text-ivory placeholder:text-ivory-muted/30 focus:outline-none focus:border-gold/50 resize-none mb-8"
              />
              <div className="flex flex-wrap gap-2 mb-12">
                {['Cinta', 'Karier', 'Pertumbuhan', 'Penyembuhan'].map(chip => (
                  <button key={chip} onClick={() => setIntent(chip)} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm hover:bg-white/10">
                    {chip}
                  </button>
                ))}
              </div>
              <button onClick={handleStart} disabled={!intent} className="w-full py-4 rounded-full bg-ivory text-midnight font-medium text-lg hover:bg-gold-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                Mulai Pembacaan
              </button>
            </motion.div>
          )}

          {step === 'shuffle' && (
            <motion.div key="shuffle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center">
              <div className="w-16 h-16 border-4 border-gold/30 border-t-gold rounded-full animate-spin mb-8"></div>
              <p className="text-lg font-serif italic text-ivory-muted">Berfokus pada niat Anda...</p>
            </motion.div>
          )}

          {step === 'read' && (
            <motion.div key="read" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center w-full">
              <p className="text-ivory-muted/70 mb-8 text-center">Ketuk setiap kartu untuk melihat</p>
              <div className={`flex ${cardCount === 3 ? 'flex-col space-y-6' : 'justify-center'} items-center w-full`}>
                {cards.map((card, i) => (
                  <div key={i} className="flex flex-col items-center">
                    {cardCount === 3 && <span className="text-xs uppercase tracking-widest text-gold-light mb-3">{i === 0 ? 'Masa Lalu' : i === 1 ? 'Sekarang' : 'Depan'}</span>}
                    <TarotCard
                      card={card}
                      isFlipped={revealed[i]}
                      onClick={() => toggleReveal(i)}
                      className={cardCount === 3 ? 'scale-75 origin-top' : ''}
                    />
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {step === 'summary' && (
            <motion.div key="summary" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md h-full flex flex-col">
              <h2 className="text-3xl font-serif mb-6 text-gold-light">Ringkasan Pembacaan</h2>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8 overflow-y-auto flex-1">
                <p className="text-sm text-ivory-muted/50 uppercase tracking-wider mb-2">Niat</p>
                <p className="text-lg italic mb-8">"{intent}"</p>

                <div className="space-y-6">
                  {cards.map((card, i) => (
                    <div key={i} className="flex items-start space-x-4">
                      <img src={card.image} alt={card.name} className="w-12 h-16 object-cover rounded shadow-md" referrerPolicy="no-referrer" />
                      <div>
                        <h4 className="font-serif text-gold-light">{cardCount === 3 ? (i === 0 ? 'Masa Lalu: ' : i === 1 ? 'Sekarang: ' : 'Masa Depan: ') : ''}{card.name}</h4>
                        <p className="text-sm text-ivory-muted/80 mt-1 leading-relaxed">{card.meaning}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button onClick={handleSave} className="w-full py-4 rounded-full bg-ivory text-midnight font-medium text-lg hover:bg-gold-light transition-colors flex items-center justify-center mt-auto">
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
