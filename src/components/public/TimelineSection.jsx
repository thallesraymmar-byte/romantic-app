import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import TimelineImmersiveViewer from './TimelineImmersiveViewer';

export default function TimelineSection({ memories }) {
  const scrollRef = useRef(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const [selectedMemoryIndex, setSelectedMemoryIndex] = useState(0);

  if (!memories || memories.length === 0) return null;

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const openImmersiveViewer = (index) => {
    setSelectedMemoryIndex(index);
    setIsViewerOpen(true);
  };

  return (
    <section className="py-24 max-w-6xl mx-auto relative overflow-hidden">
      <motion.div 
        className="text-center px-6 mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="font-sans tracking-widest text-xs uppercase text-theme-muted block mb-2">
          Nossa Trajetória
        </span>
        <h2 className="text-4xl md:text-5xl font-serif text-theme-heading">
          Nossos Momentos
        </h2>
      </motion.div>

      <div className="relative group px-4 md:px-12">
        {/* Navigation Buttons */}
        <button 
          onClick={() => scroll('left')}
          className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/80 hover:bg-white backdrop-blur-sm rounded-full flex items-center justify-center text-romantic-wine shadow-lg opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button 
          onClick={() => scroll('right')}
          className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/80 hover:bg-white backdrop-blur-sm rounded-full flex items-center justify-center text-romantic-wine shadow-lg opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Stories Container */}
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide py-4 px-2"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {memories.map((memory, index) => (
            <motion.div
              key={memory.id}
              className="relative shrink-0 w-[280px] md:w-[320px] aspect-[9/16] rounded-[2rem] overflow-hidden snap-center group/card shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Background Image */}
              <div className="absolute inset-0 z-0">
                {memory.image_url ? (
                  <img 
                    src={memory.image_url} 
                    alt={memory.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[var(--primary-color)] to-[var(--secondary-color)] opacity-50" />
                )}
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              </div>

              {/* Content Overlay */}
              <div className="relative z-10 flex flex-col h-full justify-end p-6 text-white transform transition-transform duration-300">
                <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-medium tracking-wider uppercase mb-3 border border-white/20 self-start">
                  {memory.memory_date && format(new Date(memory.memory_date), "dd MMM yyyy", { locale: ptBR })}
                </span>
                <h3 className="text-2xl font-serif mb-2 leading-tight drop-shadow-md">
                  {memory.title}
                </h3>
                <p className="text-sm text-white/90 line-clamp-3 md:line-clamp-4 font-sans font-light drop-shadow-md mb-4">
                  {memory.description}
                </p>
                
                <button 
                  onClick={() => openImmersiveViewer(index)}
                  className="mt-auto w-full py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center gap-2 transition-all group-hover/card:bg-white/30"
                >
                  <Maximize2 className="w-4 h-4" />
                  <span className="text-sm font-medium tracking-wide">Ver em tela cheia</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <TimelineImmersiveViewer 
        memories={memories}
        initialIndex={selectedMemoryIndex}
        isOpen={isViewerOpen}
        onClose={() => setIsViewerOpen(false)}
      />
    </section>
  );
}
