import React, { useRef, useState } from 'react';
import { UploadCloud, Image as ImageIcon, X } from 'lucide-react';
import { ImageState } from '../types';

interface ImageUploaderProps {
  imageState: ImageState;
  onImageChange: (newState: ImageState) => void;
  disabled?: boolean;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ imageState, onImageChange, disabled }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      onImageChange({
        file,
        previewUrl: URL.createObjectURL(file),
        base64: e.target?.result as string
      });
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleRemove = () => {
    onImageChange({ file: null, previewUrl: null, base64: null });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="w-full">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleChange}
        accept="image/*"
        className="hidden"
        disabled={disabled}
      />

      {!imageState.previewUrl ? (
        <div
          onClick={() => !disabled && fileInputRef.current?.click()}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`
            relative group cursor-pointer overflow-hidden rounded-3xl border-2 border-dashed transition-all duration-300 h-80 flex flex-col items-center justify-center
            ${isDragging 
              ? 'border-secondary bg-secondary/10' 
              : 'border-secondary/30 bg-secondary/5 hover:bg-secondary/10 hover:border-secondary/50'
            }
            ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
          `}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          
          <div className="relative z-10 flex flex-col items-center space-y-4 text-center p-6">
            <div className={`p-4 rounded-full transition-colors ${isDragging ? 'bg-secondary text-white' : 'bg-card text-muted-foreground group-hover:text-secondary'}`}>
              <UploadCloud size={32} />
            </div>
            <div className="space-y-1">
              <p className="text-lg font-medium text-foreground">
                Drop your image here
              </p>
              <p className="text-sm text-muted-foreground">
                or click to browse from your device
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative rounded-3xl overflow-hidden h-80 bg-card border border-border group">
          <img 
            src={imageState.previewUrl} 
            alt="Preview" 
            className="w-full h-full object-contain"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
             <p className="text-sm text-white font-medium truncate">
                {imageState.file?.name}
             </p>
          </div>

          <button
            onClick={handleRemove}
            disabled={disabled}
            className="absolute top-4 right-4 p-2 bg-white/80 hover:bg-red-500 hover:text-white text-gray-700 rounded-full backdrop-blur-md transition-all border border-gray-200"
          >
            <X size={20} />
          </button>
        </div>
      )}
    </div>
  );
};