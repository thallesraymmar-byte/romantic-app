import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function IntroScreen({ profile, onStart }) {
  const [isLeaving, setIsLeaving] = useState(false);

  // Fallbacks
  const greeting = profile?.intro_greeting || 'Oii Alynne...';
  const message = profile?.intro_message || 'Thalles tem algo para mostrar a você...';
  const buttonText = profile?.intro_button_text || 'Clique aqui para iniciar';

  const handleStart = () => {
    setIsLeaving(true);
    setTimeout(() => {
      onStart();
    }, 1000); // 1 second fade out before unmounting
  };

  return (
    <AnimatePresence>
      {!isLeaving && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center p-6 bg-[#0a0a0a] text-white"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          {/* Subtle background glow */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[80vw] h-[80vw] max-w-[600px] max-h-[600px] bg-romantic-wine/20 rounded-full blur-[100px] animate-pulse" />
          </div>

          <motion.div 
            className="relative z-10 flex flex-col items-center text-center max-w-lg w-full"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6 text-white drop-shadow-lg">
              {greeting}
            </h1>
            
            <p className="text-lg md:text-xl font-sans font-light text-white/80 mb-16 tracking-wide">
              {message}
            </p>

            <motion.button
              onClick={handleStart}
              className="group relative px-8 py-4 rounded-full overflow-hidden bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 transition-all duration-500"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="absolute inset-0 w-1/4 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 -translate-x-full group-hover:animate-shine" />
              <span className="relative flex items-center gap-3 font-sans font-medium tracking-widest uppercase text-sm">
                {buttonText}
                <Heart className="w-4 h-4 text-romantic-rose group-hover:animate-pulse fill-current" />
              </span>
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
