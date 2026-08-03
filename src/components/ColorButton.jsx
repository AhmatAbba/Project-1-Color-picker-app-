import React from 'react';

// Single color button component
function ColorButton({ color, isSelected, onClick }) {
  return (
    <button
      className={`color-btn ${isSelected ? 'selected' : ''}`}
      style={{ backgroundColor: color.hex }}
      onClick={() => onClick(color)}
      title={color.name}
    >
      <span className="btn-label">{color.name}</span>
    </button>
  );
}

export default ColorButton;
