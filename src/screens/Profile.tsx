import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Settings, Bell, Shield, Star, ChevronRight, LogOut } from 'lucide-react';

export const Profile = () => {
  const { state, toggleTheme, logout } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="px-6 pt-16 pb-32 max-w-md mx-auto">
      <header className="mb-10">
        <h1 className="text-3xl font-serif mb-2">Profil</h1>
        <p className="text-ivory-muted/70">Kelola latihan Anda.</p>
      </header>

      {!state.hasLifetimeAccess && (
        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          onClick={() => navigate('/paywall')}
          className="mb-8 p-6 rounded-2xl bg-gradient-to-br from-gold-dark/20 to-midnight border border-gold/30 cursor-pointer hover:border-gold/50 transition-colors relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-2xl group-hover:bg-gold/20 transition-colors"></div>
          <div className="relative z-10">
            <div className="flex items-center mb-2">
              <Star className="text-gold-light mr-2" size={20} fill="currentColor" />
              <h2 className="text-xl font-serif text-gold-light">Akses Seumur Hidup</h2>
            </div>
            <p className="text-sm text-ivory-muted/80 mb-4">Buka semua tebaran, tumpukan kartu, dan riwayat jurnal tak terbatas selamanya.</p>
            <span className="text-xs font-medium tracking-wider uppercase bg-gold text-midnight px-4 py-2 rounded-full inline-block">Pelajari Lebih Lanjut</span>
          </div>
        </motion.div>
      )}

      <div className="space-y-2">
        <p className="text-xs font-medium tracking-widest uppercase text-ivory-muted/50 ml-2 mb-4 mt-8">Preferensi</p>

        <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
          <MenuItem icon={<Bell size={20} />} label="Pengingat Harian" value="08:00" />
          <div className="h-px bg-white/5 ml-12"></div>
          <MenuItem 
            icon={<Settings size={20} />} 
            label="Tema Aplikasi" 
            value={state.theme === 'dark' ? 'Mistik Gelap' : 'Langit Cerah'} 
            onClick={toggleTheme}
          />
          <div className="h-px bg-white/5 ml-12"></div>
          <MenuItem icon={<Shield size={20} />} label="Privasi & Data" />
          <div className="h-px bg-white/5 ml-12"></div>
          <MenuItem 
            icon={<LogOut size={20} className="text-red-400" />} 
            label="Kunci Aplikasi (Keluar)" 
            onClick={handleLogout}
          />
        </div>
      </div>

      <div className="mt-12 text-center">
        <p className="text-xs text-ivory-muted/30">Tarot App v1.0.0</p>
      </div>
    </div>
  );
};

const MenuItem = ({ icon, label, value, onClick }: { icon: React.ReactNode, label: string, value?: string, onClick?: () => void }) => (
  <div className="flex items-center justify-between p-4 hover:bg-white/5 cursor-pointer transition-colors" onClick={onClick}>
    <div className="flex items-center text-ivory">
      <span className="text-ivory-muted mr-4">{icon}</span>
      <span className="font-medium">{label}</span>
    </div>
    <div className="flex items-center">
      {value && <span className="text-sm text-ivory-muted/60 mr-2">{value}</span>}
      <ChevronRight size={16} className="text-ivory-muted/40" />
    </div>
  </div>
);
