import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';

export default function PremiumMusicCard({ 
  profile, 
  globalIsPlaying, 
  globalToggleMusic, 
  audioRef,
  previewMode = false 
}) {
  const [localProgress, setLocalProgress] = useState(0);

  // Fallbacks
  const title = profile?.music_title || 'Nossa música';
  const artist = profile?.music_artist || 'A trilha da nossa história';
  const coverUrl = profile?.music_cover_url || 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=400&auto=format&fit=crop';
  
  useEffect(() => {
    if (previewMode) return;
    
    const audio = audioRef?.current;
    if (!audio) return;

    const updateProgress = () => {
      const progress = (audio.currentTime / audio.duration) * 100;
      setLocalProgress(progress || 0);
    };

    audio.addEventListener('timeupdate', updateProgress);
    return () => audio.removeEventListener('timeupdate', updateProgress);
  }, [audioRef, previewMode]);

  return (
    <div className="w-full max-w-sm mx-auto relative group">
      {/* Glow effect behind the card */}
      <div 
        className="absolute -inset-1 bg-gradient-to-r from-romantic-rose to-romantic-wine rounded-[2rem] blur-xl opacity-30 group-hover:opacity-50 transition duration-1000"
      />
      
      <div className="relative glass-panel bg-white/40 backdrop-blur-2xl p-6 rounded-[2rem] border border-white/40 overflow-hidden shadow-2xl">
        {/* Top bar */}
        <div className="flex justify-between items-center mb-6 px-1">
          {profile?.music_logo_url ? (
            <img src={profile.music_logo_url} alt="Logo" className="h-6 object-contain opacity-80" />
          ) : (
            <span className="text-xs font-sans tracking-widest text-romantic-wine uppercase font-semibold opacity-70">
              Nossa Trilha Sonora
            </span>
          )}
          <Volume2 className="w-4 h-4 text-romantic-wine opacity-50" />
        </div>

        {/* Cover Image */}
        <motion.div 
          className="relative aspect-square w-full rounded-2xl overflow-hidden mb-8 shadow-xl"
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <img 
            src={coverUrl} 
            alt="Capa da música" 
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Track Info */}
        <div className="mb-6 px-1">
          <h3 className="text-2xl font-serif text-gray-900 mb-1 truncate">{title}</h3>
          <p className="text-sm font-sans text-gray-600 truncate">{artist}</p>
        </div>

        {/* Progress Bar (Visual) */}
        <div className="mb-8 px-1">
          <div className="h-1.5 w-full bg-black/10 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-romantic-wine to-romantic-rose rounded-full"
              style={{ width: `${previewMode ? 30 : localProgress}%` }}
              layout
            />
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6">
          <button className="text-gray-400 hover:text-romantic-wine transition-colors p-2">
            <SkipBack className="w-6 h-6 fill-current" />
          </button>
          
          <motion.button 
            onClick={globalToggleMusic}
            className="w-16 h-16 bg-romantic-wine hover:bg-romantic-wine/90 text-white rounded-full flex items-center justify-center shadow-lg shadow-romantic-wine/30"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {globalIsPlaying ? (
              <Pause className="w-7 h-7 fill-current" />
            ) : (
              <Play className="w-7 h-7 fill-current ml-1" />
            )}
          </motion.button>
          
          <button className="text-gray-400 hover:text-romantic-wine transition-colors p-2">
            <SkipForward className="w-6 h-6 fill-current" />
          </button>
        </div>
      </div>
    </div>
  );
}
