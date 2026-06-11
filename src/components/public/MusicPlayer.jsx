import React from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Music } from 'lucide-react';

export default function MusicPlayer({ isPlaying, toggleMusic }) {
  return (
    <motion.button
      onClick={toggleMusic}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full glass-panel flex items-center justify-center text-romantic-wine shadow-lg hover:scale-105 transition-transform"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="absolute inset-0 rounded-full border-2 border-romantic-rose/30" />
      {isPlaying ? (
        <Pause className="w-6 h-6 ml-0.5" />
      ) : (
        <Play className="w-6 h-6 ml-1" />
      )}
      
      {isPlaying && (
        <div className="absolute -top-1 -right-1">
          <Music className="w-4 h-4 text-romantic-rose animate-bounce" />
        </div>
      )}
    </motion.button>
  );
}
