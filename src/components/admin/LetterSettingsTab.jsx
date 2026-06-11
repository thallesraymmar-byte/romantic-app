import React, { useState } from 'react';
import { updateCoupleProfile } from '../../services/api';
import { Save } from 'lucide-react';

export default function LetterSettingsTab({ profile, onUpdate }) {
  const [letter, setLetter] = useState(profile.love_letter || '');
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('saving');
    try {
      const updated = await updateCoupleProfile(profile.id, { love_letter: letter });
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
        <h2 className="text-2xl font-serif text-romantic-wine">Carta de Amor</h2>
        <p className="text-gray-500 text-sm mt-1">O texto principal da página</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Sua Carta</label>
          <textarea
            value={letter}
            onChange={(e) => { setLetter(e.target.value); setStatus('idle'); }}
            rows="12"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-romantic-rose focus:ring-2 focus:ring-romantic-rose/20 outline-none transition-all resize-none font-serif leading-relaxed"
            placeholder="Escreva sua mensagem aqui..."
          />
        </div>

        <div className="flex items-center justify-end gap-4">
          {status === 'success' && <span className="text-green-600 text-sm font-medium">Carta salva!</span>}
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
            Salvar Carta
          </button>
        </div>
      </form>
    </div>
  );
}
