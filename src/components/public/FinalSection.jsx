import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function FinalSection({ profile }) {
  if (!profile?.final_message) return null;

  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-romantic-rose/10 z-0" />
      
      <motion.div 
        className="text-center relative z-10 max-w-2xl mx-auto"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <Heart className="w-12 h-12 text-romantic-wine mx-auto mb-8 animate-pulse" />
        
        <h2 className="text-4xl md:text-6xl font-serif text-romantic-wine mb-12 leading-tight">
          {profile.final_message}
        </h2>
        
        <div className="inline-block relative group">
          <div className="absolute inset-0 bg-romantic-wine/20 blur-xl group-hover:bg-romantic-wine/30 transition-all duration-500 rounded-full" />
          <p className="relative font-serif text-2xl md:text-3xl text-romantic-wine font-medium italic">
            Eu te amo.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
