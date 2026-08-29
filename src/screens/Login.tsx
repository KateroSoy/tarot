import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { KeyRound, Sparkles } from 'lucide-react';

export const Login = () => {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);
  const { login } = useApp();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(code)) {
      setError(false);
      navigate('/');
    } else {
      setError(true);
      setCode('');
    }
  };

  return (
    <div className="min-h-screen bg-midnight text-ivory flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[10%] left-[-20%] w-[70%] h-[70%] rounded-full bg-indigo-900/20 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-20%] w-[60%] h-[60%] rounded-full bg-amber-900/10 blur-[120px]"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.03] mix-blend-overlay"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-sm glass-panel p-8 rounded-3xl border border-white/10 shadow-2xl relative z-10 flex flex-col items-center"
      >
        <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mb-6">
          <KeyRound className="text-gold-light" size={28} />
        </div>
        
        <h1 className="text-2xl font-serif mb-2 text-center text-gold-light">Akses Terkunci</h1>
        <p className="text-ivory-muted/70 text-center text-sm mb-8">
          Silakan masukkan kode lisensi Anda untuk melanjutkan perjalanan Anda.
        </p>

        <form onSubmit={handleLogin} className="w-full space-y-4">
          <div>
            <input
              type="text"
              value={code}
              onChange={(e) => {
                setCode(e.target.value.toUpperCase());
                setError(false);
              }}
              placeholder="TAROT-XXXX-XXXX"
              className={`w-full bg-white/5 border ${error ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-gold/50'} rounded-2xl p-4 text-center tracking-widest text-lg focus:outline-none transition-colors`}
            />
            {error && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-400 text-xs text-center mt-2">
                Kode lisensi tidak valid.
              </motion.p>
            )}
          </div>
          
          <button 
            type="submit"
            disabled={!code}
            className="w-full py-4 rounded-full bg-gold/90 text-midnight font-medium text-lg hover:bg-gold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            Buka Akses <Sparkles size={18} className="ml-2" />
          </button>
        </form>
      </motion.div>
    </div>
  );
};
