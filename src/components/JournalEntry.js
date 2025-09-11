import React from 'react';

const JournalEntry = ({ entry }) => {
  return (
    <div className="journal-entry">
      <div className="entry-header">
        <span className="mood">{entry.mood}</span>
        <span className="date">{entry.date}</span>
      </div>
      <p>{entry.text}</p>
    </div>
  );
};

export default JournalEntry;
