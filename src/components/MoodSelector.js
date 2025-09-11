import React from 'react';

const moods = ['😊', '😔', '😡', '😴', '😃'];

const MoodSelector = ({ selectedMood, setMood }) => {
  return (
    <div className="mood-selector">
      <p>Select your mood:</p>
      <div className="mood-options">
        {moods.map((m) => (
          <button
            key={m}
            className={m === selectedMood ? 'selected' : ''}
            onClick={() => setMood(m)}
          >
            {m}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MoodSelector;
