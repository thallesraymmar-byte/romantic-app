import React from 'react';
import { motion } from 'framer-motion';

export default function LoveLetterSection({ letter }) {
  if (!letter) return null;

  // Split lines to keep formatting
  const formattedLetter = letter.split('\n').map((line, i) => (
    <span key={i}>
      {line}
      <br />
    </span>
  ));

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-romantic-rose/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-romantic-wine/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div 
          className="bg-white/80 backdrop-blur-xl border border-romantic-rose/20 p-8 md:p-16 rounded-[2rem] shadow-glass"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-serif text-romantic-wine italic">
              Uma carta para você
            </h2>
            <div className="w-16 h-px bg-romantic-gold/50 mx-auto mt-6" />
          </div>

          <div className="font-serif text-gray-700 leading-loose text-lg md:text-xl md:leading-[2.5] whitespace-pre-wrap">
            {formattedLetter}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
