'use client';

import { useState, useCallback } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { uploadImageToPinata } from '../lib/pinata';

interface ImageUploaderProps {
  onImageUpload: (url: string) => void;
  onImageRemove: () => void;
  uploadedImageUrl?: string;
}

export function ImageUploader({ onImageUpload, onImageRemove, uploadedImageUrl }: ImageUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const handleFileUpload = useCallback(async (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }

    setIsUploading(true);
    try {
      const url = await uploadImageToPinata(file);
      onImageUpload(url);
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Failed to upload image. Please try again.');
    } finally {
      setIsUploading(false);
    }
  }, [onImageUpload]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  }, [handleFileUpload]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  }, [handleFileUpload]);

  if (uploadedImageUrl) {
    return (
      <div className="card p-4 relative">
        <img
          src={uploadedImageUrl}
          alt="Uploaded product"
          className="w-full h-48 object-cover rounded-lg"
        />
        <button
          onClick={onImageRemove}
          className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
        <div className="mt-3 text-sm text-textSecondary">
          ✅ Product image uploaded successfully
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`upload-area ${dragOver ? 'border-primary bg-primary/5' : ''} ${isUploading ? 'opacity-50' : ''}`}
      onDrop={handleDrop}
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
    >
      <input
        type="file"
        accept="image/*"
        onChange={handleFileInput}
        className="hidden"
        id="image-upload"
        disabled={isUploading}
      />
      
      <label htmlFor="image-upload" className="cursor-pointer block">
        <div className="flex flex-col items-center space-y-4">
          {isUploading ? (
            <div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          ) : (
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <Upload className="w-8 h-8 text-primary" />
            </div>
          )}
          
          <div className="text-center">
            <h3 className="text-lg font-medium text-textPrimary mb-2">
              {isUploading ? 'Uploading...' : 'Upload Product Image'}
            </h3>
            <p className="text-textSecondary">
              Drop your image here or click to browse
            </p>
            <p className="text-xs text-textSecondary mt-2">
              Supports PNG, JPG, WebP up to 10MB
            </p>
          </div>
        </div>
      </label>
    </div>
  );
}
