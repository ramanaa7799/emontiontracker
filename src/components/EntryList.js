import React from 'react';
import JournalEntry from './JournalEntry';

const EntryList = ({ entries }) => {
  if (entries.length === 0) return <p>No entries yet.</p>;

  return (
    <div className="entry-list">
      <h2>Past Entries</h2>
      {entries.map((entry) => (
        <JournalEntry key={entry.id} entry={entry} />
      ))}
    </div>
  );
};

export default EntryList;
