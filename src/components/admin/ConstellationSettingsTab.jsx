import React, { useState } from 'react';
import { updateCoupleProfile } from '../../services/api';
import FileUploader from './ui/FileUploader';
import { Save } from 'lucide-react';

export default function ConstellationSettingsTab({ profile, onUpdate }) {
  const [formData, setFormData] = useState({
    constellation_phrase: profile.constellation_phrase || '',
    constellation_date_label: profile.constellation_date_label || '',
    constellation_image_fit: profile.constellation_image_fit || 'cover',
    constellation_image_position_x: profile.constellation_image_position_x ?? 50,
    constellation_image_position_y: profile.constellation_image_position_y ?? 50,
    constellation_image_zoom: profile.constellation_image_zoom ?? 1,
    constellation_layout: profile.constellation_layout || 'cosmic_card'
  });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    let value = e.target.value;
    if (e.target.type === 'range') value = Number(value);
    setFormData({ ...formData, [e.target.name]: value });
    setStatus('idle');
  };

  const handleUploadSuccess = async (url) => {
    try {
      const updated = await updateCoupleProfile(profile.id, { constellation_image_url: url });
      onUpdate(updated);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('saving');
    try {
      const updated = await updateCoupleProfile(profile.id, formData);
      onUpdate(updated);
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-gray-100 pb-4">
        <h2 className="text-2xl font-serif text-romantic-wine">Constelação Opcional</h2>
        <p className="text-gray-500 text-sm mt-1">O mapa estelar ou imagem especial com ajustes avançados</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Upload da Imagem</label>
        <FileUploader 
          bucket="constellation-images" 
          currentUrl={profile.constellation_image_url} 
          onUploadSuccess={handleUploadSuccess} 
          type="image"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-gray-100 pt-6">
        {/* Lado Esquerdo: Textos e Layout */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <h3 className="text-lg font-medium text-gray-800">Textos e Estilo</h3>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Layout da Seção</label>
            <select 
              name="constellation_layout"
              value={formData.constellation_layout}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-romantic-rose outline-none"
            >
              <option value="cosmic_card">Card Cósmico (Bordas arredondadas e sombra)</option>
              <option value="full_background">Fundo Completo (Imersivo)</option>
              <option value="premium_frame">Moldura Premium (Bordas delicadas)</option>
            </select>
          </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Frase em Destaque</label>
          <input
            type="text"
            name="constellation_phrase"
            value={formData.constellation_phrase}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-romantic-rose focus:ring-2 focus:ring-romantic-rose/20 outline-none transition-all"
            placeholder="Ex: O céu no dia em que eu te pedi em namoro."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Legenda / Data</label>
          <input
            type="text"
            name="constellation_date_label"
            value={formData.constellation_date_label}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-romantic-rose focus:ring-2 focus:ring-romantic-rose/20 outline-none transition-all"
            placeholder="Ex: 01 de Janeiro de 2024"
          />
        </div>

          <div className="flex items-center gap-4 pt-4">
            {status === 'success' && <span className="text-green-600 text-sm font-medium">Salvo com sucesso!</span>}
            {status === 'error' && <span className="text-red-600 text-sm font-medium">Erro ao salvar.</span>}
            <button
              type="submit"
              disabled={status === 'saving'}
              className="px-6 py-3 bg-romantic-wine hover:bg-romantic-wine/90 text-white rounded-xl font-medium flex items-center gap-2 transition-colors disabled:opacity-70 ml-auto"
            >
              {status === 'saving' ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Save className="w-5 h-5" />
              )}
              Salvar Tudo
            </button>
          </div>
        </form>

        {/* Lado Direito: Preview e Ajustes da Imagem */}
        <div className="space-y-6 bg-gray-50 p-6 rounded-2xl border border-gray-200">
          <h3 className="text-lg font-medium text-gray-800">Ajuste de Imagem (Crop & Zoom)</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Modo de Enquadramento</label>
              <select 
                name="constellation_image_fit"
                value={formData.constellation_image_fit}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm outline-none"
              >
                <option value="cover">Preencher TUDO (Cortar bordas)</option>
                <option value="contain">Mostrar TUDO (Com margens)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Zoom: {formData.constellation_image_zoom}x</label>
              <input 
                type="range" name="constellation_image_zoom" min="0.5" max="3" step="0.1" 
                value={formData.constellation_image_zoom} onChange={handleChange} 
                className="w-full accent-romantic-wine" 
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Posição X (Dir/Esq): {formData.constellation_image_position_x}%</label>
              <input 
                type="range" name="constellation_image_position_x" min="0" max="100" step="1" 
                value={formData.constellation_image_position_x} onChange={handleChange} 
                className="w-full accent-romantic-wine" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Posição Y (Cima/Baixo): {formData.constellation_image_position_y}%</label>
              <input 
                type="range" name="constellation_image_position_y" min="0" max="100" step="1" 
                value={formData.constellation_image_position_y} onChange={handleChange} 
                className="w-full accent-romantic-wine" 
              />
            </div>
          </div>

          <div className="mt-6 aspect-[4/5] bg-gray-200 rounded-xl overflow-hidden shadow-inner border border-gray-300 relative">
            {profile.constellation_image_url ? (
              <img 
                src={profile.constellation_image_url} 
                alt="Preview" 
                style={{
                  objectFit: formData.constellation_image_fit,
                  objectPosition: `${formData.constellation_image_position_x}% ${formData.constellation_image_position_y}%`,
                  transform: `scale(${formData.constellation_image_zoom})`
                }}
                className="w-full h-full transition-all duration-300 origin-center"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                Envie uma imagem para ver o preview
              </div>
            )}
            <div className="absolute inset-0 border-2 border-dashed border-white/50 pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}
