import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Sparkles } from 'lucide-react';

export const Home = () => {
  const { state } = useApp();
  const navigate = useNavigate();

  const today = new Date().toISOString().split('T')[0];
  const hasPulledToday = state.lastPullDate === today;

  return (
    <div className="px-6 pt-16 pb-32 max-w-md mx-auto min-h-screen flex flex-col">
      <header className="mb-12 text-center">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-gold-light text-sm tracking-widest uppercase mb-2">
          Ritual Harian
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-3xl font-serif">
          {hasPulledToday ? "Panduan harian Anda" : "Apa yang ingin Anda perjelas hari ini?"}
        </motion.h1>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center">
        {hasPulledToday ? (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
              <Sparkles className="text-gold-light" size={32} />
            </div>
            <h2 className="text-2xl font-serif mb-2">Ritual Selesai</h2>
            <p className="text-ivory-muted/70 mb-8">Anda telah mengambil kartu untuk hari ini. Kembali besok untuk wawasan baru.</p>
            <button onClick={() => navigate('/journal')} className="px-8 py-3 rounded-full border border-white/20 text-ivory hover:bg-white/5 transition-colors">
              Lihat Jurnal
            </button>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex flex-col items-center w-full">
            {/* Abstract representation of a deck */}
            <div className="relative w-48 h-72 mb-12 cursor-pointer group" onClick={() => navigate('/daily-pull')}>
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="absolute inset-0 rounded-2xl border border-white/10 bg-gradient-to-br from-slate-800 to-midnight shadow-2xl transition-transform duration-500 group-hover:-translate-y-4"
                  style={{ transform: `translateY(${i * 8}px) scale(${1 - i * 0.05})`, zIndex: 10 - i }}
                >
                  <div className="absolute inset-2 border border-gold/20 rounded-xl"></div>
                </div>
              ))}
              <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="bg-midnight/80 backdrop-blur-md px-6 py-3 rounded-full text-sm tracking-widest uppercase text-gold-light border border-gold/30">
                  Ambil Kartu
                </span>
              </div>
            </div>
            <p className="text-ivory-muted/60 text-sm text-center max-w-xs">
              Tarik napas. Saat Anda siap, ketuk tumpukan kartu untuk mengambil kartu harian Anda.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};
