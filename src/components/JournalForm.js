import React, { useState } from 'react';

const JournalForm = ({ mood, addEntry }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text || !mood) return alert("Please select a mood and write something!");
    addEntry(text);
    setText('');
  };

  return (
    <form className="journal-form" onSubmit={handleSubmit}>
      <textarea
        placeholder="Write your thoughts..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      ></textarea>
      <button type="submit">Add Entry</button>
    </form>
  );
};

export default JournalForm;
