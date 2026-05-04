import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MAJOR_ARCANA } from '../data/tarot';
import { Search } from 'lucide-react';

export default function Dictionary() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCards = MAJOR_ARCANA.filter(card => 
    card.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    card.meaning.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col items-center">
      <header className="text-center mb-12 flex flex-col items-center gap-2">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs font-medium text-primary uppercase tracking-widest border border-primary/30 rounded-full px-4 py-1.5 backdrop-blur-sm"
        >
          Compendium
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-[48px] leading-tight font-bold text-on-surface mt-4 mb-2 drop-shadow-md"
        >
          Từ điển Tarot
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-sans text-lg text-on-surface-variant italic max-w-lg"
        >
          Khám phá ý nghĩa của 22 lá Major Arcana
        </motion.p>
      </header>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="w-full max-w-md mx-auto mb-16 relative"
      >
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-primary">
          <Search className="h-5 w-5 opacity-70" />
        </div>
        <input 
          type="text" 
          placeholder="Tìm kiếm lá bài hoặc ý nghĩa..."
          className="w-full bg-surface-container/50 border border-outline/50 rounded-full pl-12 pr-6 py-3 font-sans text-on-surface focus:outline-none focus:border-primary/80 transition-colors"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 w-full">
        {filteredCards.map((card, idx) => (
          <motion.div 
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="flex flex-col bg-surface-container/30 border border-primary/10 rounded-xl overflow-hidden hover:border-primary/40 transition-all duration-300 group shadow-lg shadow-black/20"
          >
            <div className="relative aspect-[1/1.6] w-full overflow-hidden flex items-center justify-center p-6 pb-0">
               <img src={card.image} alt={card.name} crossOrigin="anonymous" className="h-full object-contain rounded drop-shadow-2xl group-hover:scale-[1.03] transition-transform duration-700" />
            </div>
            <div className="p-6 pt-4 flex flex-col gap-2 flex-grow">
               <div className="text-[10px] tracking-[0.2em] uppercase text-primary/70 font-semibold">{card.id === 0 ? '0' : 'I'.repeat(card.id)}</div>
               <h3 className="text-xl font-bold text-on-surface">{card.name}</h3>
               <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                 {card.meaning}
               </p>
            </div>
          </motion.div>
        ))}
      </div>
      
      {filteredCards.length === 0 && (
        <div className="text-center py-20 text-on-surface-variant font-sans">
          Không tìm thấy lá bài nào phù hợp.
        </div>
      )}
    </div>
  );
}
