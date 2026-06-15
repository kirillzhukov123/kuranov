import React, { useState } from 'react';
import Modal from './Modal';

function NoteScreen({ note, colorMap, onUpdateNote, onDeleteNote, onOpenSettings, onGoBack, onRename, isDarkMode }) {
  const [showRenameModal, setShowRenameModal] = useState(false);
  const [tempTitle, setTempTitle] = useState(note.title);

  const handleTextChange = (e) => {
    onUpdateNote(note.id, { text: e.target.value });
  };

  const handleRenameSave = () => {
    if (tempTitle.trim()) onRename(tempTitle.trim());
    else onRename('Заметка');
    setShowRenameModal(false);
  };

  return (
    <div className="screen active">
      <div className="header note-header">
        <button className="back-btn" onClick={onGoBack}>↩</button>
        <div className="note-title-pill" style={{ backgroundColor: colorMap[note.color].bg }} onClick={() => setShowRenameModal(true)}>
          <div className="color-dot" style={{ backgroundColor: colorMap[note.color].dot }}></div>
          <span className="editable-title">{note.title}</span>
          <button className="menu-btn" onClick={onOpenSettings}>
            <img src={`${process.env.PUBLIC_URL}/Frame 5.png`} alt="Options" />
          </button>
        </div>
      </div>
      <div className="note-content">
        <textarea
          value={note.text}
          onChange={handleTextChange}
          placeholder="Начните ввод..."
          style={{ fontFamily: note.fontFamily + ', sans-serif', fontSize: note.fontSize }}
        />
        <div className="action-buttons-right">
          <img src={`${process.env.PUBLIC_URL}/micro.png`} alt="Microphone" className="icon-action icon-micro icon-dark" />
          <img src={`${process.env.PUBLIC_URL}/microd.png`} alt="Microphone" className="icon-action icon-micro icon-light" />
          <img src={`${process.env.PUBLIC_URL}/Vector.png`} alt="Camera" className="icon-action icon-camera icon-dark" />
          <img src={`${process.env.PUBLIC_URL}/Vectord.png`} alt="Camera" className="icon-action icon-camera icon-light" />
        </div>
        <div className="action-buttons-left">
          <button className="trash-btn" onClick={() => { if (window.confirm('Удалить заметку?')) onDeleteNote(); }}>
            <img src={`${process.env.PUBLIC_URL}/trash.png`} alt="Delete" className="icon-trash" />
          </button>
        </div>
      </div>

      {showRenameModal && (
        <Modal title="Название заметки" onClose={() => setShowRenameModal(false)}>
          <input
            type="text"
            className="rename-input"
            value={tempTitle}
            onChange={(e) => setTempTitle(e.target.value)}
            placeholder="Введите название"
          />
          <button className="rename-save-btn" onClick={handleRenameSave}>Сохранить</button>
        </Modal>
      )}
    </div>
  );
}

export default NoteScreen;