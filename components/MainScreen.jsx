import React from 'react';

function MainScreen({ notes, colorMap, onOpenNote, onAddNote, isDarkMode, onToggleTheme }) {
  return (
    <div className="screen active">
      <div className="header">
        <h2>Заметки</h2>
        <div className="theme-toggle">
          <img src={`${process.env.PUBLIC_URL}/Vector 2.png`} alt="Moon" className="icon-moon icon-dark" />
          <img src={`${process.env.PUBLIC_URL}/Vector 2d.png`} alt="Sun" className="icon-moon icon-light" />
          <label className="switch">
            <input type="checkbox" checked={isDarkMode} onChange={onToggleTheme} />
            <span className="slider round"></span>
          </label>
        </div>
      </div>
      <div className="notes-list">
        {notes.map(note => (
          <div
            key={note.id}
            className="note-item"
            style={{ backgroundColor: colorMap[note.color].bg, color: colorMap[note.color].text }}
            onClick={() => onOpenNote(note.id)}
          >
            <div className="color-dot" style={{ backgroundColor: colorMap[note.color].dot }}></div>
            <span>{note.title}</span>
          </div>
        ))}
      </div>
      <div className="add-button" onClick={onAddNote}>
        <img src={`${process.env.PUBLIC_URL}/plus.png`} alt="Add" className="icon-add icon-dark" />
        <img src={`${process.env.PUBLIC_URL}/plusd.png`} alt="Add" className="icon-add icon-light" />
      </div>
    </div>
  );
}

export default MainScreen;