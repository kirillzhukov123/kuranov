import React from 'react';

function Modal({ title, onClose, items, selected, onSelect, children }) {
  return (
    <div className="modal-overlay" style={{ display: 'flex' }} onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        {items ? (
          <div className="modal-list">
            {items.map(item => (
              <div
                key={item}
                className={`modal-list-item ${item === selected ? 'selected' : ''}`}
                onClick={() => onSelect(item)}
              >
                {item}
              </div>
            ))}
          </div>
        ) : (
          <div className="modal-list" style={{ padding: '16px' }}>
            {children}
          </div>
        )}
      </div>
    </div>
  );
}

export default Modal;