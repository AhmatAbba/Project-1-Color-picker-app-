import React from 'react';

// Color box preview component
function ColorBox({ currentColor }) {
  // Check if background color is very light (like white) to adjust text contrast if needed
  const isLightColor = currentColor.hex.toLowerCase() === '#ffffff' || currentColor.hex.toLowerCase() === '#ffffff';

  return (
    <div className="preview-container">
      {/* Large color preview box */}
      <div
        className="color-preview"
        style={{ backgroundColor: currentColor.hex }}
      >
        <span className={`preview-hex ${isLightColor ? 'dark-text' : 'light-text'}`}>
          {currentColor.hex}
        </span>
      </div>

      {/* Info card below preview */}
      <div className="color-info">
        <h2>Current Color: {currentColor.name}</h2>
        <p className="hex-code">HEX Code: <code>{currentColor.hex}</code></p>
      </div>
    </div>
  );
}

export default ColorBox;
