import React, { useState, useEffect } from 'react';
import MainScreen from './components/MainScreen';
import NoteScreen from './components/NoteScreen';
import SettingsScreen from './components/SettingsScreen';
import './App.css';

const colorMap = {
  red: { bg: '#8c2a2a', dot: '#ff4d4d', text: '#ffffff' },
  orange: { bg: '#996633', dot: '#ffb34d', text: '#ffffff' },
  yellow: { bg: '#908b29', dot: '#ffff66', text: '#ffffff' },
  green: { bg: '#1d572c', dot: '#4dff80', text: '#ffffff' },
  white: { bg: '#cccccc', dot: '#ffffff', text: '#000000' }
};

const colorOrder = ['red', 'orange', 'yellow', 'green', 'white'];

const initialNotes = [
  { id: 1, title: 'Позвонить маме', color: 'red', text: 'Спросить про погоду', fontFamily: 'Rubik', fontSize: '36px', reminder: { time: '13:30', day: '3', month: 'Декабря' } },
  { id: 2, title: 'Запись к врачу', color: 'orange', text: 'Прием в 15:00, ул. Ленина 10', fontFamily: 'Rubik', fontSize: '36px', reminder: { time: '14:00', day: '4', month: 'Января' } },
  { id: 3, title: 'Список покупок', color: 'yellow', text: 'Молоко, Хлеб, Сыр, Яблоки', fontFamily: 'Rubik', fontSize: '36px', reminder: { time: '09:15', day: '15', month: 'Марта' } },
  { id: 4, title: 'Номера важные', color: 'green', text: 'Иван: +8800535353\nОфис: 223-322', fontFamily: 'Rubik', fontSize: '36px', reminder: { time: '18:45', day: '20', month: 'Июня' } }
];

function App() {
  const [notes, setNotes] = useState(initialNotes);
  const [currentScreen, setCurrentScreen] = useState('main');
  const [currentNoteId, setCurrentNoteId] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const container = document.getElementById('app-container');
    if (container) {
      if (isDarkMode) {
        container.classList.add('dark-mode');
        container.classList.remove('light-mode');
      } else {
        container.classList.add('light-mode');
        container.classList.remove('dark-mode');
      }
    }
  }, [isDarkMode]);

  const findNoteById = (id) => notes.find(note => note.id === id);

  const addNote = (newNote) => {
    setNotes([...notes, newNote]);
  };

  const updateNote = (id, updatedFields) => {
    setNotes(notes.map(note => note.id === id ? { ...note, ...updatedFields } : note));
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const sortNotesByColor = (notesArray) => {
    return [...notesArray].sort((a, b) => {
      let indexA = colorOrder.indexOf(a.color);
      let indexB = colorOrder.indexOf(b.color);
      if (indexA === -1) indexA = 999;
      if (indexB === -1) indexB = 999;
      return indexA - indexB;
    });
  };

  const openNote = (id) => {
    setCurrentNoteId(id);
    setCurrentScreen('note');
  };

  const openSettings = () => {
    setCurrentScreen('settings');
  };

  const goBack = () => {
    setCurrentScreen('main');
  };

  const goToNoteFromSettings = () => {
    setCurrentScreen('note');
  };

  return (
    <div className="watch-container dark-mode" id="app-container">
      {currentScreen === 'main' && (
        <MainScreen
          notes={sortNotesByColor(notes)}
          colorMap={colorMap}
          onOpenNote={openNote}
          onAddNote={() => {
            const newId = Date.now();
            const newNote = {
              id: newId,
              title: 'Новая заметка',
              color: 'white',
              text: '',
              fontFamily: 'Rubik',
              fontSize: '36px',
              reminder: { time: '12:00', day: '1', month: 'Января' }
            };
            addNote(newNote);
            openNote(newId);
          }}
          isDarkMode={isDarkMode}
          onToggleTheme={() => setIsDarkMode(!isDarkMode)}
        />
      )}
      {currentScreen === 'note' && (
        <NoteScreen
          note={findNoteById(currentNoteId)}
          colorMap={colorMap}
          onUpdateNote={updateNote}
          onDeleteNote={() => {
            deleteNote(currentNoteId);
            goBack();
          }}
          onOpenSettings={openSettings}
          onGoBack={goBack}
          onRename={(newTitle) => updateNote(currentNoteId, { title: newTitle })}
          isDarkMode={isDarkMode}
        />
      )}
      {currentScreen === 'settings' && (
        <SettingsScreen
          note={findNoteById(currentNoteId)}
          colorMap={colorMap}
          onUpdateNote={updateNote}
          onGoBack={goToNoteFromSettings}
          isDarkMode={isDarkMode}
        />
      )}
    </div>
  );
}

export default App;