import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function TimelineImmersiveViewer({ memories, initialIndex, isOpen, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex, isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
        if (e.key === 'ArrowRight') handleNext();
        if (e.key === 'ArrowLeft') handlePrev();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen]);

  if (!isOpen || !memories || memories.length === 0) return null;

  const currentMemory = memories[currentIndex];

  const handleNext = () => {
    if (currentIndex < memories.length - 1) {
      setDirection(1);
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex(prev => prev - 1);
    }
  };

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95
    })
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[99999] bg-black/95 flex items-center justify-center backdrop-blur-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Top Bar */}
        <div className="absolute top-0 inset-x-0 h-20 flex items-center justify-between px-6 z-50 bg-gradient-to-b from-black/80 to-transparent">
          <div className="text-white/80 font-sans text-sm tracking-widest uppercase">
            {currentIndex + 1} / {memories.length}
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Buttons (Desktop mostly) */}
        {currentIndex > 0 && (
          <button 
            onClick={handlePrev}
            className="hidden md:flex absolute left-8 top-1/2 -translate-y-1/2 z-50 w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 items-center justify-center text-white transition-colors border border-white/10"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
        )}
        
        {currentIndex < memories.length - 1 && (
          <button 
            onClick={handleNext}
            className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 z-50 w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 items-center justify-center text-white transition-colors border border-white/10"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        )}

        {/* Main Content Area */}
        <div className="w-full h-full md:w-[450px] md:h-[800px] max-h-screen relative overflow-hidden flex flex-col justify-end">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={(e, { offset, velocity }) => {
                const swipe = Math.abs(offset.x) * velocity.x;
                if (swipe < -10000) handleNext();
                else if (swipe > 10000) handlePrev();
              }}
              className="absolute inset-0 w-full h-full flex flex-col"
            >
              {currentMemory?.image_url ? (
                <img 
                  src={currentMemory.image_url} 
                  alt={currentMemory?.title || "Memória"}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-romantic-wine to-romantic-rose flex items-center justify-center">
                  <span className="text-white/50 font-serif italic text-xl">Nenhuma imagem</span>
                </div>
              )}

              {/* Text Content Overlay */}
              <div className="absolute inset-x-0 bottom-0 pt-32 pb-12 px-6 bg-gradient-to-t from-black via-black/80 to-transparent">
                <div className="flex flex-col text-white">
                  {currentMemory?.memory_date && (
                    <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] md:text-xs font-medium tracking-widest uppercase mb-4 border border-white/20 self-start">
                      {format(new Date(currentMemory.memory_date), "dd MMM yyyy", { locale: ptBR })}
                    </span>
                  )}
                  <h3 className="text-3xl md:text-4xl font-serif mb-3 leading-tight drop-shadow-md">
                    {currentMemory?.title || "Momento"}
                  </h3>
                  {currentMemory?.description && (
                    <p className="text-sm md:text-base text-white/90 font-sans font-light drop-shadow-md leading-relaxed overflow-y-auto max-h-[30vh] pr-2 scrollbar-hide">
                      {currentMemory.description}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile Swipe Hints (optional/subtle) */}
        <div className="absolute bottom-4 inset-x-0 flex justify-center gap-2 z-50 md:hidden">
          {memories.map((_, idx) => (
            <div 
              key={idx} 
              className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-6 bg-white' : 'w-1.5 bg-white/30'}`}
            />
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
