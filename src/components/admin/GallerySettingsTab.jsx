import React, { useState, useEffect } from 'react';
import { getGalleryPhotos, createGalleryPhoto, deleteGalleryPhoto, updateCoupleProfile } from '../../services/api';
import FileUploader from './ui/FileUploader';
import { Trash2, Image as ImageIcon, LayoutDashboard } from 'lucide-react';

export default function GallerySettingsTab({ profile, onUpdate }) {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [newCaption, setNewCaption] = useState('');

  useEffect(() => {
    loadPhotos();
  }, []);

  const loadPhotos = async () => {
    const data = await getGalleryPhotos();
    setPhotos(data);
    setLoading(false);
  };

  const handleUploadSuccess = async (url) => {
    setIsUploading(true);
    const newPhoto = {
      couple_id: profile.id,
      image_url: url,
      caption: newCaption,
      position: photos.length + 1
    };
    try {
      const added = await createGalleryPhoto(newPhoto);
      setPhotos([...photos, added]);
      setNewCaption('');
    } catch (err) {
      console.error(err);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja remover esta foto?')) return;
    try {
      await deleteGalleryPhoto(id);
      setPhotos(photos.filter(p => p.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleLayoutChange = async (e) => {
    const layout = e.target.value;
    try {
      const updated = await updateCoupleProfile(profile.id, { gallery_layout: layout });
      onUpdate(updated);
    } catch (err) {
      console.error('Erro ao atualizar layout', err);
    }
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-gray-100 pb-4">
        <h2 className="text-2xl font-serif text-romantic-wine">Galeria de Fotos / Momentos</h2>
        <p className="text-gray-500 text-sm mt-1">Gerencie as imagens e o estilo de exibição</p>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-6">
        <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
          <LayoutDashboard className="w-4 h-4" /> Layout da Seção
        </h3>
        <select 
          value={profile.gallery_layout || 'stories'} 
          onChange={handleLayoutChange}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-romantic-rose/20 outline-none text-sm"
        >
          <option value="stories">Stories (Carrossel Horizontal com Swipe)</option>
          <option value="mosaic">Mosaico Romântico (Fotos de tamanhos diferentes)</option>
          <option value="grid">Grid Simples (Todas do mesmo tamanho)</option>
        </select>
      </div>

      <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
        <h3 className="text-sm font-medium text-gray-700 mb-4 flex items-center gap-2">
          <ImageIcon className="w-4 h-4" /> Adicionar nova foto
        </h3>
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Legenda opcional (ex: Nossa viagem para a praia)"
            value={newCaption}
            onChange={(e) => setNewCaption(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-romantic-rose/20 outline-none text-sm"
          />
          <FileUploader 
            bucket="romantic-images" 
            onUploadSuccess={handleUploadSuccess} 
            type="image"
          />
        </div>
        {isUploading && <p className="text-sm text-romantic-wine mt-2 animate-pulse">Processando e salvando imagem...</p>}
      </div>

      {loading ? (
        <div className="py-8 text-center"><div className="w-8 h-8 border-4 border-romantic-wine/30 border-t-romantic-wine rounded-full animate-spin mx-auto" /></div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {photos.length === 0 ? (
            <div className="col-span-full text-center py-12 bg-white border border-gray-200 rounded-xl border-dashed">
              <p className="text-gray-500">Nenhuma foto na galeria.</p>
            </div>
          ) : (
            photos.map((photo) => (
              <div key={photo.id} className="relative group rounded-xl overflow-hidden aspect-square border border-gray-200">
                <img src={photo.image_url} alt="Galeria" className="w-full h-full object-cover" />
                
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3">
                  <div className="text-right">
                    <button 
                      onClick={() => handleDelete(photo.id)}
                      className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg shadow-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  {photo.caption && (
                    <p className="text-white text-xs font-medium truncate">{photo.caption}</p>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
