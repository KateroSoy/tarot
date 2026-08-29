import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Book, Calendar, User } from 'lucide-react';

export const Journal = () => {
  const { state } = useApp();

  if (state.role === 'reader') {
    return <ReaderJournal />;
  }
  return <QuerentJournal />;
};

const ReaderJournal = () => {
  const { state } = useApp();

  return (
    <div className="px-6 pt-16 pb-32 max-w-md mx-auto min-h-screen flex flex-col">
      <header className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-serif mb-2">Log Klien</h1>
          <p className="text-ivory-muted/70">Riwayat pembacaan untuk klien Anda.</p>
        </div>
      </header>

      {state.journal.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center opacity-50">
          <Book size={48} className="mb-4 text-ivory-muted" />
          <p className="text-lg font-serif mb-2">Log Anda kosong</p>
          <p className="text-sm max-w-[200px]">Lakukan pembacaan untuk klien untuk menyimpan entri.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {state.journal.map((entry, i) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-5 rounded-2xl bg-white/5 border border-white/10"
            >
              <div className="flex justify-between items-start mb-4 pb-4 border-b border-white/5">
                <div>
                  <div className="flex items-center text-gold-light mb-1">
                    <User size={14} className="mr-2" />
                    <span className="font-serif text-lg">{entry.clientName || 'Klien Tanpa Nama'}</span>
                  </div>
                  <span className="text-[10px] font-medium tracking-wider uppercase text-ivory-muted/70">{entry.type}</span>
                </div>
                <span className="text-xs text-ivory-muted/50 flex items-center">
                  <Calendar size={12} className="mr-1" />
                  {new Date(entry.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                </span>
              </div>

              {entry.intent && (
                <p className="text-sm italic text-ivory-muted/80 mb-4">"{entry.intent}"</p>
              )}

              <div className="flex space-x-3 mb-4 overflow-x-auto pb-2">
                {entry.cards.map((card: any, j: number) => (
                  <div key={j} className="flex-shrink-0 w-16">
                    <img src={card.image} alt={card.name} className="w-16 h-24 object-cover rounded-md shadow-sm mb-1" referrerPolicy="no-referrer" />
                    <p className="text-[10px] text-center text-ivory-muted truncate">{card.name}</p>
                  </div>
                ))}
              </div>

              {entry.note && (
                <p className="text-sm text-ivory-muted leading-relaxed bg-midnight-light/50 p-3 rounded-xl">
                  {entry.note}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

const QuerentJournal = () => {
  const { state } = useApp();

  return (
    <div className="px-6 pt-16 pb-32 max-w-md mx-auto min-h-screen flex flex-col">
      <header className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-serif mb-2">Jurnal</h1>
          <p className="text-ivory-muted/70">Pembacaan dan refleksi masa lalu Anda.</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-serif text-gold-light">{state.streak}</p>
          <p className="text-[10px] uppercase tracking-widest text-ivory-muted/50">Beruntun Hari</p>
        </div>
      </header>

      {state.journal.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center opacity-50">
          <Book size={48} className="mb-4 text-ivory-muted" />
          <p className="text-lg font-serif mb-2">Jurnal Anda kosong</p>
          <p className="text-sm max-w-[200px]">Lakukan pembacaan untuk menyimpan entri pertama Anda.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {state.journal.map((entry, i) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-5 rounded-2xl bg-white/5 border border-white/10"
            >
              <div className="flex justify-between items-center mb-4 pb-4 border-b border-white/5">
                <span className="text-sm font-medium tracking-wider uppercase text-gold-light">{entry.type}</span>
                <span className="text-xs text-ivory-muted/50 flex items-center">
                  <Calendar size={12} className="mr-1" />
                  {new Date(entry.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                </span>
              </div>

              {entry.intent && (
                <p className="text-sm italic text-ivory-muted/80 mb-4">"{entry.intent}"</p>
              )}

              <div className="flex space-x-3 mb-4 overflow-x-auto pb-2">
                {entry.cards.map((card: any, j: number) => (
                  <div key={j} className="flex-shrink-0 w-16">
                    <img src={card.image} alt={card.name} className="w-16 h-24 object-cover rounded-md shadow-sm mb-1" referrerPolicy="no-referrer" />
                    <p className="text-[10px] text-center text-ivory-muted truncate">{card.name}</p>
                  </div>
                ))}
              </div>

              {entry.note && (
                <p className="text-sm text-ivory-muted leading-relaxed bg-midnight-light/50 p-3 rounded-xl">
                  {entry.note}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
