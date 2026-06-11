import { supabase } from '../lib/supabase';

// Helper for initial profile creation
const createInitialProfile = async () => {
  const initialData = {
    couple_name: "Nossa História",
    start_date: "2024-01-01",
    main_phrase: "Cada detalhe nosso merece ser lembrado."
  };
  
  const { data, error } = await supabase
    .from('couple_profile')
    .insert([initialData])
    .select()
    .single();
    
  if (error) {
    console.error("Erro ao criar perfil inicial:", error);
    return null;
  }
  return data;
};

// --- Couple Profile ---
export const getCoupleProfile = async () => {
  if (!supabase) return null;
  
  const { data, error } = await supabase
    .from('couple_profile')
    .select('*')
    .limit(1)
    .single();
    
  if (error) {
    if (error.code === 'PGRST116') { // No rows returned
      return await createInitialProfile();
    }
    console.error("Erro ao buscar perfil:", error);
    return null;
  }
  
  return data;
};

export const updateCoupleProfile = async (id, updates) => {
  if (!supabase) throw new Error("Supabase não configurado");
  const { data, error } = await supabase
    .from('couple_profile')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
    
  if (error) throw error;
  return data;
};

// --- Memories ---
export const getMemories = async () => {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('memories')
    .select('*')
    .order('position', { ascending: true })
    .order('memory_date', { ascending: true });
    
  if (error) {
    console.error("Erro ao buscar memórias:", error);
    return [];
  }
  return data;
};

export const createMemory = async (memory) => {
  if (!supabase) throw new Error("Supabase não configurado");
  const { data, error } = await supabase.from('memories').insert([memory]).select().single();
  if (error) throw error;
  return data;
};

export const updateMemory = async (id, updates) => {
  if (!supabase) throw new Error("Supabase não configurado");
  const { data, error } = await supabase.from('memories').update(updates).eq('id', id).select().single();
  if (error) throw error;
  return data;
};

export const deleteMemory = async (id) => {
  if (!supabase) throw new Error("Supabase não configurado");
  const { error } = await supabase.from('memories').delete().eq('id', id);
  if (error) throw error;
  return true;
};

// --- Gallery Photos ---
export const getGalleryPhotos = async () => {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('gallery_photos')
    .select('*')
    .order('position', { ascending: true });
    
  if (error) {
    console.error("Erro ao buscar fotos:", error);
    return [];
  }
  return data;
};

export const createGalleryPhoto = async (photo) => {
  if (!supabase) throw new Error("Supabase não configurado");
  const { data, error } = await supabase.from('gallery_photos').insert([photo]).select().single();
  if (error) throw error;
  return data;
};

export const deleteGalleryPhoto = async (id) => {
  if (!supabase) throw new Error("Supabase não configurado");
  const { error } = await supabase.from('gallery_photos').delete().eq('id', id);
  if (error) throw error;
  return true;
};

// --- Love Reasons ---
export const getLoveReasons = async () => {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('love_reasons')
    .select('*')
    .order('position', { ascending: true });
    
  if (error) {
    console.error("Erro ao buscar motivos:", error);
    return [];
  }
  return data;
};

export const createLoveReason = async (reason) => {
  if (!supabase) throw new Error("Supabase não configurado");
  const { data, error } = await supabase.from('love_reasons').insert([reason]).select().single();
  if (error) throw error;
  return data;
};

export const updateLoveReason = async (id, updates) => {
  if (!supabase) throw new Error("Supabase não configurado");
  const { data, error } = await supabase.from('love_reasons').update(updates).eq('id', id).select().single();
  if (error) throw error;
  return data;
};

export const deleteLoveReason = async (id) => {
  if (!supabase) throw new Error("Supabase não configurado");
  const { error } = await supabase.from('love_reasons').delete().eq('id', id);
  if (error) throw error;
  return true;
};

// --- Storage ---
export const uploadFileToStorage = async (bucket, file) => {
  if (!supabase) throw new Error("Supabase não configurado");
  
  const fileExt = file.name.split('.').pop();
  // Using timestamp + random string for unique names
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 15)}.${fileExt}`;
  const filePath = `${fileName}`;
  
  const { error: uploadError } = await supabase.storage.from(bucket).upload(filePath, file);
  if (uploadError) throw uploadError;
  
  const { data: { publicUrl } } = supabase.storage.from(bucket).getPublicUrl(filePath);
  return publicUrl;
};

// --- Auth ---
export const loginAdmin = async (email, password) => {
  if (!supabase) throw new Error("Supabase não configurado");
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
};

export const logoutAdmin = async () => {
  if (!supabase) return true;
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
  return true;
};

export const getCurrentUser = async () => {
  if (!supabase) return null;
  const { data: { user } } = await supabase.auth.getUser();
  return user;
};

export const checkIsAdmin = async (userId) => {
  if (!supabase) return false;
  const { data, error } = await supabase.from('admin_users').select('user_id').eq('user_id', userId).single();
  if (error || !data) return false;
  return true;
};
