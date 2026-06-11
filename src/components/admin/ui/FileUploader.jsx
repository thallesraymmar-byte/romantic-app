import React, { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon, Music } from 'lucide-react';
import { uploadFileToStorage } from '../../../services/api';

export default function FileUploader({ bucket, currentUrl, onUploadSuccess, type = 'image' }) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    setError('');

    try {
      const publicUrl = await uploadFileToStorage(bucket, file);
      onUploadSuccess(publicUrl);
    } catch (err) {
      setError(err.message || 'Erro ao fazer upload do arquivo.');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const Icon = type === 'image' ? ImageIcon : Music;

  return (
    <div className="w-full">
      {/* Current Preview */}
      {currentUrl && type === 'image' && (
        <div className="mb-4 relative rounded-xl overflow-hidden border border-gray-200 aspect-video max-w-sm bg-gray-50 flex items-center justify-center">
          <img src={currentUrl} alt="Preview" className="w-full h-full object-cover" />
        </div>
      )}

      {currentUrl && type === 'audio' && (
        <div className="mb-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
          <audio controls className="w-full" src={currentUrl}>
            Seu navegador não suporta o elemento de áudio.
          </audio>
        </div>
      )}

      {/* Upload Area */}
      <div 
        className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-colors ${isUploading ? 'border-gray-300 bg-gray-50' : 'border-romantic-rose/50 bg-romantic-rose/5 hover:bg-romantic-rose/10 cursor-pointer'}`}
        onClick={() => !isUploading && fileInputRef.current?.click()}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept={type === 'image' ? 'image/*' : 'audio/mp3,audio/wav,audio/m4a,audio/ogg'}
          disabled={isUploading}
        />

        <div className="flex flex-col items-center justify-center gap-3">
          {isUploading ? (
            <div className="w-10 h-10 border-4 border-romantic-rose/30 border-t-romantic-rose rounded-full animate-spin" />
          ) : (
            <>
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-romantic-wine">
                <Upload className="w-6 h-6" />
              </div>
              <div>
                <p className="font-medium text-gray-700">
                  {currentUrl ? 'Substituir arquivo' : 'Selecionar arquivo'}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Toque para abrir a galeria
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {error && (
        <p className="mt-3 text-sm text-red-600 bg-red-50 p-2 rounded-lg border border-red-100">
          {error}
        </p>
      )}
    </div>
  );
}
