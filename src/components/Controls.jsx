import React from 'react';

// Controls component with Random and Reset buttons
function Controls({ onRandom, onReset }) {
  return (
    <div className="controls-container">
      <button className="control-btn random-btn" onClick={onRandom}>
        🎲 Random Color
      </button>
      <button className="control-btn reset-btn" onClick={onReset}>
        🔄 Reset to White
      </button>
    </div>
  );
}

export default Controls;
