import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Sparkles, Moon, Sun, Heart, Focus, ShieldCheck } from 'lucide-react';

const VIBES = [
  { id: 'Tenang', icon: <Moon size={20} /> },
  { id: 'Cinta', icon: <Heart size={20} /> },
  { id: 'Fokus', icon: <Focus size={20} /> },
  { id: 'Penyembuhan', icon: <Sparkles size={20} /> },
  { id: 'Kelimpahan', icon: <Sun size={20} /> },
];

export const Onboarding = () => {
  const [step, setStep] = useState(0);
  const [vibe, setVibe] = useState('Tenang');
  const [zodiac, setZodiac] = useState('');
  const { completeOnboarding } = useApp();
  const navigate = useNavigate();

  const handleNext = () => {
    if (step < 2) setStep(step + 1);
    else {
      completeOnboarding(vibe, zodiac);
      navigate('/');
    }
  };

  const steps = [
    // Step 0: Welcome
    <motion.div key="step0" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex flex-col items-center text-center px-6">
      <div className="w-24 h-24 rounded-full bg-gold/10 flex items-center justify-center mb-8">
        <Sparkles className="text-gold-light" size={40} />
      </div>
      <h1 className="text-4xl font-serif mb-4">Pendamping tarot pribadi Anda yang elegan.</h1>
      <p className="text-ivory-muted/80 text-lg mb-12 max-w-sm">Temukan kejelasan, tetapkan niat, dan renungkan setiap hari dalam ruang yang tenang tanpa penghakiman.</p>
      <button onClick={handleNext} className="w-full max-w-xs py-4 rounded-full bg-ivory text-midnight font-medium text-lg hover:bg-gold-light transition-colors">
        Mulai Perjalanan
      </button>
    </motion.div>,

    // Step 1: Vibe
    <motion.div key="step1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex flex-col items-center text-center px-6 w-full max-w-md">
      <h2 className="text-3xl font-serif mb-2">Apa yang membawa Anda ke sini?</h2>
      <p className="text-ivory-muted/80 mb-8">Pilih energi yang ingin Anda kembangkan.</p>
      <div className="flex flex-col space-y-3 w-full mb-12">
        {VIBES.map(v => (
          <button
            key={v.id}
            onClick={() => setVibe(v.id)}
            className={`flex items-center p-4 rounded-2xl border transition-all ${vibe === v.id ? 'border-gold bg-gold/10 text-gold-light' : 'border-white/10 bg-white/5 text-ivory hover:bg-white/10'}`}
          >
            <span className="mr-4">{v.icon}</span>
            <span className="text-lg font-medium">{v.id}</span>
          </button>
        ))}
      </div>
      <button onClick={handleNext} className="w-full py-4 rounded-full bg-ivory text-midnight font-medium text-lg hover:bg-gold-light transition-colors">
        Lanjutkan
      </button>
    </motion.div>,

    // Step 2: Privacy Promise
    <motion.div key="step2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex flex-col items-center text-center px-6 w-full max-w-md">
      <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-8">
        <ShieldCheck className="text-ivory-muted" size={32} />
      </div>
      <h2 className="text-3xl font-serif mb-4">Ruang aman untuk refleksi.</h2>
      <p className="text-ivory-muted/80 mb-8 leading-relaxed">Pembacaan dan entri jurnal Anda tetap pribadi di perangkat Anda. Tarot adalah alat untuk refleksi diri dan hiburan, bukan pengganti saran profesional.</p>
      <button onClick={handleNext} className="w-full py-4 rounded-full bg-ivory text-midnight font-medium text-lg hover:bg-gold-light transition-colors">
        Saya Mengerti
      </button>
    </motion.div>
  ];

  return (
    <div className="min-h-screen bg-midnight text-ivory flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.03] mix-blend-overlay pointer-events-none"></div>
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/20 blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 w-full flex justify-center">
        <AnimatePresence mode="wait">
          {steps[step]}
        </AnimatePresence>
      </div>
    </div>
  );
};
