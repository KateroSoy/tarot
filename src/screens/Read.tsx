import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Lock, Layers, LayoutGrid } from 'lucide-react';

const SPREADS = [
  { id: '1-card', name: 'Satu Kartu', desc: 'Kejelasan cepat untuk pertanyaan tunggal.', icon: <Layers size={24} />, locked: false },
  { id: '3-card', name: 'Masa Lalu, Sekarang, Depan', desc: 'Pahami alur suatu situasi.', icon: <LayoutGrid size={24} />, locked: false },
  { id: 'celtic-cross', name: 'Salib Celtic', desc: 'Pendalaman situasi yang kompleks.', icon: <LayoutGrid size={24} />, locked: true },
  { id: 'relationship', name: 'Dinamika Hubungan', desc: 'Jelajahi hubungan antara dua orang.', icon: <Layers size={24} />, locked: true },
];

export const Read = () => {
  const { state } = useApp();
  const navigate = useNavigate();

  const handleSelectSpread = (spread: any) => {
    if (spread.locked && !state.hasLifetimeAccess) {
      navigate('/paywall');
    } else {
      navigate(`/read/${spread.id}`);
    }
  };

  return (
    <div className="px-6 pt-16 pb-32 max-w-md mx-auto">
      <header className="mb-10">
        <h1 className="text-3xl font-serif mb-2">Tebaran</h1>
        <p className="text-ivory-muted/70">Pilih tata letak untuk pembacaan Anda.</p>
      </header>

      <div className="space-y-4">
        {SPREADS.map((spread, i) => (
          <motion.div
            key={spread.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => handleSelectSpread(spread)}
            className="p-5 rounded-2xl bg-white/5 border border-white/10 flex items-center cursor-pointer hover:bg-white/10 transition-colors relative overflow-hidden group"
          >
            <div className="w-12 h-12 rounded-full bg-midnight-light flex items-center justify-center mr-4 text-gold-light">
              {spread.icon}
            </div>
            <div className="flex-1">
              <h3 className="font-serif text-lg mb-1 flex items-center">
                {spread.name}
                {spread.locked && !state.hasLifetimeAccess && (
                  <Lock size={14} className="ml-2 text-ivory-muted/50" />
                )}
              </h3>
              <p className="text-sm text-ivory-muted/60">{spread.desc}</p>
            </div>
            {spread.locked && !state.hasLifetimeAccess && (
              <div className="absolute inset-0 bg-midnight/40 backdrop-blur-[1px] flex items-center justify-end pr-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-xs font-medium tracking-wider uppercase bg-gold text-midnight px-3 py-1 rounded-full">Buka</span>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};
