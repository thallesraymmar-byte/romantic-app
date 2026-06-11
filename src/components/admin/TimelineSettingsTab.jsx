import React, { useState, useEffect } from 'react';
import { getMemories, createMemory, updateMemory, deleteMemory } from '../../services/api';
import FileUploader from './ui/FileUploader';
import { Plus, Trash2, Edit2, X, Save } from 'lucide-react';

export default function TimelineSettingsTab({ profile }) {
  const [memories, setMemories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Edit/Add Form State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState(getInitialFormState());

  function getInitialFormState() {
    return {
      id: null,
      title: '',
      description: '',
      memory_date: new Date().toISOString().split('T')[0],
      image_url: '',
      position: memories.length + 1
    };
  }

  useEffect(() => {
    loadMemories();
  }, []);

  const loadMemories = async () => {
    const data = await getMemories();
    setMemories(data);
    setLoading(false);
  };

  const handleOpenForm = (memory = null) => {
    if (memory) {
      setFormData({
        id: memory.id,
        title: memory.title || '',
        description: memory.description || '',
        memory_date: memory.memory_date ? memory.memory_date.split('T')[0] : '',
        image_url: memory.image_url || '',
        position: memory.position || 0
      });
    } else {
      setFormData(getInitialFormState());
    }
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setFormData(getInitialFormState());
  };

  const handleImageSuccess = (url) => {
    setFormData(prev => ({ ...prev, image_url: url }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    
    const payload = {
      couple_id: profile.id,
      title: formData.title,
      description: formData.description,
      memory_date: formData.memory_date,
      image_url: formData.image_url,
      position: parseInt(formData.position) || 0
    };

    try {
      if (formData.id) {
        // Edit
        const updated = await updateMemory(formData.id, payload);
        setMemories(memories.map(m => m.id === formData.id ? updated : m));
      } else {
        // Create
        const added = await createMemory(payload);
        setMemories([...memories, added]);
      }
      handleCloseForm();
    } catch (err) {
      console.error(err);
      alert('Erro ao salvar a memória. Verifique a conexão e tente novamente.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir este marco da história?')) return;
    try {
      await deleteMemory(id);
      setMemories(memories.filter(m => m.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-gray-100 pb-4 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-serif text-romantic-wine">Linha do Tempo</h2>
          <p className="text-gray-500 text-sm mt-1">Sua história contada cronologicamente</p>
        </div>
        {!isFormOpen && (
          <button 
            onClick={() => handleOpenForm()}
            className="px-4 py-2 bg-romantic-wine hover:bg-romantic-wine/90 text-white rounded-lg flex items-center gap-2 text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            Nova Memória
          </button>
        )}
      </div>

      {isFormOpen ? (
        <div className="bg-white border border-romantic-rose/30 rounded-xl p-6 shadow-glass">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-serif text-romantic-wine">{formData.id ? 'Editar Memória' : 'Nova Memória'}</h3>
            <button onClick={handleCloseForm} className="p-2 hover:bg-gray-100 rounded-full text-gray-500">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
                <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-romantic-rose/20 outline-none" placeholder="Ex: Nosso Primeiro Encontro" />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
                <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} rows="3" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-romantic-rose/20 outline-none resize-none" placeholder="Conte um pouco sobre esse dia..." />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Data da Memória</label>
                <input required type="date" value={formData.memory_date} onChange={e => setFormData({...formData, memory_date: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-romantic-rose/20 outline-none" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Posição / Ordem</label>
                <input type="number" value={formData.position} onChange={e => setFormData({...formData, position: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-romantic-rose/20 outline-none" />
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <label className="block text-sm font-medium text-gray-700 mb-3">Foto (Opcional)</label>
              <FileUploader bucket="romantic-images" currentUrl={formData.image_url} onUploadSuccess={handleImageSuccess} type="image" />
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <button type="button" onClick={handleCloseForm} className="px-5 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium">Cancelar</button>
              <button type="submit" disabled={isSaving} className="px-5 py-2 bg-romantic-wine hover:bg-romantic-wine/90 text-white rounded-lg flex items-center gap-2 font-medium disabled:opacity-70">
                {isSaving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save className="w-4 h-4" />} Salvar
              </button>
            </div>
          </form>
        </div>
      ) : (
        <>
          {loading ? (
            <div className="py-8 text-center"><div className="w-8 h-8 border-4 border-romantic-wine/30 border-t-romantic-wine rounded-full animate-spin mx-auto" /></div>
          ) : (
            <div className="space-y-4">
              {memories.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 border border-gray-200 border-dashed rounded-xl">
                  <p className="text-gray-500">Nenhuma memória adicionada ainda.</p>
                </div>
              ) : (
                memories.map(memory => (
                  <div key={memory.id} className="flex gap-4 p-4 bg-white border border-gray-200 rounded-xl shadow-sm items-center">
                    {memory.image_url ? (
                      <img src={memory.image_url} alt={memory.title} className="w-16 h-16 rounded-lg object-cover shrink-0" />
                    ) : (
                      <div className="w-16 h-16 rounded-lg bg-romantic-rose/10 flex items-center justify-center shrink-0">
                        <span className="text-xs text-romantic-wine font-serif italic text-center leading-tight">Sem<br/>Foto</span>
                      </div>
                    )}
                    
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif text-lg text-romantic-wine truncate">{memory.title}</h4>
                      <p className="text-xs text-gray-500">{memory.memory_date?.split('T')[0]} | Posição: {memory.position}</p>
                    </div>

                    <div className="flex flex-col gap-2 shrink-0">
                      <button onClick={() => handleOpenForm(memory)} className="p-2 text-gray-400 hover:text-romantic-wine hover:bg-romantic-rose/10 rounded-lg">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(memory.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
