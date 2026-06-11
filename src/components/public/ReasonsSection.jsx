import React from 'react';
import { motion } from 'framer-motion';

export default function ReasonsSection({ reasons, profile }) {
  if (!reasons || reasons.length === 0) return null;

  const layout = profile?.reasons_layout || 'love_notes';
  const cardStyle = profile?.reasons_card_style || 'romantic_letters';

  const getLayoutClass = () => {
    switch (layout) {
      case 'polaroids': return 'flex flex-wrap justify-center gap-8';
      case 'elegant_list': return 'flex flex-col gap-6 max-w-3xl mx-auto';
      case 'love_notes': 
      default: return 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative';
    }
  };

  const getCardClass = (index) => {
    let base = 'flex items-center justify-center text-center p-8 transition-all duration-300 group ';
    
    // Card Style
    switch (cardStyle) {
      case 'minimal': 
        base += 'bg-white/80 border border-gray-100 rounded-2xl hover:shadow-lg ';
        break;
      case 'glass':
        base += 'glass-panel rounded-2xl ';
        break;
      case 'romantic_letters':
      default:
        base += 'bg-[#fcfaf8] shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-[#f0e8e0] rounded-sm relative before:absolute before:inset-0 before:bg-[url("https://www.transparenttextures.com/patterns/handmade-paper.png")] before:opacity-30 ';
        break;
    }

    // Layout Modifiers
    if (layout === 'polaroids') {
      base += 'w-64 min-h-[300px] flex-col justify-between pb-12 pt-6 px-6 bg-white border-8 border-b-[40px] border-white shadow-xl hover:-translate-y-4 ';
      // Rotate randomly
      const rotations = ['rotate-2', '-rotate-3', 'rotate-3', '-rotate-2', 'rotate-1', '-rotate-1'];
      base += rotations[index % rotations.length] + ' ';
    } else if (layout === 'elegant_list') {
      base += 'w-full min-h-[100px] text-left justify-start px-10 hover:translate-x-2 ';
    } else {
      // love notes
      base += 'min-h-[160px] overflow-hidden hover:shadow-xl hover:-translate-y-1 ';
    }

    return base;
  };

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto overflow-hidden">
      <motion.h2 
        className="text-4xl md:text-5xl font-serif text-center text-theme-heading mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Motivos para te amar
      </motion.h2>

      <div className={getLayoutClass()}>
        {reasons.map((reason, index) => (
          <motion.div
            key={reason.id}
            className={getCardClass(index)}
            style={cardStyle !== 'romantic_letters' && layout !== 'polaroids' ? { backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: 'var(--card-radius)' } : {}}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            {layout !== 'elegant_list' && layout !== 'polaroids' && cardStyle !== 'minimal' && (
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 z-10" />
            )}
            
            {layout === 'elegant_list' && (
              <span className="text-4xl font-serif text-[var(--accent-color)] opacity-50 absolute left-4 -top-2">
                {index + 1}
              </span>
            )}
            
            <p className={`font-serif leading-relaxed relative z-10 ${layout === 'polaroids' ? 'text-lg text-gray-800 self-end mt-auto handwriting-font' : 'text-xl text-theme-text'}`}>
              {layout === 'polaroids' ? reason.text : `"${reason.text}"`}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
