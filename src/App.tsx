import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Crown, BookType, Swords } from 'lucide-react';
import WorldviewPage from './components/WorldviewPage';
import CharacterPage from './components/CharacterPage';

export default function App() {
  const [activeTab, setActiveTab] = useState(0);

  const navItems = [
    { icon: BookOpen, label: '세계관', id: 0 },
    { icon: Crown, label: '체칠리오', id: 1 },
    { icon: BookType, label: '루치아노', id: 2 },
    { icon: Swords, label: '이냐치오', id: 3 },
  ];

  return (
    <div className="min-h-screen w-full bg-brand-bg text-brand-silver font-sans pb-20 overflow-x-hidden selection:bg-brand-red/30">
      <AnimatePresence mode="wait">
        <motion.main
          key={activeTab}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="w-full h-full"
        >
          {activeTab === 0 ? (
            <WorldviewPage />
          ) : (
            <CharacterPage characterId={activeTab} />
          )}
        </motion.main>
      </AnimatePresence>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full bg-[#141414]/95 backdrop-blur-md border-t border-brand-red z-50 h-[80px]">
        <div className="max-w-2xl mx-auto flex justify-around items-center px-4 h-full">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const labels = ['World', 'Cecilio', 'Luciano', 'Ignazio'];
            const initials = ['W', 'C', 'L', 'I'];
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center w-20 h-full transition-all duration-300 ${
                  isActive ? 'text-brand-red opacity-100' : 'text-brand-silver opacity-50 hover:opacity-80'
                }`}
              >
                <div className="w-6 h-6 border border-current flex items-center justify-center text-[11px] font-serif mb-1.5">
                  {initials[item.id]}
                </div>
                <span className="text-[10px] uppercase tracking-[1px] font-bold">{labels[item.id]}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
