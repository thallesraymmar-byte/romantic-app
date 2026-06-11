import React, { useState } from 'react';
import { updateCoupleProfile } from '../../services/api';
import FileUploader from './ui/FileUploader';
import { Save } from 'lucide-react';

export default function HeroSettingsTab({ profile, onUpdate }) {
  const [formData, setFormData] = useState({
    couple_name: profile.couple_name || '',
    main_phrase: profile.main_phrase || '',
    hero_button_text: profile.hero_button_text || 'Clique aqui para iniciar',
    hero_wallpaper_type: profile.hero_wallpaper_type || 'gradient',
    hero_gradient_preset: profile.hero_gradient_preset || 'romantic_dark',
  });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setStatus('idle');
  };

  const handleUploadSuccess = async (url) => {
    try {
      // Maintain backwards compatibility with hero_image_url, but save in the new one too
      const updated = await updateCoupleProfile(profile.id, { 
        hero_image_url: url, 
        hero_wallpaper_image_url: url,
        hero_wallpaper_type: 'image'
      });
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
        <h2 className="text-2xl font-serif text-romantic-wine">Seção Principal (Hero)</h2>
        <p className="text-gray-500 text-sm mt-1">A primeira tela que aparece no site</p>
      </div>

      <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 mb-8 space-y-6">
        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-4">Tipo de Fundo (Wallpaper)</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {['image', 'preset'].map(type => (
              <label key={type} className={`flex items-center gap-2 p-3 border rounded-xl cursor-pointer transition-all ${formData.hero_wallpaper_type === type ? 'border-romantic-wine bg-romantic-wine/5 font-medium text-romantic-wine' : 'hover:bg-white text-gray-600'}`}>
                <input type="radio" name="hero_wallpaper_type" value={type} checked={formData.hero_wallpaper_type === type} onChange={handleChange} className="hidden" />
                {type === 'image' ? '🖼️ Imagem Personalizada' : '🎨 Fundo Pronto (Gradiente)'}
              </label>
            ))}
          </div>
        </div>

        {formData.hero_wallpaper_type === 'image' && (
          <div className="pt-4 border-t border-gray-200">
            <label className="block text-sm font-medium text-gray-700 mb-2">Upload da Imagem de Fundo</label>
            <FileUploader 
              bucket="romantic-images" 
              currentUrl={profile.hero_wallpaper_image_url || profile.hero_image_url} 
              onUploadSuccess={handleUploadSuccess} 
              type="image"
            />
            <p className="text-xs text-gray-400 mt-2">Dica: Use uma foto em alta qualidade, preferencialmente vertical para celulares.</p>
          </div>
        )}

        {formData.hero_wallpaper_type === 'preset' && (
          <div className="pt-4 border-t border-gray-200">
            <label className="block text-sm font-medium text-gray-700 mb-2">Escolha o Gradiente</label>
            <select 
              name="hero_gradient_preset"
              value={formData.hero_gradient_preset}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-romantic-rose outline-none"
            >
              <option value="romantic_dark">Escuro Premium (Vinho/Preto)</option>
              <option value="soft_light">Claro Suave (Creme/Branco)</option>
              <option value="starry">Noite Estrelada (Azul Escuro/Roxo)</option>
              <option value="wine_gold">Vinho e Dourado (Luxo)</option>
              <option value="rose_nude">Rosa e Nude (Romântico Clássico)</option>
              <option value="minimal_white">Branco Minimalista</option>
            </select>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 border-t border-gray-100 pt-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Nome em Destaque</label>
          <input
            type="text"
            name="couple_name"
            value={formData.couple_name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-romantic-rose focus:ring-2 focus:ring-romantic-rose/20 outline-none transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Frase Principal</label>
          <textarea
            name="main_phrase"
            value={formData.main_phrase}
            onChange={handleChange}
            rows="3"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-romantic-rose focus:ring-2 focus:ring-romantic-rose/20 outline-none transition-all resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Texto do Botão</label>
          <input
            type="text"
            name="hero_button_text"
            value={formData.hero_button_text}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-romantic-rose focus:ring-2 focus:ring-romantic-rose/20 outline-none transition-all"
            placeholder="Ex: Clique aqui para iniciar"
          />
        </div>

        <div className="flex items-center justify-end gap-4">
          {status === 'success' && <span className="text-green-600 text-sm font-medium">Salvo com sucesso!</span>}
          {status === 'error' && <span className="text-red-600 text-sm font-medium">Erro ao salvar.</span>}
          <button
            type="submit"
            disabled={status === 'saving'}
            className="px-6 py-3 bg-romantic-wine hover:bg-romantic-wine/90 text-white rounded-xl font-medium flex items-center gap-2 transition-colors disabled:opacity-70"
          >
            {status === 'saving' ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Save className="w-5 h-5" />
            )}
            Salvar Textos
          </button>
        </div>
      </form>
    </div>
  );
}
