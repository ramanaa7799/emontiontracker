import React, { useState, useEffect } from 'react';
import MoodSelector from './components/MoodSelector';
import JournalForm from './components/JournalForm';
import EntryList from './components/EntryList';

const App = () => {
  const [mood, setMood] = useState('');
  const [entries, setEntries] = useState(() => {
    const saved = localStorage.getItem('journalEntries');
    return saved ? JSON.parse(saved) : [];
  });

  const addEntry = (text) => {
    const newEntry = {
      id: Date.now(),
      mood,
      text,
      date: new Date().toLocaleDateString(),
    };
    setEntries([newEntry, ...entries]);
    setMood('');
  };

  useEffect(() => {
    localStorage.setItem('journalEntries', JSON.stringify(entries));
  }, [entries]);

  return (
    <div className="app">
      <h1>Mood Journal</h1>
      <MoodSelector selectedMood={mood} setMood={setMood} />
      <JournalForm mood={mood} addEntry={addEntry} />
      <EntryList entries={entries} />
    </div>
  );
};

export default App;
