import React from 'react';
import { Facebook, Instagram, Linkedin, Link } from 'lucide-react';
import { downloadCanvasAsImage } from '../utils/canvas';

const ShareModal = ({ isOpen, onClose, canvasRef, topText, bottomText }) => {
  if (!isOpen) return null;

  const shareToSocial = (platform) => {
    const text = encodeURIComponent(`Regardez mon mème! ${topText} ${bottomText}`);
    const url = encodeURIComponent(window.location.href);

    let shareUrl = '';

    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`;
        break;
      case 'instagram':
        // Instagram doesn't support direct URL sharing, so we download the image
        if (canvasRef.current) {
          downloadCanvasAsImage(canvasRef.current);
        }
        onClose();
        return;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
        break;
      case 'copy':
        navigator.clipboard.writeText(window.location.href);
        onClose();
        return;
      default:
        return;
    }

    window.open(shareUrl, '_blank', 'width=600,height=400');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl p-6 max-w-md w-full">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">
          Partager votre mème
        </h3>

        <div className="space-y-3">
          <button
            onClick={() => shareToSocial('facebook')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Facebook className="w-5 h-5" />
            Partager sur Facebook
          </button>

          <button
            onClick={() => shareToSocial('instagram')}
            className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 hover:from-purple-600 hover:via-pink-600 hover:to-orange-600 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Instagram className="w-5 h-5" />
            Partager sur Instagram
          </button>

          <button
            onClick={() => shareToSocial('linkedin')}
            className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Linkedin className="w-5 h-5" />
            Partager sur LinkedIn
          </button>

          <button
            onClick={() => shareToSocial('copy')}
            className="w-full bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Link className="w-5 h-5" />
            Copier le lien
          </button>

          <button
            onClick={onClose}
            className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShareModal;
