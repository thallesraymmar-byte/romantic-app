import React from 'react';
import { motion } from 'framer-motion';

export default function ConstellationSection({ profile }) {
  if (!profile?.constellation_image_url) return null;

  const layout = profile.constellation_layout || 'cosmic_card';
  const imageStyle = {
    objectFit: profile.constellation_image_fit || 'cover',
    objectPosition: `${profile.constellation_image_position_x ?? 50}% ${profile.constellation_image_position_y ?? 50}%`,
    transform: `scale(${profile.constellation_image_zoom ?? 1})`
  };

  return (
    <section className={`py-24 relative overflow-hidden ${layout === 'full_background' ? '' : 'bg-romantic-dark text-romantic-cream'}`}>
      {/* Estrelas de fundo */}
      {layout !== 'full_background' && (
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(1px 1px at 20px 30px, #ffffff, rgba(0,0,0,0)), radial-gradient(1px 1px at 40px 70px, #ffffff, rgba(0,0,0,0)), radial-gradient(1px 1px at 50px 160px, #ffffff, rgba(0,0,0,0)), radial-gradient(1px 1px at 90px 40px, #ffffff, rgba(0,0,0,0)), radial-gradient(1px 1px at 130px 80px, #ffffff, rgba(0,0,0,0)), radial-gradient(1px 1px at 160px 120px, #ffffff, rgba(0,0,0,0))', backgroundRepeat: 'repeat', backgroundSize: '200px 200px' }} />
      )}
      
      {layout === 'full_background' && (
        <div className="absolute inset-0 z-0">
          <img src={profile.constellation_image_url} alt="Fundo" className="w-full h-full object-cover opacity-30" style={imageStyle} />
          <div className="absolute inset-0 bg-gradient-to-b from-theme-bg via-[#1a1a2e]/80 to-theme-bg" />
        </div>
      )}

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="glass-panel-dark p-2 rounded-full inline-block mb-8">
            <span className="px-6 py-2 block font-sans tracking-widest text-xs uppercase text-romantic-gold">
              Nosso Céu
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-serif text-white mb-12 drop-shadow-lg">
            {profile.constellation_phrase || "O céu no dia em que nossos corações se encontraram."}
          </h2>

          {layout !== 'full_background' && (
            <div className={`relative mx-auto overflow-hidden shadow-[0_0_50px_rgba(255,255,255,0.1)] transition-all ${layout === 'premium_frame' ? 'max-w-xl aspect-[4/5] rounded-lg border-4 border-white/10 p-2 bg-white/5' : 'aspect-square max-w-lg rounded-full border border-white/20'}`}>
              <div className="relative w-full h-full overflow-hidden rounded-[inherit]">
                <div className="absolute inset-0 bg-gradient-to-t from-romantic-dark/80 to-transparent z-10 pointer-events-none" />
                <img 
                  src={profile.constellation_image_url} 
                  alt="Constelação" 
                  style={imageStyle}
                  className="w-full h-full mix-blend-screen origin-center transition-transform"
                />
              </div>
            </div>
          )}

          <p className="mt-8 text-romantic-gold/80 font-sans tracking-widest text-sm uppercase">
            {profile.constellation_date_label}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
