# Project Structure

This project follows React best practices with a clean, modular architecture.

## Folder Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.js       # App header with title
│   ├── ControlPanel.js # Meme controls (text, colors, buttons)
│   ├── MemeCanvas.js   # Canvas preview component
│   ├── MemeGallery.js  # Recent memes gallery
│   ├── ShareModal.js   # Social sharing modal
│   └── Footer.js       # App footer
│
├── hooks/              # Custom React hooks
│   └── useMemeGenerator.js  # Main meme generation logic
│
├── utils/              # Utility functions
│   ├── storage.js      # localStorage wrapper
│   └── canvas.js       # Canvas drawing utilities
│
├── App.js              # Main app component
├── MemeGenerator.js    # Main page component
└── index.js           # App entry point
```

## Components

### Header
- Simple presentational component
- Displays app title and description

### ControlPanel
- Handles all user inputs (text, colors, font size)
- Manages file upload
- Action buttons (save, download, share, reset)

### MemeCanvas
- Displays the meme preview
- Uses canvas ref from the hook

### MemeGallery
- Shows recent saved memes (max 6)
- Click to load meme into editor
- Delete button on hover

### ShareModal
- Social media sharing options
- Facebook, Instagram, LinkedIn
- Copy link functionality

### Footer
- App footer with project info

## Custom Hooks

### useMemeGenerator
Manages all meme-related state and operations:
- Image upload and processing
- Text and styling state
- Canvas drawing
- Save/load/delete operations
- Duplicate detection

## Utilities

### storage.js
- localStorage wrapper with Promise-based API
- Methods: `set`, `get`, `delete`, `list`

### canvas.js
- `drawMemeOnCanvas()` - Draws meme text on canvas
- `downloadCanvasAsImage()` - Downloads canvas as PNG
- `loadImageFromFile()` - Loads image from file input

## Benefits of This Structure

1. **Separation of Concerns**: Each file has a single responsibility
2. **Reusability**: Components can be easily reused
3. **Maintainability**: Easy to locate and update code
4. **Testability**: Each module can be tested independently
5. **Scalability**: Easy to add new features
6. **Clean Code**: Follows React best practices
