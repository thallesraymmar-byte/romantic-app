import React, { useState } from 'react';
import { updateCoupleProfile } from '../../services/api';
import FileUploader from './ui/FileUploader';
import PremiumMusicCard from '../public/PremiumMusicCard';
import { Save } from 'lucide-react';

export default function MusicSettingsTab({ profile, onUpdate }) {
  const [formData, setFormData] = useState({
    music_title: profile.music_title || '',
    music_artist: profile.music_artist || '',
    music_player_style: profile.music_player_style || 'premium_streaming',
    show_floating_music_button: profile.show_floating_music_button ?? false
  });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
    setStatus('idle');
  };

  const handleAudioSuccess = async (url) => {
    try {
      const updated = await updateCoupleProfile(profile.id, { music_url: url });
      onUpdate(updated);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCoverSuccess = async (url) => {
    try {
      const updated = await updateCoupleProfile(profile.id, { music_cover_url: url });
      onUpdate(updated);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogoSuccess = async (url) => {
    try {
      const updated = await updateCoupleProfile(profile.id, { music_logo_url: url });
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
    <div className="space-y-8 flex flex-col lg:flex-row gap-8">
      {/* Esquerda: Formulários */}
      <div className="flex-1 space-y-8">
        <div className="border-b border-gray-100 pb-4">
          <h2 className="text-2xl font-serif text-romantic-wine">Música de Fundo</h2>
          <p className="text-gray-500 text-sm mt-1">A trilha sonora e o card musical</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Arquivo de Áudio (A música em si)</label>
          <FileUploader 
            bucket="romantic-audio" 
            currentUrl={profile.music_url} 
            onUploadSuccess={handleAudioSuccess} 
            type="audio"
          />
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 pt-6 border-t border-gray-100">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Capa da Música (Imagem quadrada)</label>
            <FileUploader 
              bucket="romantic-images" 
              currentUrl={profile.music_cover_url} 
              onUploadSuccess={handleCoverSuccess} 
              type="image"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Logo Opcional (Pequena marca para o card)</label>
            <FileUploader 
              bucket="romantic-images" 
              currentUrl={profile.music_logo_url} 
              onUploadSuccess={handleLogoSuccess} 
              type="image"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nome da Música</label>
            <input
              type="text"
              name="music_title"
              value={formData.music_title}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-romantic-rose focus:ring-2 focus:ring-romantic-rose/20 outline-none transition-all"
              placeholder="Ex: Perfect"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Artista ou Dedicatória</label>
            <input
              type="text"
              name="music_artist"
              value={formData.music_artist}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-romantic-rose focus:ring-2 focus:ring-romantic-rose/20 outline-none transition-all"
              placeholder="Ex: Ed Sheeran"
            />
          </div>

          <div className="pt-4 border-t border-gray-100">
            <h3 className="text-sm font-medium text-gray-700 mb-4">Opções Adicionais</h3>
            <label className="flex items-center justify-between p-4 border rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
              <div>
                <span className="text-sm font-medium text-gray-700 block">Mostrar Botão Flutuante (Canto inferior)</span>
                <span className="text-xs text-gray-500">Padrão é desligado para manter o foco no Card</span>
              </div>
              <input type="checkbox" name="show_floating_music_button" checked={formData.show_floating_music_button} onChange={handleChange} className="w-5 h-5 rounded text-romantic-wine" />
            </label>
          </div>

          <div className="flex items-center justify-end gap-4">
            {status === 'success' && <span className="text-green-600 text-sm font-medium">Textos salvos!</span>}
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

      {/* Direita: Preview do Card */}
      <div className="lg:w-96 shrink-0 bg-gray-50 rounded-2xl p-6 border border-gray-200 sticky top-8 h-fit">
        <h3 className="text-sm font-medium text-gray-700 mb-6 uppercase tracking-wider text-center">
          Preview do Card
        </h3>
        <PremiumMusicCard 
          profile={{
            ...profile,
            music_title: formData.music_title,
            music_artist: formData.music_artist,
            music_player_style: formData.music_player_style
          }} 
          previewMode={true} 
        />
      </div>
    </div>
  );
}
