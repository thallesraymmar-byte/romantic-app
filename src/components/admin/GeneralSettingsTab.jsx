import React, { useState } from 'react';
import { updateCoupleProfile } from '../../services/api';
import { Save } from 'lucide-react';

export default function GeneralSettingsTab({ profile, onUpdate }) {
  const [formData, setFormData] = useState({
    couple_name: profile.couple_name || '',
    person_one_name: profile.person_one_name || '',
    person_two_name: profile.person_two_name || '',
    start_date: profile.start_date ? profile.start_date.split('T')[0] : '',
    main_phrase: profile.main_phrase || '',
    final_message: profile.final_message || ''
  });
  
  const [status, setStatus] = useState('idle'); // idle, saving, success, error

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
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
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <div>
      <div className="mb-6 border-b border-gray-100 pb-4">
        <h2 className="text-2xl font-serif text-romantic-wine">Configurações Gerais</h2>
        <p className="text-gray-500 text-sm mt-1">Informações básicas do casal</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Nome do Casal (ex: Ana & João)</label>
            <input
              type="text"
              name="couple_name"
              value={formData.couple_name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-romantic-rose focus:ring-2 focus:ring-romantic-rose/20 outline-none transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nome da Pessoa 1</label>
            <input
              type="text"
              name="person_one_name"
              value={formData.person_one_name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-romantic-rose focus:ring-2 focus:ring-romantic-rose/20 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nome da Pessoa 2</label>
            <input
              type="text"
              name="person_two_name"
              value={formData.person_two_name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-romantic-rose focus:ring-2 focus:ring-romantic-rose/20 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Data de Início do Relacionamento</label>
            <input
              type="date"
              name="start_date"
              value={formData.start_date}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-romantic-rose focus:ring-2 focus:ring-romantic-rose/20 outline-none transition-all"
              required
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Frase Principal (Hero)</label>
            <textarea
              name="main_phrase"
              value={formData.main_phrase}
              onChange={handleChange}
              rows="2"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-romantic-rose focus:ring-2 focus:ring-romantic-rose/20 outline-none transition-all resize-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Mensagem Final</label>
            <textarea
              name="final_message"
              value={formData.final_message}
              onChange={handleChange}
              rows="2"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-romantic-rose focus:ring-2 focus:ring-romantic-rose/20 outline-none transition-all resize-none"
            />
          </div>
        </div>

        <div className="pt-6 border-t border-gray-100 flex items-center justify-end gap-4">
          {status === 'success' && <span className="text-green-600 text-sm font-medium">Salvo com sucesso!</span>}
          {status === 'error' && <span className="text-red-600 text-sm font-medium">Erro ao salvar.</span>}
          
          <button
            type="submit"
            disabled={status === 'saving'}
            className="px-6 py-3 bg-romantic-wine hover:bg-romantic-wine/90 text-white rounded-xl font-medium flex items-center gap-2 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {status === 'saving' ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Save className="w-5 h-5" />
            )}
            Salvar Alterações
          </button>
        </div>
      </form>
    </div>
  );
}
