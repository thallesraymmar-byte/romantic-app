import React, { useState } from 'react';
import { updateCoupleProfile } from '../../services/api';
import { Save, Palette, LayoutTemplate, Sparkles, Type, Image as ImageIcon } from 'lucide-react';
import { supabase } from '../../lib/supabase';

export default function ThemeSettingsTab({ profile, onUpdate }) {
  const [formData, setFormData] = useState({
    theme_preset: profile.theme_preset || 'romantic_dark',
    theme_mode: profile.theme_mode || 'dark',
    primary_color: profile.primary_color || '#D29197',
    secondary_color: profile.secondary_color || '#803445',
    accent_color: profile.accent_color || '#F8C8DC',
    
    // New Color Variables
    text_heading_color: profile.text_heading_color || '',
    text_main_color: profile.text_main_color || '',
    text_muted_color: profile.text_muted_color || '',
    button_bg_color: profile.button_bg_color || '',
    button_text_color: profile.button_text_color || '',
    card_bg_color: profile.card_bg_color || '',
    border_color: profile.border_color || '',
    
    // Fonts
    heading_font: profile.heading_font || 'Playfair Display',
    body_font: profile.body_font || 'Inter',
    
    // Layout & Effects
    background_style: profile.background_style || 'gradient',
    background_image_url: profile.background_image_url || '',
    background_overlay_opacity: profile.background_overlay_opacity ?? 0.4,
    card_style: profile.card_style || 'glass',
    card_radius: profile.card_radius || 'rounded-2xl',
    card_shadow: profile.card_shadow || 'shadow-lg',
    button_style: profile.button_style || 'pill',
    
    // Legacy effects
    show_floating_hearts: profile.show_floating_hearts ?? false,
    show_soft_particles: profile.show_soft_particles ?? false,
    show_romantic_glow: profile.show_romantic_glow ?? true
  });

  const [status, setStatus] = useState('idle');
  const [uploadingImage, setUploadingImage] = useState(false);

  const presets = [
    { id: 'romantic_dark', name: 'Romântico Dark', mode: 'dark', bg: '#121212', primary: '#D29197', secondary: '#803445' },
    { id: 'romantic_light', name: 'Romântico Light', mode: 'light', bg: '#F4EFEA', primary: '#D29197', secondary: '#803445' },
    { id: 'wine_gold', name: 'Vinho e Dourado', mode: 'dark', bg: '#1A0B0E', primary: '#C5A880', secondary: '#5C1A26' },
    { id: 'pink_nude', name: 'Rosa Nude', mode: 'light', bg: '#FAF5F2', primary: '#E6A8A8', secondary: '#B87B7B' },
    { id: 'starry_night', name: 'Noite Estrelada', mode: 'dark', bg: '#0F172A', primary: '#E2E8F0', secondary: '#3B82F6' },
    { id: 'minimal_white', name: 'Minimalista Branco', mode: 'light', bg: '#FFFFFF', primary: '#333333', secondary: '#999999' },
    { id: 'luxury_black', name: 'Luxo Preto', mode: 'dark', bg: '#000000', primary: '#FFFFFF', secondary: '#404040' },
    { id: 'night_blue', name: 'Azul Noturno', mode: 'dark', bg: '#0A1128', primary: '#7C98B3', secondary: '#034078' },
    { id: 'romantic_lilac', name: 'Lilás Romântico', mode: 'light', bg: '#F8F5FA', primary: '#B19CD9', secondary: '#77567A' },
    { id: 'champagne', name: 'Champagne Premium', mode: 'light', bg: '#FCFBF8', primary: '#D4C3A3', secondary: '#8C7A5E' },
    { id: 'secret_garden', name: 'Jardim Secreto', mode: 'light', bg: '#F4F7F4', primary: '#8FA998', secondary: '#4A6352' },
    { id: 'sunset', name: 'Pôr do Sol', mode: 'dark', bg: '#2D1B2E', primary: '#E8907E', secondary: '#8A4F7D' }
  ];

  const fonts_heading = [
    'Playfair Display', 'Cormorant Garamond', 'Great Vibes', 'Dancing Script', 'Cinzel', 'Fraunces', 'Poppins', 'Montserrat'
  ];

  const fonts_body = [
    'Inter', 'Poppins', 'Lora', 'Montserrat', 'Nunito', 'Source Sans 3'
  ];

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
    setStatus('idle');
  };

  const handlePresetSelect = (presetId) => {
    const p = presets.find(x => x.id === presetId);
    if (!p) return;
    
    // Apply logic based on mode to provide safe defaults
    const isDark = p.mode === 'dark';
    
    setFormData(prev => ({
      ...prev,
      theme_preset: presetId,
      theme_mode: p.mode,
      primary_color: p.primary,
      secondary_color: p.secondary,
      text_heading_color: isDark ? '#FFFFFF' : p.secondary,
      text_main_color: isDark ? '#E5E7EB' : '#1F2937',
      text_muted_color: isDark ? '#9CA3AF' : '#4B5563',
      button_bg_color: p.primary,
      button_text_color: isDark ? '#FFFFFF' : '#FFFFFF',
      card_bg_color: isDark ? 'rgba(30, 30, 30, 0.6)' : 'rgba(255, 255, 255, 0.7)',
      border_color: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
    }));
    setStatus('idle');
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `bg_${Date.now()}.${fileExt}`;
      const { data, error } = await supabase.storage
        .from('romantic-images')
        .upload(fileName, file);

      if (error) throw error;

      const { data: { publicUrl } } = supabase.storage
        .from('romantic-images')
        .getPublicUrl(fileName);

      setFormData({ ...formData, background_image_url: publicUrl, background_style: 'image' });
    } catch (error) {
      console.error("Erro upload:", error);
      alert('Falha ao enviar imagem. Verifique o bucket do Supabase.');
    } finally {
      setUploadingImage(false);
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
        <h2 className="text-2xl font-serif text-romantic-wine flex items-center gap-2">
          <Palette className="w-6 h-6" /> Construtor de Tema
        </h2>
        <p className="text-gray-500 text-sm mt-1">Personalização visual completa do seu site público</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-12">
        
        {/* Bloco 1: Temas Prontos */}
        <section className="space-y-4">
          <h3 className="text-lg font-medium text-gray-800 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-romantic-rose" /> 1. Temas Prontos
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {presets.map(preset => (
              <div 
                key={preset.id}
                onClick={() => handlePresetSelect(preset.id)}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all hover:-translate-y-1 ${formData.theme_preset === preset.id ? 'border-romantic-wine shadow-md bg-gray-50' : 'border-gray-100 hover:border-gray-300 bg-white'}`}
              >
                <div className="w-full h-12 rounded-lg mb-3 flex overflow-hidden border border-gray-200">
                  <div className="flex-1" style={{ backgroundColor: preset.bg }}></div>
                  <div className="w-8" style={{ backgroundColor: preset.primary }}></div>
                  <div className="w-8" style={{ backgroundColor: preset.secondary }}></div>
                </div>
                <p className="font-medium text-sm text-gray-800 text-center">{preset.name}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bloco 2: Cores */}
        <section className="space-y-4">
          <h3 className="text-lg font-medium text-gray-800 flex items-center gap-2">
            <Palette className="w-5 h-5 text-romantic-rose" /> 2. Refinamento de Cores
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-gray-50 p-6 rounded-2xl border border-gray-100">
            {/* Primary/Secondary */}
            {[
              { label: 'Cor Principal', name: 'primary_color' },
              { label: 'Cor Secundária', name: 'secondary_color' },
              { label: 'Cor de Destaque (Accent)', name: 'accent_color' },
              { label: 'Cor dos Títulos', name: 'text_heading_color' },
              { label: 'Cor do Texto Principal', name: 'text_main_color' },
              { label: 'Cor do Texto Secundário', name: 'text_muted_color' },
              { label: 'Fundo dos Botões', name: 'button_bg_color' },
              { label: 'Texto dos Botões', name: 'button_text_color' },
              { label: 'Fundo dos Cards', name: 'card_bg_color' },
              { label: 'Cor das Bordas', name: 'border_color' },
            ].map(field => (
              <div key={field.name} className="flex flex-col">
                <label className="text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">{field.label}</label>
                <div className="flex gap-2">
                  <input type="color" name={field.name} value={formData[field.name] || '#000000'} onChange={handleChange} className="w-10 h-10 rounded cursor-pointer border-0 p-0" />
                  <input type="text" name={field.name} value={formData[field.name] || ''} onChange={handleChange} placeholder="Padrão" className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bloco 3: Fontes */}
        <section className="space-y-4">
          <h3 className="text-lg font-medium text-gray-800 flex items-center gap-2">
            <Type className="w-5 h-5 text-romantic-rose" /> 3. Tipografia
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50 p-6 rounded-2xl border border-gray-100">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Fonte dos Títulos</label>
              <select name="heading_font" value={formData.heading_font} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-xl bg-white" style={{ fontFamily: formData.heading_font }}>
                {fonts_heading.map(f => <option key={f} value={f} style={{ fontFamily: f }}>{f} (Exemplo)</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Fonte dos Textos</label>
              <select name="body_font" value={formData.body_font} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-xl bg-white" style={{ fontFamily: formData.body_font }}>
                {fonts_body.map(f => <option key={f} value={f} style={{ fontFamily: f }}>{f} (Exemplo)</option>)}
              </select>
            </div>
          </div>
        </section>

        {/* Bloco 4: Layout */}
        <section className="space-y-4">
          <h3 className="text-lg font-medium text-gray-800 flex items-center gap-2">
            <LayoutTemplate className="w-5 h-5 text-romantic-rose" /> 4. Layout e Formas
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 bg-gray-50 p-6 rounded-2xl border border-gray-100">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Estilo dos Cards</label>
              <select name="card_style" value={formData.card_style} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-xl bg-white">
                <option value="glass">Vidro (Glassmorphism)</option>
                <option value="solid">Sólido</option>
                <option value="minimal">Minimalista (Sem fundo)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Arredondamento</label>
              <select name="card_radius" value={formData.card_radius} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-xl bg-white">
                <option value="rounded-md">Pequeno</option>
                <option value="rounded-xl">Médio</option>
                <option value="rounded-2xl">Grande (Padrão)</option>
                <option value="rounded-[2rem]">Extra Arredondado</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sombras</label>
              <select name="card_shadow" value={formData.card_shadow} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-xl bg-white">
                <option value="shadow-none">Nenhuma</option>
                <option value="shadow-sm">Suave</option>
                <option value="shadow-md">Média</option>
                <option value="shadow-xl">Forte (Premium)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Botões</label>
              <select name="button_style" value={formData.button_style} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-xl bg-white">
                <option value="pill">Pílula (Arredondado Total)</option>
                <option value="rounded-xl">Quadrado Arredondado</option>
                <option value="glass">Vidro Translúcido</option>
              </select>
            </div>
          </div>
        </section>

        {/* Bloco 5: Fundo */}
        <section className="space-y-4">
          <h3 className="text-lg font-medium text-gray-800 flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-romantic-rose" /> 5. Fundo do Site
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50 p-6 rounded-2xl border border-gray-100">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de Fundo</label>
              <select name="background_style" value={formData.background_style} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-xl bg-white mb-4">
                <option value="gradient">Gradiente baseado nas cores</option>
                <option value="solid">Cor sólida base</option>
                <option value="stars">Noite Estrelada Animada</option>
                <option value="image">Imagem Personalizada</option>
              </select>

              {formData.background_style === 'image' && (
                <div className="p-4 border border-dashed border-gray-300 rounded-xl bg-white">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Upload da Imagem de Fundo</label>
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-romantic-wine/10 file:text-romantic-wine hover:file:bg-romantic-wine/20" />
                  {uploadingImage && <p className="text-xs text-romantic-wine mt-2">Enviando imagem...</p>}
                  {formData.background_image_url && (
                    <div className="mt-4">
                      <img src={formData.background_image_url} alt="Fundo" className="h-24 w-full object-cover rounded-lg" />
                    </div>
                  )}
                  
                  <label className="block text-sm font-medium text-gray-700 mt-4 mb-2">Opacidade da Imagem (0.0 a 1.0)</label>
                  <input type="range" name="background_overlay_opacity" min="0" max="1" step="0.1" value={formData.background_overlay_opacity} onChange={handleChange} className="w-full" />
                  <div className="text-xs text-center mt-1 text-gray-500">{formData.background_overlay_opacity}</div>
                </div>
              )}
            </div>

            <div>
               <label className="block text-sm font-medium text-gray-700 mb-4">Efeitos Especiais Flutuantes</label>
               <div className="space-y-3">
                <label className="flex items-center justify-between p-3 border border-gray-200 rounded-xl bg-white cursor-pointer hover:bg-gray-50">
                  <span className="text-sm font-medium text-gray-700">Corações Flutuantes</span>
                  <input type="checkbox" name="show_floating_hearts" checked={formData.show_floating_hearts} onChange={handleChange} className="w-5 h-5 rounded text-romantic-wine" />
                </label>
                <label className="flex items-center justify-between p-3 border border-gray-200 rounded-xl bg-white cursor-pointer hover:bg-gray-50">
                  <span className="text-sm font-medium text-gray-700">Partículas Suaves</span>
                  <input type="checkbox" name="show_soft_particles" checked={formData.show_soft_particles} onChange={handleChange} className="w-5 h-5 rounded text-romantic-wine" />
                </label>
                <label className="flex items-center justify-between p-3 border border-gray-200 rounded-xl bg-white cursor-pointer hover:bg-gray-50">
                  <span className="text-sm font-medium text-gray-700">Brilho (Glow) Romântico</span>
                  <input type="checkbox" name="show_romantic_glow" checked={formData.show_romantic_glow} onChange={handleChange} className="w-5 h-5 rounded text-romantic-wine" />
                </label>
               </div>
            </div>
          </div>
        </section>

        {/* Submit */}
        <div className="pt-6 border-t border-gray-200 flex items-center justify-end gap-4 sticky bottom-0 bg-white/80 backdrop-blur-md p-4 rounded-xl shadow-lg z-10">
          {status === 'success' && <span className="text-green-600 text-sm font-medium">Tema atualizado com sucesso!</span>}
          {status === 'error' && <span className="text-red-600 text-sm font-medium">Erro ao salvar. Tente novamente.</span>}
          <button
            type="submit"
            disabled={status === 'saving'}
            className="px-8 py-4 bg-romantic-wine hover:bg-romantic-wine/90 text-white rounded-xl font-medium flex items-center gap-2 transition-colors disabled:opacity-70 shadow-lg"
          >
            {status === 'saving' ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Save className="w-5 h-5" />
            )}
            Aplicar Personalização Completa
          </button>
        </div>
      </form>
    </div>
  );
}
