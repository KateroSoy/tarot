import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TarotCard } from '../components/TarotCard';
import { getRandomCards } from '../data/tarot';
import { User, Settings2, Shuffle, Layers, Sun, Moon, ArrowRight, BookHeart } from 'lucide-react';

export const SpreadReading = () => {
  const { spreadId } = useParams();
  const navigate = useNavigate();
  const { state, toggleTheme, addJournalEntry } = useApp();

  const isLight = state.theme === 'light';
  const isReader = state.role === 'reader';
  
  // Hardcoded to 5 cards for the visual layout to match the design perfectly
  const cardCount = 5;
  const [step, setStep] = useState<'intent' | 'board' | 'summary'>('intent');
  
  const [clientName, setClientName] = useState('');
  const [intent, setIntent] = useState('');
  const [note, setNote] = useState('');
  
  const [cards, setCards] = useState<any[]>([]);
  const [revealed, setRevealed] = useState<boolean[]>(Array(cardCount).fill(false));
  const [drawn, setDrawn] = useState(false);

  const handleStartBoard = () => {
    setCards(getRandomCards(cardCount));
    setStep('board');
  };

  const handleDraw = () => {
    setDrawn(true);
  };

  const toggleReveal = (index: number) => {
    if (!drawn) return;
    const newRevealed = [...revealed];
    newRevealed[index] = true;
    setRevealed(newRevealed);
  };

  const handleFinishBoard = () => {
    setStep('summary');
  };

  const handleSave = () => {
    addJournalEntry({
      id: Date.now().toString(),
      date: new Date().toISOString(),
      type: spreadId === '3-card' ? 'Masa Lalu, Sekarang, Depan' : (spreadId === 'celtic-cross' ? 'Salib Celtic' : (spreadId === 'relationship' ? 'Dinamika Hubungan' : 'Tebaran 5 Kartu')),
      clientName: isReader ? clientName : undefined,
      intent,
      cards,
      note,
    });
    navigate('/journal');
  };

  const getCardPosition = (index: number) => {
    switch (index) {
      case 0: return { y: -160, x: 0 }; // Top
      case 1: return { y: 0, x: -110 }; // Left
      case 2: return { y: 160, x: 0 };  // Bottom
      case 3: return { y: 0, x: 110 };  // Right
      case 4: return { y: 0, x: 0 };    // Center
      default: return { y: 0, x: 0 };
    }
  };

  return (
    <div className={`min-h-screen relative overflow-hidden flex flex-col font-sans ${isLight ? 'text-midnight' : 'bg-midnight text-ivory'}`}>
      {!isLight && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/20 blur-[120px]"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-amber-900/10 blur-[120px]"></div>
        </div>
      )}

      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 relative z-50 glass-panel mx-4 mt-4 rounded-full border border-white/20 shadow-lg">
        <button onClick={() => navigate(-1)} className="w-8 h-8 rounded-full flex items-center justify-center text-gold-light hover:bg-gold/10 transition-colors">
          <ArrowRight size={20} className="rotate-180" />
        </button>
        <h1 className="text-2xl font-serif tracking-widest text-gold-light" style={{ textShadow: '0 0 10px rgba(212, 175, 55, 0.5)' }}>
          TAROT APP
        </h1>
        <button onClick={() => navigate('/profile')} className="w-8 h-8 rounded-full border-2 border-gold/50 flex items-center justify-center text-gold-light hover:bg-gold/10 transition-colors">
          <User size={16} />
        </button>
      </header>

      <main className="flex-1 relative z-10 flex flex-col items-center justify-center px-6 pb-12">
        <AnimatePresence mode="wait">
          
          {step === 'intent' && (
            <motion.div key="intent" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full max-w-md mt-12">
              <h2 className="text-3xl font-serif mb-4 text-center">{isReader ? 'Mulai Sesi Klien' : 'Tetapkan Niat Anda'}</h2>
              <p className={`mb-8 text-center ${isLight ? 'text-midnight/70' : 'text-ivory-muted/70'}`}>
                {isReader ? 'Masukkan detail klien untuk memulai pembacaan.' : 'Pertanyaan atau situasi apa yang ingin Anda cari panduannya?'}
              </p>

              {isReader && (
                <div className="mb-4">
                  <label className={`block text-sm mb-2 ${isLight ? 'text-midnight/80' : 'text-ivory-muted'}`}>Nama Klien</label>
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Masukkan nama klien"
                    className={`w-full bg-white/10 border ${isLight ? 'border-midnight/20 text-midnight placeholder:text-midnight/40' : 'border-white/10 text-ivory placeholder:text-ivory-muted/30'} rounded-2xl p-4 focus:outline-none focus:border-gold/50`}
                  />
                </div>
              )}

              <div className="mb-8">
                <label className={`block text-sm mb-2 ${isLight ? 'text-midnight/80' : 'text-ivory-muted'}`}>{isReader ? 'Pertanyaan Klien' : 'Pertanyaan Anda'}</label>
                <textarea
                  value={intent}
                  onChange={(e) => setIntent(e.target.value)}
                  placeholder="Misal: Apa yang perlu saya ketahui tentang jalur karier saya?"
                  className={`w-full min-h-[120px] bg-white/10 border ${isLight ? 'border-midnight/20 text-midnight placeholder:text-midnight/40' : 'border-white/10 text-ivory placeholder:text-ivory-muted/30'} rounded-2xl p-4 focus:outline-none focus:border-gold/50 resize-none`}
                />
              </div>
              
              {!isReader && (
                <div className="flex flex-wrap justify-center gap-2 mb-12">
                  {['Cinta', 'Karier', 'Pertumbuhan', 'Penyembuhan'].map(chip => (
                    <button key={chip} onClick={() => setIntent(chip)} className={`px-4 py-2 rounded-full border text-sm transition-colors ${isLight ? 'border-midnight/10 bg-white/20 hover:bg-white/40' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}>
                      {chip}
                    </button>
                  ))}
                </div>
              )}

              <button 
                onClick={handleStartBoard} 
                disabled={(isReader && !clientName) || !intent} 
                className="w-full py-4 rounded-full bg-gold/90 text-midnight font-medium text-lg hover:bg-gold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Mulai Pembacaan
              </button>
            </motion.div>
          )}

          {step === 'board' && (
            <motion.div key="board" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 flex flex-col w-full h-full relative">
              
              {/* Sidebars for Board view only */}
              <div className="absolute left-[-24px] top-1/2 -translate-y-1/2 z-40">
                <button className={`glass-panel py-6 px-2 rounded-r-2xl border ${isLight ? 'border-midnight/10' : 'border-white/20'} border-l-0 flex flex-col items-center space-y-4 text-gold-dark hover:text-gold transition-colors`}>
                  <ArrowRight size={16} className="rotate-180" />
                  <span style={{ writingMode: 'vertical-rl' }} className="text-sm tracking-widest uppercase font-medium rotate-180">Guidebook</span>
                  <div className="w-4 h-px bg-gold/30 my-2"></div>
                </button>
              </div>

              <div className="absolute right-[-24px] top-1/2 -translate-y-1/2 z-40">
                <div className={`glass-panel py-4 px-2 rounded-l-full border ${isLight ? 'border-midnight/10' : 'border-white/20'} border-r-0 flex flex-col items-center space-y-6 text-gold-dark`}>
                  <button className="hover:text-gold transition-colors"><Settings2 size={20} /></button>
                  <button className="hover:text-gold transition-colors"><Shuffle size={20} /></button>
                  <button className="hover:text-gold transition-colors"><Layers size={20} /></button>
                  <div className="w-6 h-px bg-gold/30"></div>
                  <button onClick={toggleTheme} className="hover:text-gold transition-colors">
                    {isLight ? <Moon size={20} /> : <Sun size={20} />}
                  </button>
                </div>
              </div>

              {/* Main Board */}
              <div className="flex-1 relative z-10 flex items-center justify-center pt-20">
                <div className="relative w-[300px] h-[450px]">
                  {cards.map((card, i) => {
                    const pos = getCardPosition(i);
                    return (
                      <motion.div
                        key={i}
                        className="absolute left-1/2 top-1/2 -ml-12 -mt-20"
                        initial={drawn ? { x: pos.x, y: pos.y, scale: 1, opacity: 1 } : { x: 0, y: 150, scale: 0.8, opacity: 0 }}
                        animate={drawn ? { x: pos.x, y: pos.y, scale: 1, opacity: 1 } : { x: 0, y: 150, scale: 0.8, opacity: 0 }}
                        transition={{ duration: 0.8, delay: drawn ? i * 0.1 : 0, type: 'spring', stiffness: 50 }}
                      >
                        <div className="relative">
                          <div className="absolute inset-0 bg-gold/20 blur-xl rounded-xl"></div>
                          <TarotCard card={card} isFlipped={revealed[i]} onClick={() => toggleReveal(i)} className="w-24 h-40 shadow-2xl relative z-10" />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Deck & Button */}
              <div className="relative z-20 mt-auto pt-4 flex flex-col items-center">
                <div className="relative w-64 h-24 mb-6 perspective-1000">
                  {[...Array(21)].map((_, i) => {
                    const angle = -30 + (i * 3);
                    const yOffset = Math.abs(i - 10) * 1.5;
                    return (
                      <div
                        key={i}
                        className={`absolute bottom-0 left-1/2 -ml-8 w-16 h-28 rounded-md border ${isLight ? 'bg-white border-gold/30' : 'bg-midnight border-gold/30'} shadow-md flex items-center justify-center`}
                        style={{ transformOrigin: 'bottom center', transform: `rotate(${angle}deg) translateY(${yOffset}px)`, zIndex: i }}
                      >
                         <div className="w-full h-full border border-gold/20 m-1 rounded-sm opacity-50 flex items-center justify-center">
                            <div className="w-1/2 h-px bg-gold/40"></div>
                         </div>
                      </div>
                    );
                  })}
                </div>

                {!drawn ? (
                  <button onClick={handleDraw} className="glass-panel px-8 py-3 rounded-full border border-white/30 text-gold-dark font-medium text-lg hover:bg-white/10 transition-colors shadow-lg" style={{ textShadow: '0 0 10px rgba(255,255,255,0.5)' }}>
                    Draw Cards
                  </button>
                ) : (
                  <button onClick={handleFinishBoard} disabled={!revealed.every(r => r)} className="glass-panel px-8 py-3 rounded-full border border-white/30 text-gold-dark font-medium text-lg hover:bg-white/10 transition-colors shadow-lg disabled:opacity-50">
                    Selesai & Catat
                  </button>
                )}
              </div>
            </motion.div>
          )}

          {step === 'summary' && (
            <motion.div key="summary" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md h-full flex flex-col mt-8">
              <h2 className="text-3xl font-serif mb-6 text-gold-light text-center">Ringkasan Pembacaan</h2>
              
              <div className={`glass-panel border ${isLight ? 'border-midnight/10' : 'border-white/10'} rounded-2xl p-6 mb-8 overflow-y-auto max-h-[60vh]`}>
                {isReader && (
                  <div className="mb-4">
                    <p className="text-sm uppercase tracking-wider text-gold-light">Klien</p>
                    <p className={`font-serif text-lg ${isLight ? 'text-midnight' : 'text-ivory'}`}>{clientName}</p>
                  </div>
                )}
                <p className="text-sm uppercase tracking-wider text-gold-light mb-2">Pertanyaan / Niat</p>
                <p className={`text-lg italic mb-8 ${isLight ? 'text-midnight/80' : 'text-ivory'}`}>"{intent}"</p>

                <div className="space-y-6 mb-8">
                  {cards.map((card, i) => (
                    <div key={i} className="flex items-start space-x-4">
                      <img src={card.image} alt={card.name} className="w-12 h-16 object-cover rounded shadow-md" referrerPolicy="no-referrer" />
                      <div>
                        <h4 className="font-serif text-gold-light">{card.name}</h4>
                        <p className={`text-sm mt-1 leading-relaxed ${isLight ? 'text-midnight/70' : 'text-ivory-muted/80'}`}>{card.meaning}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mb-4">
                  <label className={`block text-sm uppercase tracking-wider text-gold-light mb-2`}>{isReader ? 'Catatan & Interpretasi Klien' : 'Refleksi Anda'}</label>
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={isReader ? "Tuliskan panduan yang Anda berikan kepada klien..." : "Bagaimana bacaan ini beresonansi dengan Anda?"}
                    className={`w-full min-h-[120px] bg-white/10 border ${isLight ? 'border-midnight/20 text-midnight placeholder:text-midnight/40' : 'border-white/10 text-ivory placeholder:text-ivory-muted/30'} rounded-2xl p-4 focus:outline-none focus:border-gold/50 resize-none`}
                  />
                </div>
              </div>

              <button onClick={handleSave} className="w-full py-4 rounded-full bg-gold/90 text-midnight font-medium text-lg hover:bg-gold transition-colors flex items-center justify-center mt-auto">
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
