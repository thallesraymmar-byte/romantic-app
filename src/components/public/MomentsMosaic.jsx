import React from 'react';
import { motion } from 'framer-motion';

export default function MomentsMosaic({ photos }) {
  if (!photos || photos.length === 0) return null;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4 max-w-4xl mx-auto px-4">
      {photos.map((photo, i) => {
        // Create an irregular editorial pattern
        const isLarge = i % 5 === 0;
        const isTall = i % 4 === 0 && !isLarge;
        
        return (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.1 }}
            className={`relative group overflow-hidden rounded-xl bg-gray-100
              ${isLarge ? 'col-span-2 row-span-2 aspect-square md:aspect-video' : ''}
              ${isTall ? 'row-span-2 aspect-[3/4]' : 'aspect-square'}
            `}
          >
            <img 
              src={photo.image_url} 
              alt={photo.caption || 'Momento'} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {photo.caption && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white text-sm font-serif">{photo.caption}</p>
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
