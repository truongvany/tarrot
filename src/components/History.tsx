import React from 'react';
import { motion } from 'motion/react';
import { Clock } from 'lucide-react';

export default function History() {
  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
      <header className="text-center mb-12 flex flex-col items-center gap-2">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs font-medium text-primary uppercase tracking-widest border border-primary/30 rounded-full px-4 py-1.5 backdrop-blur-sm"
        >
          Archives
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-[48px] leading-tight font-bold text-on-surface mt-4 mb-2 drop-shadow-md"
        >
          Lịch sử trải bài
        </motion.h1>
      </header>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="w-full bg-surface-container/30 border border-primary/20 rounded-2xl p-12 flex flex-col items-center justify-center text-center gap-4 shadow-xl"
      >
        <div className="w-20 h-20 rounded-full border border-primary/30 bg-surface flex items-center justify-center text-primary mb-2 shadow-[0_0_20px_rgba(228,195,110,0.1)]">
          <Clock className="w-8 h-8 opacity-80" />
        </div>
        <h3 className="text-2xl font-bold text-on-surface">Vũ trụ đang ghi nhớ...</h3>
        <p className="font-sans text-on-surface-variant max-w-md">
          Những trải bài của bạn sẽ được lưu lại ở đây để bạn có chiêm nghiệm lại những thông điệp mà vũ trụ đã gửi gắm. Hiện tại chưa có dữ liệu.
        </p>
      </motion.div>
    </div>
  );
}
