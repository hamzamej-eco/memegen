import React, { useRef } from 'react';
import { Upload, Type, Palette, Save, Download, Share2, Trash2 } from 'lucide-react';

const ControlPanel = ({
  topText,
  bottomText,
  fontSize,
  textColor,
  hasImage,
  onTopTextChange,
  onBottomTextChange,
  onFontSizeChange,
  onTextColorChange,
  onImageUpload,
  onSave,
  onDownload,
  onShare,
  onReset
}) => {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      onImageUpload(file);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-2xl p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <Type className="w-6 h-6" />
        Contrôles
      </h2>

      {/* Upload Button */}
      <div className="mb-6">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg"
        >
          <Upload className="w-5 h-5" />
          Télécharger une image
        </button>
      </div>

      {/* Text Inputs */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Texte du haut
          </label>
          <input
            type="text"
            value={topText}
            onChange={(e) => onTopTextChange(e.target.value)}
            placeholder="TEXTE SUPÉRIEUR"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Texte du bas
          </label>
          <input
            type="text"
            value={bottomText}
            onChange={(e) => onBottomTextChange(e.target.value)}
            placeholder="TEXTE INFÉRIEUR"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Taille de police: {fontSize}px
          </label>
          <input
            type="range"
            min="20"
            max="80"
            value={fontSize}
            onChange={(e) => onFontSizeChange(Number(e.target.value))}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
            <Palette className="w-4 h-4" />
            Couleur du texte
          </label>
          <div className="flex gap-2">
            <input
              type="color"
              value={textColor}
              onChange={(e) => onTextColorChange(e.target.value)}
              className="w-12 h-10 rounded cursor-pointer"
            />
            <input
              type="text"
              value={textColor}
              onChange={(e) => onTextColorChange(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 space-y-3">
        <button
          onClick={onSave}
          disabled={!hasImage}
          className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg"
        >
          <Save className="w-5 h-5" />
          Sauvegarder
        </button>

        <button
          onClick={onDownload}
          disabled={!hasImage}
          className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg"
        >
          <Download className="w-5 h-5" />
          Télécharger
        </button>

        <button
          onClick={onShare}
          disabled={!hasImage}
          className="w-full bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg"
        >
          <Share2 className="w-5 h-5" />
          Partager
        </button>

        <button
          onClick={onReset}
          className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg"
        >
          <Trash2 className="w-5 h-5" />
          Réinitialiser
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;
