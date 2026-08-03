import { useState } from 'react';
import ColorBox from './components/ColorBox';
import ColorButton from './components/ColorButton';
import Controls from './components/Controls';
import './App.css';

// Preset color options (at least 10 colors)
const COLOR_PALETTE = [
  { name: 'Red', hex: '#E63946' },
  { name: 'Ocean Blue', hex: '#1D3557' },
  { name: 'Emerald Green', hex: '#2A9D8F' },
  { name: 'Sunny Yellow', hex: '#E9C46A' },
  { name: 'Orange', hex: '#F4A261' },
  { name: 'Purple', hex: '#6C5CE7' },
  { name: 'Hot Pink', hex: '#FF7675' },
  { name: 'Teal', hex: '#00B894' },
  { name: 'Sky Blue', hex: '#0984E3' },
  { name: 'Coral', hex: '#FD79A8' },
  { name: 'Lavender', hex: '#A29BFE' },
  { name: 'Dark Gray', hex: '#2D3436' }
];

// Default starting color (White)
const DEFAULT_COLOR = { name: 'White', hex: '#FFFFFF' };

function App() {
  // State for current active color
  const [currentColor, setCurrentColor] = useState(DEFAULT_COLOR);

  // Select a color from palette
  const handleSelectColor = (color) => {
    setCurrentColor(color);
  };

  // Select a random color from palette
  const handleRandomColor = () => {
    const randomIndex = Math.floor(Math.random() * COLOR_PALETTE.length);
    setCurrentColor(COLOR_PALETTE[randomIndex]);
  };

  // Reset back to default white
  const handleReset = () => {
    setCurrentColor(DEFAULT_COLOR);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🎨 Color Picker App</h1>
        <p>Click a color button or try a random color!</p>
      </header>

      <main className="app-main">
        {/* Main Preview Box */}
        <ColorBox currentColor={currentColor} />

        {/* Action Controls */}
        <Controls onRandom={handleRandomColor} onReset={handleReset} />

        {/* Color Palette Grid */}
        <div className="palette-section">
          <h3>Select a Color</h3>
          <div className="buttons-grid">
            {COLOR_PALETTE.map((color) => (
              <ColorButton
                key={color.hex}
                color={color}
                isSelected={currentColor.hex === color.hex}
                onClick={handleSelectColor}
              />
            ))}
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>Project 1(Color picker app)
        </p>
      </footer>
    </div>
  );
}

export default App;
