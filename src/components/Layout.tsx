import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { Home, BookOpen, Book, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Layout = () => {
  const { state } = useApp();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!state.hasCompletedOnboarding || !state.role) {
      navigate('/onboarding');
    }
  }, [state.hasCompletedOnboarding, state.role, navigate]);

  const isLight = state.theme === 'light';

  return (
    <div className={`min-h-screen flex flex-col font-sans relative overflow-hidden ${isLight ? 'text-midnight bg-transparent' : 'bg-midnight text-ivory'}`}>
      {/* Ambient background glow */}
      {state.theme === 'dark' && (
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/20 blur-[120px]"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-amber-900/10 blur-[120px]"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.03] mix-blend-overlay"></div>
        </div>
      )}

      <main className="flex-1 overflow-y-auto pb-24 relative z-10">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-50 glass-panel border-t border-white/5 pb-safe">
        <div className="flex justify-around items-center h-20 px-6 max-w-md mx-auto">
          <NavItem to="/" icon={<Home size={24} />} label="Ritual" isLight={isLight} />
          <NavItem to="/read" icon={<BookOpen size={24} />} label="Baca" isLight={isLight} />
          <NavItem to="/journal" icon={<Book size={24} />} label="Jurnal" isLight={isLight} />
          <NavItem to="/profile" icon={<User size={24} />} label="Profil" isLight={isLight} />
        </div>
      </nav>
    </div>
  );
};

const NavItem = ({ to, icon, label, isLight }: { to: string; icon: React.ReactNode; label: string; isLight?: boolean }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex flex-col items-center justify-center w-16 h-full space-y-1 transition-colors duration-300 ${isActive ? (isLight ? 'text-gold-dark' : 'text-gold-light') : (isLight ? 'text-midnight/50 hover:text-midnight' : 'text-ivory-muted/50 hover:text-ivory-muted')
      }`
    }
  >
    {icon}
    <span className="text-[10px] font-medium tracking-wider uppercase">{label}</span>
  </NavLink>
);
