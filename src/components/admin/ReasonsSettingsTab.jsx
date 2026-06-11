import React, { useState, useEffect } from 'react';
import { getLoveReasons, createLoveReason, updateLoveReason, deleteLoveReason, updateCoupleProfile } from '../../services/api';
import { Plus, Trash2, Edit2, Check, X, LayoutTemplate } from 'lucide-react';

export default function ReasonsSettingsTab({ profile, onUpdate }) {
  const [reasons, setReasons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ text: '', position: 0 });

  useEffect(() => {
    loadReasons();
  }, []);

  const loadReasons = async () => {
    const data = await getLoveReasons();
    setReasons(data);
    setLoading(false);
  };

  const handleAdd = async () => {
    const newReason = {
      couple_id: profile.id,
      text: 'Novo motivo para te amar...',
      position: reasons.length + 1
    };
    try {
      const added = await createLoveReason(newReason);
      setReasons([...reasons, added]);
      startEditing(added);
    } catch (err) {
      console.error(err);
    }
  };

  const startEditing = (reason) => {
    setEditingId(reason.id);
    setEditForm({ text: reason.text, position: reason.position });
  };

  const saveEdit = async (id) => {
    try {
      const updated = await updateLoveReason(id, editForm);
      setReasons(reasons.map(r => r.id === id ? updated : r));
      setEditingId(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir?')) return;
    try {
      await deleteLoveReason(id);
      setReasons(reasons.filter(r => r.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-gray-100 pb-4 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-serif text-romantic-wine">Motivos</h2>
          <p className="text-gray-500 text-sm mt-1">Gerencie a lista de motivos e o estilo visual</p>
        </div>
        <button 
          onClick={handleAdd}
          className="px-4 py-2 bg-romantic-wine hover:bg-romantic-wine/90 text-white rounded-lg flex items-center gap-2 text-sm font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          Adicionar Motivo
        </button>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
            <LayoutTemplate className="w-4 h-4" /> Layout da Seção
          </h3>
          <select 
            value={profile.reasons_layout || 'love_notes'} 
            onChange={async (e) => {
              const updated = await updateCoupleProfile(profile.id, { reasons_layout: e.target.value });
              onUpdate(updated);
            }}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-romantic-rose/20 outline-none text-sm"
          >
            <option value="love_notes">Bilhetes Espalhados (Imersivo e Dinâmico)</option>
            <option value="polaroids">Fotos Polaroids (Cards verticais)</option>
            <option value="elegant_list">Lista Elegante Premium</option>
          </select>
        </div>
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
            <LayoutTemplate className="w-4 h-4" /> Estilo dos Cards
          </h3>
          <select 
            value={profile.reasons_card_style || 'romantic_letters'} 
            onChange={async (e) => {
              const updated = await updateCoupleProfile(profile.id, { reasons_card_style: e.target.value });
              onUpdate(updated);
            }}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-romantic-rose/20 outline-none text-sm"
          >
            <option value="romantic_letters">Cartinhas de Amor (Papel texturizado)</option>
            <option value="glass">Vidro (Glassmorphism moderno)</option>
            <option value="minimal">Minimalista (Cards limpos)</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="py-8 text-center"><div className="w-8 h-8 border-4 border-romantic-wine/30 border-t-romantic-wine rounded-full animate-spin mx-auto" /></div>
      ) : (
        <div className="space-y-4">
          {reasons.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-xl border border-gray-200 border-dashed">
              <p className="text-gray-500">Nenhum motivo cadastrado ainda.</p>
            </div>
          ) : (
            reasons.map(reason => (
              <div key={reason.id} className="p-4 bg-white border border-gray-200 rounded-xl shadow-sm flex gap-4 items-start">
                
                {editingId === reason.id ? (
                  <div className="flex-1 space-y-3">
                    <textarea
                      value={editForm.text}
                      onChange={(e) => setEditForm({...editForm, text: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-romantic-rose/20 outline-none"
                      rows="2"
                    />
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <label className="text-xs text-gray-500">Posição:</label>
                        <input 
                          type="number" 
                          value={editForm.position}
                          onChange={(e) => setEditForm({...editForm, position: parseInt(e.target.value) || 0})}
                          className="w-16 px-2 py-1 border rounded text-sm"
                        />
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => setEditingId(null)} className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg">
                          <X className="w-4 h-4" />
                        </button>
                        <button onClick={() => saveEdit(reason.id)} className="p-2 text-green-600 hover:bg-green-50 rounded-lg">
                          <Check className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="w-8 h-8 bg-romantic-rose/10 text-romantic-wine rounded-full flex items-center justify-center font-bold text-sm shrink-0 mt-1">
                      {reason.position}
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-800">{reason.text}</p>
                    </div>
                    <div className="flex flex-col gap-2 shrink-0">
                      <button onClick={() => startEditing(reason)} className="p-2 text-gray-400 hover:text-romantic-wine hover:bg-romantic-rose/10 rounded-lg transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(reason.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                )}
                
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
