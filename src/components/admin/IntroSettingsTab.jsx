import React, { useState } from 'react';
import { updateCoupleProfile } from '../../services/api';
import { Save, Sparkles } from 'lucide-react';

export default function IntroSettingsTab({ profile, onUpdate }) {
  const [formData, setFormData] = useState({
    intro_enabled: profile.intro_enabled ?? true,
    intro_greeting: profile.intro_greeting || '',
    intro_message: profile.intro_message || '',
    intro_button_text: profile.intro_button_text || ''
  });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
    setStatus('idle');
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
      <div className="flex-1 space-y-8">
        <div className="border-b border-gray-100 pb-4">
          <h2 className="text-2xl font-serif text-romantic-wine flex items-center gap-2">
            <Sparkles className="w-6 h-6" /> Abertura Imersiva
          </h2>
          <p className="text-gray-500 text-sm mt-1">A tela flutuante que aparece antes do site abrir (resolve o bloqueio de música do celular)</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <label className="flex items-center justify-between p-4 border rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
            <div>
              <span className="text-sm font-medium text-gray-700 block">Ativar Tela Inicial</span>
              <span className="text-xs text-gray-500">Recomendado para garantir que a música toque no mobile</span>
            </div>
            <input type="checkbox" name="intro_enabled" checked={formData.intro_enabled} onChange={handleChange} className="w-5 h-5 rounded text-romantic-wine" />
          </label>

          {formData.intro_enabled && (
            <div className="space-y-6 pt-4 border-t border-gray-100">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Texto Grande Inicial</label>
                <input
                  type="text"
                  name="intro_greeting"
                  value={formData.intro_greeting}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-romantic-rose focus:ring-2 focus:ring-romantic-rose/20 outline-none transition-all"
                  placeholder="Ex: Oii Alynne..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Mensagem Secundária</label>
                <input
                  type="text"
                  name="intro_message"
                  value={formData.intro_message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-romantic-rose focus:ring-2 focus:ring-romantic-rose/20 outline-none transition-all"
                  placeholder="Ex: Thalles tem algo para mostrar a você..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Texto do Botão de Iniciar</label>
                <input
                  type="text"
                  name="intro_button_text"
                  value={formData.intro_button_text}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-romantic-rose focus:ring-2 focus:ring-romantic-rose/20 outline-none transition-all"
                  placeholder="Ex: Clique aqui para iniciar"
                />
              </div>
            </div>
          )}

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

      {/* Preview */}
      <div className="lg:w-96 shrink-0 bg-gray-50 rounded-2xl p-6 border border-gray-200 sticky top-8 h-fit flex flex-col items-center justify-center min-h-[400px]">
        <h3 className="text-sm font-medium text-gray-700 mb-6 uppercase tracking-wider text-center w-full">
          Preview da Abertura
        </h3>
        {formData.intro_enabled ? (
          <div className="w-full h-full bg-[#0a0a0a] rounded-xl flex flex-col items-center justify-center p-6 text-center text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-32 h-32 bg-romantic-wine/30 rounded-full blur-2xl" />
            <h4 className="text-2xl font-serif mb-4 relative z-10">{formData.intro_greeting || 'Oii Alynne...'}</h4>
            <p className="text-sm text-white/80 mb-8 relative z-10">{formData.intro_message || 'Thalles tem algo para mostrar a você...'}</p>
            <div className="px-6 py-2 bg-white/10 border border-white/20 rounded-full text-xs font-medium tracking-widest uppercase relative z-10">
              {formData.intro_button_text || 'Clique aqui para iniciar'}
            </div>
          </div>
        ) : (
          <div className="text-center text-gray-400">
            Abertura desativada.<br/>O site vai direto para a tela principal (Hero).
          </div>
        )}
      </div>
    </div>
  );
}
