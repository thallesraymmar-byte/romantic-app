import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function HeroSection({ profile, onStart }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const getGradient = () => {
    switch (profile.hero_gradient_preset) {
      case 'soft_light': return 'from-romantic-cream to-white';
      case 'starry': return 'from-blue-900 to-indigo-900';
      case 'wine_gold': return 'from-romantic-wine to-romantic-gold';
      case 'rose_nude': return 'from-romantic-rose to-romantic-nude';
      case 'minimal_white': return 'from-white to-gray-50';
      case 'romantic_dark':
      default: return 'from-romantic-dark to-romantic-wine';
    }
  };

  const isImage = profile.hero_wallpaper_type === 'image' || (!profile.hero_wallpaper_type && profile.hero_image_url);
  const imageUrl = profile.hero_wallpaper_image_url || profile.hero_image_url;

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y }}
      >
        <div className={`absolute inset-0 z-10 ${profile.hero_gradient_preset === 'minimal_white' ? 'bg-white/20' : 'bg-black/40'}`} />
        {isImage && imageUrl ? (
          <img 
            src={imageUrl} 
            alt="Nós" 
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${getGradient()}`} />
        )}
      </motion.div>

      {/* Content */}
      <motion.div 
        className="relative z-20 text-center px-6 max-w-4xl mx-auto flex flex-col items-center"
        style={{ opacity }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <motion.p 
          className="text-romantic-nude font-sans tracking-[0.2em] text-sm uppercase mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          {profile.couple_name}
        </motion.p>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 drop-shadow-lg leading-tight">
          {profile.main_phrase || 'Nossa História'}
        </h1>
        
        <motion.button
          onClick={onStart}
          className="mt-12 group relative px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white rounded-full font-serif text-lg transition-all duration-300 overflow-hidden"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="relative z-10 flex items-center gap-2">
            {profile.hero_button_text || 'Clique aqui para iniciar'}
            <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </span>
        </motion.button>
      </motion.div>

      {/* Bottom gradient fade to next section (adaptative to theme) */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-theme-bg to-transparent z-10" />
    </section>
  );
}
