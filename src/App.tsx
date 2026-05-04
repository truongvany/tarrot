import React, { useState, useEffect } from 'react';
import { UserCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { MAJOR_ARCANA } from './data/tarot';
import Dictionary from './components/Dictionary';
import History from './components/History';

type SpreadType = 1 | 3 | 5;

interface SpreadConfig {
  label: string;
}

const SPREADS: Record<SpreadType, SpreadConfig[]> = {
  1: [{ label: 'Tổng quan' }],
  3: [
    { label: 'Quá khứ' },
    { label: 'Hiện tại' },
    { label: 'Tương lai' }
  ],
  5: [
    { label: 'Vấn đề' },
    { label: 'Thách thức' },
    { label: 'Tiềm thức' },
    { label: 'Quá khứ' },
    { label: 'Kết quả' }
  ]
};

const TOPICS = ['Tình cảm', 'Sự nghiệp', 'Tài chính', 'Sức khỏe', 'Tổng quan'];

export default function App() {
  const [spreadType, setSpreadType] = useState<SpreadType>(3);
  const [activeTopic, setActiveTopic] = useState('Tình cảm');
  const [drawnCards, setDrawnCards] = useState<string[]>([]);
  const [flippedStates, setFlippedStates] = useState<Record<number, boolean>>({});
  const [currentView, setCurrentView] = useState<'read' | 'history' | 'dict'>('read');

  useEffect(() => {
    // Reshuffle and draw cards when spread type changes
    shuffleAndDraw(spreadType);
  }, [spreadType]);

  const shuffleAndDraw = (count: number) => {
    const shuffled = [...MAJOR_ARCANA].sort(() => 0.5 - Math.random());
    setDrawnCards(shuffled.slice(0, count).map(c => c.image));
    setFlippedStates({}); // reset all flips
  };

  const handleFlip = (index: number) => {
    if (!flippedStates[index]) {
      setFlippedStates(prev => ({ ...prev, [index]: true }));
    }
  };

  const currentSpread = SPREADS[spreadType];

  return (
    <div className="min-h-screen relative overflow-x-hidden transition-colors duration-500 font-serif">
      {/* Background FX */}
      <div className="fixed inset-0 starfield opacity-30 pointer-events-none z-0" />
      <div className="fixed inset-0 glow-overlay pointer-events-none z-0" />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-neutral-950/80 backdrop-blur-2xl border-b border-[#b89a4a]/20 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
        <div className="flex justify-between items-center px-8 h-20 w-full max-w-7xl mx-auto">
          <div className="text-2xl font-serif tracking-[0.2em] text-[#b89a4a] drop-shadow-[0_0_8px_rgba(184,154,74,0.4)]">
            ✦ Arcana
          </div>
          <div className="hidden md:flex gap-8 items-center text-sm tracking-widest uppercase">
            <button 
              onClick={() => setCurrentView('read')}
              className={`${currentView === 'read' ? 'text-[#b89a4a] border-b border-[#b89a4a] pb-1 font-bold opacity-80' : 'text-neutral-400'} transition-all duration-500 ease-in-out hover:text-yellow-200`}
            >
              Xem bài
            </button>
            <button 
              onClick={() => setCurrentView('history')}
              className={`${currentView === 'history' ? 'text-[#b89a4a] border-b border-[#b89a4a] pb-1 font-bold opacity-80' : 'text-neutral-400'} transition-all duration-500 ease-in-out hover:text-yellow-200`}
            >
              Lịch sử
            </button>
            <button 
              onClick={() => setCurrentView('dict')}
              className={`${currentView === 'dict' ? 'text-[#b89a4a] border-b border-[#b89a4a] pb-1 font-bold opacity-80' : 'text-neutral-400'} transition-all duration-500 ease-in-out hover:text-yellow-200`}
            >
              Từ điển
            </button>
          </div>
          <button className="text-neutral-400 transition-all duration-500 ease-in-out hover:text-yellow-200">
            <UserCircle className="w-6 h-6" />
          </button>
        </div>
      </nav>

      <main className="relative z-10 pt-32 pb-24 px-6 max-w-[1400px] mx-auto flex flex-col items-center">
        {currentView === 'read' && (
          <>
            {/* Header */}
            <header className="text-center mb-8 flex flex-col items-center gap-2">
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs font-medium text-primary uppercase tracking-widest border border-primary/30 rounded-full px-4 py-1.5 backdrop-blur-sm"
              >
                Major Arcana · Trải bài {spreadType} lá
              </motion.span>
              <motion.h1 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-[48px] leading-tight font-bold text-on-surface mt-4 mb-2 drop-shadow-md"
              >
                Hỏi vũ trụ một điều
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="font-sans text-lg text-on-surface-variant italic max-w-lg"
              >
                Tập trung vào câu hỏi của bạn · Rồi lật từng lá bài
              </motion.p>
            </header>

            {/* Topics */}
            <motion.section 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap justify-center gap-4 mb-8"
            >
              {TOPICS.map(topic => (
                <button
                  key={topic}
                  onClick={() => setActiveTopic(topic)}
                  className={`px-6 py-2 rounded-full border text-xs font-medium tracking-wider transition-all duration-300 ${
                    activeTopic === topic
                      ? 'border-primary text-primary bg-primary/10 scale-105'
                      : 'border-outline text-on-surface-variant hover:border-primary/50 hover:text-primary'
                  }`}
                >
                  {topic}
                </button>
              ))}
            </motion.section>

            {/* Spread Selector */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 pt-6 border-t border-primary/10 w-full max-w-2xl"
            >
              <span className="text-xs text-on-surface-variant uppercase tracking-widest font-medium">Loại trải bài:</span>
              <div className="flex gap-3">
                {([1, 3, 5] as SpreadType[]).map(num => (
                  <button
                    key={num}
                    onClick={() => setSpreadType(num)}
                    className={`px-5 py-1.5 rounded-full border text-xs font-medium transition-all ${
                      spreadType === num
                        ? 'border-primary text-primary bg-primary/10'
                        : 'border-outline text-on-surface-variant hover:border-primary/50 hover:text-primary'
                    }`}
                  >
                    {num} Lá
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Cards Spread */}
            <div className={`grid gap-6 md:gap-12 w-full mx-auto justify-items-center transition-all duration-500
              ${spreadType === 1 ? 'grid-cols-1 max-w-xs' : ''}
              ${spreadType === 3 ? 'grid-cols-1 md:grid-cols-3 md:max-w-4xl max-w-[280px]' : ''}
              ${spreadType === 5 ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 max-w-6xl' : ''}
            `}>
              <AnimatePresence mode="popLayout">
                {currentSpread.map((cardData, idx) => (
                  <motion.div 
                    key={`card-${spreadType}-${idx}`}
                    layout
                    initial={{ opacity: 0, y: 30, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="flex flex-col items-center gap-4 w-full"
                  >
                    <span className="text-xs font-medium text-on-surface-variant tracking-widest uppercase min-h-[32px] flex items-center text-center">
                      {cardData.label}
                    </span>
                    
                    <div 
                      onClick={() => handleFlip(idx)}
                      className="relative w-full max-w-[200px] aspect-[1/1.7] cursor-pointer group perspective-1000"
                    >
                      <div className={`w-full h-full relative preserve-3d transition-transform duration-[800ms] ${flippedStates[idx] ? 'rotate-y-180' : ''}`}>
                        
                        {/* Card Back */}
                        <div className="absolute inset-0 backface-hidden bg-surface-container border border-primary/30 rounded-lg shadow-[0_4px_30px_rgba(0,0,0,0.5)] flex items-center justify-center overflow-hidden transition-all group-hover:border-primary/60 group-hover:shadow-[0_0_20px_rgba(228,195,110,0.15)]">
                          <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMTgiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2U0YzM2ZSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9zdmc+')] bg-repeat"></div>
                          <span className="text-lg text-primary tracking-widest relative z-10 opacity-50 drop-shadow-md group-hover:opacity-80 transition-opacity">ARCANA</span>
                        </div>

                        {/* Card Front */}
                        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-surface border border-primary/50 rounded-lg shadow-[0_0_30px_rgba(228,195,110,0.1)] flex flex-col justify-center items-center overflow-hidden p-2">
                           <div className="w-full h-full border border-primary/20 rounded-md overflow-hidden relative">
                             {/* We use an actual image link dynamically set from drawnCards state */}
                             {drawnCards[idx] && (
                               <img 
                                  src={drawnCards[idx]} 
                                  alt="Revealed Tarot Card" 
                                  className="w-full h-full object-cover opacity-90 transition-opacity hover:opacity-100"
                                  crossOrigin="anonymous" 
                               />
                             )}
                             <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-60"></div>
                           </div>
                        </div>

                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </>
        )}
        
        {currentView === 'history' && <History />}
        {currentView === 'dict' && <Dictionary />}
      </main>

      {/* Footer */}
      <footer className="w-full py-12 mt-12 border-t border-[#b89a4a]/10 bg-neutral-950 flex flex-col items-center justify-center gap-6 px-4 relative z-10">
        <div className="text-lg text-[#b89a4a]">✦</div>
        <div className="font-sans italic text-neutral-500 text-center max-w-md text-lg">
          "The stars are but a map to the soul's deep waters." <br />
          <span className="text-sm not-italic uppercase tracking-widest mt-2 block">— Arcana Oracle</span>
        </div>
        <div className="flex gap-8 mt-4">
          <a className="text-xs text-neutral-600 hover:text-[#b89a4a] transition-colors uppercase tracking-widest font-medium" href="#privacy">Privacy</a>
          <a className="text-xs text-neutral-600 hover:text-[#b89a4a] transition-colors uppercase tracking-widest font-medium" href="#terms">Terms</a>
          <a className="text-xs text-neutral-600 hover:text-[#b89a4a] transition-colors uppercase tracking-widest font-medium" href="#contact">Contact</a>
        </div>
      </footer>
    </div>
  );
}
