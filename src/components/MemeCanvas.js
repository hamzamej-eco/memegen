import React from 'react';
import { Image as ImageIcon } from 'lucide-react';

const MemeCanvas = ({ canvasRef, hasImage }) => {
  return (
    <div className="bg-white rounded-lg shadow-2xl p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <ImageIcon className="w-6 h-6" />
        Aperçu en temps réel
      </h2>

      <div className="flex items-center justify-center bg-gray-100 rounded-lg p-8 min-h-96">
        {hasImage ? (
          <canvas
            ref={canvasRef}
            className="max-w-full h-auto rounded-lg shadow-lg"
          />
        ) : (
          <div className="text-center text-gray-400">
            <ImageIcon className="w-24 h-24 mx-auto mb-4 opacity-50" />
            <p className="text-xl font-medium">
              Téléchargez une image pour commencer
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MemeCanvas;
