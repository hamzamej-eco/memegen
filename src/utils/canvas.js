// Canvas drawing utilities
export const drawMemeOnCanvas = (canvas, image, topText, bottomText, fontSize, textColor) => {
  if (!canvas || !image) return;

  const ctx = canvas.getContext('2d');
  canvas.width = image.width;
  canvas.height = image.height;

  ctx.drawImage(image, 0, 0);

  ctx.fillStyle = textColor;
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = fontSize / 20;
  ctx.font = `bold ${fontSize}px Impact, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';

  if (topText) {
    const x = canvas.width / 2;
    const y = 20;
    ctx.strokeText(topText.toUpperCase(), x, y);
    ctx.fillText(topText.toUpperCase(), x, y);
  }

  if (bottomText) {
    const x = canvas.width / 2;
    const y = canvas.height - fontSize - 20;
    ctx.strokeText(bottomText.toUpperCase(), x, y);
    ctx.fillText(bottomText.toUpperCase(), x, y);
  }
};

// Download canvas as image
export const downloadCanvasAsImage = (canvas, filename = `meme-${Date.now()}.png`) => {
  if (!canvas) return;

  canvas.toBlob((blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  });
};

// Load image from file
export const loadImageFromFile = (file) => {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('Invalid file type'));
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = event.target.result;
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
};
