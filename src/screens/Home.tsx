import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Sparkles, Users, History, ArrowRight } from 'lucide-react';

export const Home = () => {
  const { state } = useApp();

  if (state.role === 'reader') {
    return <ReaderHome />;
  }

  return <QuerentHome />;
};

const ReaderHome = () => {
  const { state } = useApp();
  const navigate = useNavigate();

  // Get distinct clients from journal
  const clients = Array.from(new Set(
    state.journal.filter(entry => entry.clientName).map(entry => entry.clientName)
  )).slice(0, 3); // Get top 3 recent clients

  return (
    <div className="px-6 pt-16 pb-32 max-w-md mx-auto min-h-screen flex flex-col">
      <header className="mb-12">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-gold-light text-sm tracking-widest uppercase mb-2">
          Dashboard Reader
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-3xl font-serif">
          Selamat datang kembali.
        </motion.h1>
      </header>

      <div className="space-y-6 flex-1">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <button 
            onClick={() => navigate('/read')}
            className="w-full flex items-center p-6 rounded-2xl bg-gradient-to-br from-gold/20 to-gold/5 border border-gold/30 hover:border-gold/60 transition-colors group"
          >
            <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mr-4 text-gold-light group-hover:scale-110 transition-transform">
              <Sparkles size={24} />
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-serif text-xl mb-1 text-gold-light">Sesi Baru</h3>
              <p className="text-sm text-ivory-muted/70">Mulai pembacaan untuk klien</p>
            </div>
            <ArrowRight className="text-gold-light/50 group-hover:text-gold-light transition-colors" />
          </button>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-serif text-lg flex items-center">
              <Users size={18} className="mr-2 text-gold-light" />
              Klien Terkini
            </h3>
            <button onClick={() => navigate('/journal')} className="text-xs uppercase tracking-widest text-gold-light hover:text-gold transition-colors">
              Lihat Semua
            </button>
          </div>
          
          {clients.length > 0 ? (
            <div className="space-y-3">
              {clients.map((client, i) => (
                <div key={i} className="flex items-center p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="w-8 h-8 rounded-full bg-midnight-light flex items-center justify-center text-gold-light font-serif mr-3">
                    {client.charAt(0).toUpperCase()}
                  </div>
                  <span className="flex-1 font-medium">{client}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 text-ivory-muted/50 text-sm">
              Belum ada sesi klien yang tercatat.
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

const QuerentHome = () => {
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
            <div className="relative w-48 h-72 mb-12 cursor-pointer group perspective-1000" onClick={() => navigate('/daily-pull')}>
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className={`absolute inset-0 rounded-2xl border ${state.theme === 'light' ? 'bg-white border-gold/40' : 'bg-gradient-to-br from-slate-800 to-midnight border-white/10'} shadow-2xl transition-transform duration-500 group-hover:-translate-y-4 flex items-center justify-center overflow-hidden`}
                  style={{ transform: `translateY(${i * 8}px) scale(${1 - i * 0.05})`, zIndex: 10 - i }}
                >
                  {state.theme !== 'light' && <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-overlay"></div>}
                  {state.theme === 'light' ? (
                     <div className="text-gold-light opacity-80">
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M4.9 19.1l14.2-14.2" />
                        </svg>
                     </div>
                  ) : (
                    <div className="absolute inset-2 border border-gold/20 rounded-xl flex items-center justify-center">
                       <div className="w-16 h-16 border-2 border-gold/40 rotate-45 flex items-center justify-center">
                          <div className="w-8 h-8 border border-gold/60 rounded-full"></div>
                       </div>
                    </div>
                  )}
                </div>
              ))}
              <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className={`px-6 py-3 rounded-full text-sm tracking-widest uppercase border ${state.theme === 'light' ? 'bg-white/80 border-gold text-gold-dark' : 'bg-midnight/80 border-gold/30 text-gold-light'} backdrop-blur-md`}>
                  Ambil Kartu
                </span>
              </div>
            </div>
            <p className={`${state.theme === 'light' ? 'text-midnight/60' : 'text-ivory-muted/60'} text-sm text-center max-w-xs`}>
              Tarik napas. Saat Anda siap, ketuk tumpukan kartu untuk mengambil kartu harian Anda.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};
