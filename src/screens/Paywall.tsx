import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { X, Check, Star, Infinity, BookOpen, History } from 'lucide-react';

export const Paywall = () => {
  const { unlockLifetime } = useApp();
  const navigate = useNavigate();

  const handlePurchase = () => {
    unlockLifetime();
    navigate(-1);
  };

  const benefits = [
    { icon: <Infinity size={20} />, text: "Pembacaan tak terbatas & tebaran lanjutan" },
    { icon: <BookOpen size={20} />, text: "Perpustakaan kartu lengkap + makna mendalam" },
    { icon: <History size={20} />, text: "Riwayat jurnal lengkap & pencarian" },
    { icon: <Star size={20} />, text: "Wawasan pribadi & pelacakan beruntun" },
  ];

  return (
    <div className="min-h-screen bg-midnight text-ivory relative overflow-hidden flex flex-col">
      {/* Premium Background */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.05] mix-blend-overlay"></div>
      <div className="absolute top-[-30%] left-[-20%] w-[70%] h-[70%] rounded-full bg-gold-dark/20 blur-[120px]"></div>
      <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] rounded-full bg-indigo-900/20 blur-[120px]"></div>

      <header className="flex justify-end p-6 relative z-10">
        <button onClick={() => navigate(-1)} className="p-2 rounded-full bg-white/10 text-ivory hover:bg-white/20 transition-colors">
          <X size={20} />
        </button>
      </header>

      <main className="flex-1 flex flex-col px-6 relative z-10 max-w-md mx-auto w-full">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-3 bg-gold/10 rounded-2xl mb-6 border border-gold/20">
            <Star className="text-gold-light" size={32} fill="currentColor" />
          </div>
          <h1 className="text-4xl font-serif mb-4 text-gold-light">Buka Akses Seumur Hidup</h1>
          <p className="text-lg text-ivory-muted/80">Semua tumpukan kartu. Semua tebaran. Pembacaan & riwayat jurnal tak terbatas. Selamanya.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white/5 border border-white/10 rounded-3xl p-6 mb-8 backdrop-blur-md">
          <div className="space-y-4">
            {benefits.map((b, i) => (
              <div key={i} className="flex items-start">
                <div className="text-gold mr-4 mt-0.5">{b.icon}</div>
                <p className="text-ivory-muted">{b.text}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-auto pb-12">
          <div className="text-center mb-6">
            <p className="text-3xl font-serif mb-1">Rp 750.000</p>
            <p className="text-sm text-ivory-muted/60 uppercase tracking-widest">Pembayaran sekali saja</p>
          </div>

          <button onClick={handlePurchase} className="w-full py-4 rounded-full bg-gradient-to-r from-gold-dark to-gold text-midnight font-bold text-lg shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:shadow-[0_0_40px_rgba(212,175,55,0.5)] transition-all transform hover:scale-[1.02]">
            Dapatkan Akses Seumur Hidup
          </button>

          <div className="mt-6 flex justify-center space-x-4 text-xs text-ivory-muted/40">
            <button>Pulihkan Pembelian</button>
            <span>•</span>
            <button>Ketentuan</button>
            <span>•</span>
            <button>Privasi</button>
          </div>
        </motion.div>
      </main>
    </div>
  );
};
