import React, { useState } from 'react';
import Modal from './Modal';

const fontFamilies = ['Rubik', 'Times New Roman', 'Arial', 'Courier New'];
const fontSizes = ['12px', '14px', '16px', '18px', '20px', '24px', '28px', '32px', '36px'];
const monthsList = ['Января', 'Февраля', 'Марта', 'Апреля', 'Мая', 'Июня', 'Июля', 'Августа', 'Сентября', 'Октября', 'Ноября', 'Декабря'];

function SettingsScreen({ note, colorMap, onUpdateNote, onGoBack, isDarkMode }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalItems, setModalItems] = useState([]);
  const [modalSelected, setModalSelected] = useState('');
  const [modalCallback, setModalCallback] = useState(null);

  const openModal = (title, items, selected, callback) => {
    setModalTitle(title);
    setModalItems(items);
    setModalSelected(selected);
    setModalCallback(() => callback);
    setModalVisible(true);
  };

  const closeModal = () => setModalVisible(false);

  const handleColorSelect = (color) => {
    onUpdateNote(note.id, { color });
  };

  const handleFontFamilySelect = (family) => {
    onUpdateNote(note.id, { fontFamily: family });
  };

  const handleFontSizeSelect = (size) => {
    onUpdateNote(note.id, { fontSize: size });
  };

  const handleTimerPartSelect = (part, value) => {
    const newReminder = { ...note.reminder, [part]: value };
    onUpdateNote(note.id, { reminder: newReminder });
  };

  const getDaysInMonth = (month) => {
    const monthIndex = monthsList.indexOf(month);
    if (monthIndex === -1) return 31;
    return new Date(2025, monthIndex + 1, 0).getDate();
  };

  return (
    <div className="screen active">
      <div className="header settings-header">
        <button className="back-btn" onClick={onGoBack}>↩</button>
        <h2>Настройки</h2>
      </div>
      <div className="settings-list">
        <div className={`setting-item order-item bg-${note.color}`}>
          <div className="dots-container">
            {['red', 'orange', 'yellow', 'green'].map(col => (
              <div
                key={col}
                className={`color-dot color-opt ${col} ${note.color === col ? 'selected' : ''}`}
                onClick={() => handleColorSelect(col)}
              ></div>
            ))}
          </div>
          <span>Порядок</span>
        </div>

        <div className="setting-item clickable" onClick={() => openModal('Выберите гарнитуру', fontFamilies, note.fontFamily, handleFontFamilySelect)}>
          <div className="setting-text">
            <small>Шрифт</small>
            <div className="font-row">
              <span>{note.fontFamily}</span>
              <span className="font-size-value" onClick={(e) => { e.stopPropagation(); openModal('Выберите размер', fontSizes, note.fontSize, handleFontSizeSelect); }}>{note.fontSize}</span>
            </div>
          </div>
          <span className="arrow">›</span>
        </div>

        <div className="setting-item timer-item">
          <div className="setting-text">
            <small>Таймер напоминания</small>
            <div className="timer-inputs">
              <span className="timer-part" onClick={() => {
                const timeOptions = [];
                for (let h = 0; h < 24; h++) {
                  for (let m = 0; m < 60; m += 15) {
                    timeOptions.push(`${h < 10 ? '0' + h : h}:${m < 10 ? '0' + m : m}`);
                  }
                }
                openModal('Выберите время', timeOptions, note.reminder.time, (val) => handleTimerPartSelect('time', val));
              }}>{note.reminder.time}</span>
              <span className="timer-part" onClick={() => {
                const days = [];
                for (let d = 1; d <= getDaysInMonth(note.reminder.month); d++) days.push(String(d));
                openModal('Выберите день', days, note.reminder.day, (val) => handleTimerPartSelect('day', val));
              }}>{note.reminder.day}</span>
              <span className="timer-part" onClick={() => {
                openModal('Выберите месяц', monthsList, note.reminder.month, (val) => handleTimerPartSelect('month', val));
              }}>{note.reminder.month}</span>
            </div>
          </div>
        </div>

        <div className="setting-item clickable" id="notif-setting">
          <div className="setting-text">
            <small>Уведомления</small>
            <div>Вибрация 
              <label className="switch small-switch">
                <input type="checkbox" defaultChecked id="vibrate-switch" />
                <span className="slider round blue-slider"></span>
              </label>
            </div>
          </div>
          <img src={`${process.env.PUBLIC_URL}/Group 10.png`} alt="Bell" className="icon-bell icon-dark" />
          <img src={`${process.env.PUBLIC_URL}/Group 10d.png`} alt="Bell" className="icon-bell icon-light" />
          <span className="arrow">›</span>
        </div>

        <div className="setting-item clickable">
          <div className="setting-text">
            <small>Фон</small>
            <div>Стандартный</div>
          </div>
          <img src={`${process.env.PUBLIC_URL}/Vector.png`} alt="Moon" className="icon-moon icon-dark" />
        </div>
      </div>

      {modalVisible && (
        <Modal title={modalTitle} onClose={closeModal} items={modalItems} selected={modalSelected} onSelect={(val) => { modalCallback(val); closeModal(); }} />
      )}
    </div>
  );
}

export default SettingsScreen;