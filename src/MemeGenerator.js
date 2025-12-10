import React, { useState } from 'react';
import { useMemeGenerator } from './hooks/useMemeGenerator';
import Header from './components/Header';
import ControlPanel from './components/ControlPanel';
import MemeCanvas from './components/MemeCanvas';
import MemeGallery from './components/MemeGallery';
import ShareModal from './components/ShareModal';
import Footer from './components/Footer';

const MemeGenerator = () => {
  const [showShareMenu, setShowShareMenu] = useState(false);

  const {
    image,
    topText,
    bottomText,
    fontSize,
    textColor,
    recentMemes,
    canvasRef,
    setTopText,
    setBottomText,
    setFontSize,
    setTextColor,
    handleImageUpload,
    saveMeme,
    downloadMeme,
    deleteMeme,
    loadMemeToEditor,
    resetEditor
  } = useMemeGenerator();

  const handleShare = async () => {
    await saveMeme(true);
    setShowShareMenu(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 p-4">
      <div className="max-w-7xl mx-auto">
        <Header />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Control Panel */}
          <div className="lg:col-span-1 space-y-4">
            <ControlPanel
              topText={topText}
              bottomText={bottomText}
              fontSize={fontSize}
              textColor={textColor}
              hasImage={!!image}
              onTopTextChange={setTopText}
              onBottomTextChange={setBottomText}
              onFontSizeChange={setFontSize}
              onTextColorChange={setTextColor}
              onImageUpload={handleImageUpload}
              onSave={() => saveMeme(false)}
              onDownload={downloadMeme}
              onShare={handleShare}
              onReset={resetEditor}
            />
          </div>

          {/* Canvas and Gallery */}
          <div className="lg:col-span-2 space-y-6">
            <MemeCanvas canvasRef={canvasRef} hasImage={!!image} />
            <MemeGallery
              memes={recentMemes}
              onMemeClick={loadMemeToEditor}
              onMemeDelete={deleteMeme}
            />
          </div>
        </div>

        <ShareModal
          isOpen={showShareMenu}
          onClose={() => setShowShareMenu(false)}
          canvasRef={canvasRef}
          topText={topText}
          bottomText={bottomText}
        />

        <Footer />
      </div>
    </div>
  );
};

export default MemeGenerator;