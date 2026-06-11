import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import MomentsStories from './MomentsStories';
import MomentsMosaic from './MomentsMosaic';

export default function GallerySection({ photos, profile }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  if (!photos || photos.length === 0) return null;

  const layout = profile?.gallery_layout || 'stories';

  const renderGrid = () => (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
      {photos.map((photo, index) => (
        <motion.div
          key={photo.id}
          className="relative aspect-square overflow-hidden rounded-xl cursor-pointer group shadow-card"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          onClick={() => setSelectedPhoto(photo)}
        >
          <img 
            src={photo.image_url} 
            alt={photo.caption || 'Foto'} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
            {photo.caption && (
              <p className="text-white font-sans text-sm md:text-base translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                {photo.caption}
              </p>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );

  return (
    <section className="py-24 px-4 md:px-6 w-full overflow-hidden">
      <motion.h2 
        className="text-4xl font-serif text-center text-romantic-wine mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Nossos Momentos
      </motion.h2>

      {layout === 'stories' && <MomentsStories photos={photos} />}
      {layout === 'mosaic' && <MomentsMosaic photos={photos} />}
      {layout === 'grid' && renderGrid()}

      {/* Lightbox / Modal (Somente para Grid ou Mosaico se precisasse, mas Stories já foca a foto) */}
      <AnimatePresence>
        {selectedPhoto && layout === 'grid' && (
          <motion.div 
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
              onClick={() => setSelectedPhoto(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.div 
              className="relative max-w-4xl max-h-[90vh] w-full flex flex-col items-center justify-center"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedPhoto.image_url} 
                alt={selectedPhoto.caption} 
                className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
              />
              {selectedPhoto.caption && (
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent rounded-b-lg">
                  <p className="text-white text-center text-lg font-serif">
                    {selectedPhoto.caption}
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
