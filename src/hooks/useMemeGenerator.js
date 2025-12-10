import { useState, useEffect, useRef } from 'react';
import storage from '../utils/storage';
import { drawMemeOnCanvas, downloadCanvasAsImage, loadImageFromFile } from '../utils/canvas';

export const useMemeGenerator = () => {
  const [image, setImage] = useState(null);
  const [topText, setTopText] = useState('');
  const [bottomText, setBottomText] = useState('');
  const [fontSize, setFontSize] = useState(48);
  const [textColor, setTextColor] = useState('#FFFFFF');
  const [recentMemes, setRecentMemes] = useState([]);
  const canvasRef = useRef(null);

  useEffect(() => {
    loadRecentMemes();
  }, []);

  useEffect(() => {
    if (image) {
      drawMeme();
    }
  }, [image, topText, bottomText, fontSize, textColor]);

  const loadRecentMemes = async () => {
    try {
      const keys = await storage.list('meme:');
      if (keys && keys.keys) {
        const memes = [];
        for (const key of keys.keys) {
          try {
            const result = await storage.get(key);
            if (result && result.value) {
              memes.push(JSON.parse(result.value));
            }
          } catch (err) {
            console.log('Error loading meme:', err);
          }
        }
        setRecentMemes(memes.sort((a, b) => b.timestamp - a.timestamp).slice(0, 6));
      }
    } catch (error) {
      console.log('Storage not available:', error);
    }
  };

  const handleImageUpload = async (file) => {
    try {
      const img = await loadImageFromFile(file);
      setImage(img);
      setTopText('');
      setBottomText('');
    } catch (error) {
      console.error('Error loading image:', error);
    }
  };

  const drawMeme = () => {
    drawMemeOnCanvas(canvasRef.current, image, topText, bottomText, fontSize, textColor);
  };

  const saveMeme = async (checkDuplicate = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dataUrl = canvas.toDataURL('image/png');

    // If checkDuplicate is true, check if this exact meme already exists
    if (checkDuplicate) {
      try {
        const keys = await storage.list('meme:');
        if (keys && keys.keys) {
          for (const key of keys.keys) {
            const result = await storage.get(key);
            if (result && result.value) {
              const existingMeme = JSON.parse(result.value);
              // Check if image, topText, and bottomText are exactly the same
              if (
                existingMeme.image === dataUrl &&
                existingMeme.topText === topText &&
                existingMeme.bottomText === bottomText
              ) {
                // Meme already exists, don't save duplicate
                return;
              }
            }
          }
        }
      } catch (err) {
        console.log('Error checking duplicates:', err);
      }
    }

    const memeData = {
      id: `meme:${Date.now()}`,
      image: dataUrl,
      topText,
      bottomText,
      timestamp: Date.now()
    };

    try {
      await storage.set(memeData.id, JSON.stringify(memeData));
      await loadRecentMemes();
    } catch (error) {
      console.error('Error saving meme:', error);
    }
  };

  const downloadMeme = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Save to gallery before downloading (silently, with duplicate check)
    await saveMeme(true);
    downloadCanvasAsImage(canvas);
  };

  const deleteMeme = async (memeId) => {
    try {
      await storage.delete(memeId);
      await loadRecentMemes();
    } catch (error) {
      console.error('Error deleting meme:', error);
    }
  };

  const loadMemeToEditor = (meme) => {
    const img = new Image();
    img.onload = () => {
      setImage(img);
      setTopText(meme.topText);
      setBottomText(meme.bottomText);
    };
    img.src = meme.image;
  };

  const resetEditor = () => {
    setImage(null);
    setTopText('');
    setBottomText('');
    setFontSize(48);
    setTextColor('#FFFFFF');
  };

  return {
    // State
    image,
    topText,
    bottomText,
    fontSize,
    textColor,
    recentMemes,
    canvasRef,
    
    // State setters
    setTopText,
    setBottomText,
    setFontSize,
    setTextColor,
    
    // Methods
    handleImageUpload,
    saveMeme,
    downloadMeme,
    deleteMeme,
    loadMemeToEditor,
    resetEditor
  };
};
