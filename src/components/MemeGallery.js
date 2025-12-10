import React from 'react';
import { Trash2 } from 'lucide-react';

const MemeGallery = ({ memes, onMemeClick, onMemeDelete }) => {
  return (
    <div className="bg-white rounded-lg shadow-2xl p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Mèmes récents ({memes.length})
      </h2>

      {memes.length === 0 ? (
        <p className="text-center text-gray-400 py-8">
          Vos mèmes récents apparaîtront ici automatiquement
        </p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {memes.map((meme) => (
            <div
              key={meme.id}
              className="relative group cursor-pointer rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-200 border-2 border-transparent hover:border-purple-500"
              onClick={() => onMemeClick(meme)}
            >
              <img
                src={meme.image}
                alt="Meme"
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-200 flex items-center justify-center">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onMemeDelete(meme.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 bg-red-500 hover:bg-red-600 text-white p-3 rounded-full transition-all duration-200 transform hover:scale-110"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MemeGallery;
