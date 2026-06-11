import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function MomentsStories({ photos }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef(null);

  const nextPhoto = () => {
    if (currentIndex < photos.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const prevPhoto = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  useEffect(() => {
    // Scroll the container to match the current index if navigated by buttons
    if (containerRef.current) {
      const scrollAmount = containerRef.current.clientWidth * currentIndex;
      containerRef.current.scrollTo({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  }, [currentIndex]);

  const handleScroll = (e) => {
    // Calculate index based on scroll position for swipe support
    const container = e.target;
    const index = Math.round(container.scrollLeft / container.clientWidth);
    if (index !== currentIndex) {
      setCurrentIndex(index);
    }
  };

  if (!photos || photos.length === 0) return null;

  return (
    <div className="relative w-full max-w-sm mx-auto">
      {/* Progress Indicators */}
      <div className="flex gap-1 mb-4 px-2">
        {photos.map((_, i) => (
          <div key={i} className="h-1 flex-1 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-romantic-wine"
              initial={{ width: '0%' }}
              animate={{ 
                width: i === currentIndex ? '100%' : i < currentIndex ? '100%' : '0%' 
              }}
              transition={{ duration: 0.3 }}
            />
          </div>
        ))}
      </div>

      {/* Stories Container */}
      <div className="relative group">
        <div 
          ref={containerRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar w-full aspect-[3/4] rounded-[2rem] bg-gray-100 shadow-xl border-4 border-white"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {photos.map((photo, i) => (
            <div key={photo.id} className="min-w-full snap-center snap-always relative">
              <img 
                src={photo.image_url} 
                alt={photo.caption || 'Momento'} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                {photo.caption && (
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: i === currentIndex ? 1 : 0, y: i === currentIndex ? 0 : 10 }}
                    className="text-white text-lg font-serif leading-snug drop-shadow-md"
                  >
                    {photo.caption}
                  </motion.p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Navigation Buttons */}
        <button 
          onClick={prevPhoto}
          disabled={currentIndex === 0}
          className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-gray-800 shadow-lg opacity-0 group-hover:opacity-100 disabled:opacity-0 transition-opacity"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button 
          onClick={nextPhoto}
          disabled={currentIndex === photos.length - 1}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-gray-800 shadow-lg opacity-0 group-hover:opacity-100 disabled:opacity-0 transition-opacity"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
      
      <p className="text-center text-xs text-gray-400 mt-4 font-sans tracking-wide uppercase">
        Deslize para ver mais
      </p>
    </div>
  );
}
