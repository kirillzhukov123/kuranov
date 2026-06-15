var notesData = [
    { id: 1, title: 'Позвонить маме', color: 'red', text: 'Спросить про погоду', fontFamily: 'Rubik', fontSize: '36px', reminder: { time: '13:30', day: '3', month: 'Декабря' } },
    { id: 2, title: 'Запись к врачу', color: 'orange', text: 'Прием в 15:00, ул. Ленина 10', fontFamily: 'Rubik', fontSize: '36px', reminder: { time: '14:00', day: '4', month: 'Января' } },
    { id: 3, title: 'Список покупок', color: 'yellow', text: 'Молоко, Хлеб, Сыр, Яблоки', fontFamily: 'Rubik', fontSize: '36px', reminder: { time: '09:15', day: '15', month: 'Марта' } },
    { id: 4, title: 'Номера важные', color: 'green', text: 'Иван: +8800535353 \nОфис: 223-322', fontFamily: 'Rubik', fontSize: '36px', reminder: { time: '18:45', day: '20', month: 'Июня' } }
];

var colorMap = {
    red: { bg: '#8c2a2a', dot: '#ff4d4d', text: '#ffffff' },
    orange: { bg: '#996633', dot: '#ffb34d', text: '#ffffff' },
    yellow: { bg: '#908b29', dot: '#ffff66', text: '#ffffff' },
    green: { bg: '#1d572c', dot: '#4dff80', text: '#ffffff' },
    white: { bg: '#cccccc', dot: '#ffffff', text: '#000000' }
};

var colorOrder = ['red', 'orange', 'yellow', 'green', 'white'];

var currentEditingNoteId = null;

var fontFamilies = ['Rubik', 'Times New Roman', 'Arial', 'Courier New'];
var fontSizes = ['12px', '14px', '16px', '18px', '20px', '24px', '28px', '32px', '36px'];

var monthsList = ['Января', 'Февраля', 'Марта', 'Апреля', 'Мая', 'Июня', 'Июля', 'Августа', 'Сентября', 'Октября', 'Ноября', 'Декабря'];

function findNoteById(id) {
    for (var i = 0; i < notesData.length; i++) {
        if (notesData[i].id === id) return notesData[i];
    }
    return null;
}

function sortNotesByColor(notes) {
    return notes.sort(function(a, b) {
        var indexA = colorOrder.indexOf(a.color);
        var indexB = colorOrder.indexOf(b.color);
        if (indexA === -1) indexA = 999;
        if (indexB === -1) indexB = 999;
        return indexA - indexB;
    });
}

function renderMainNotesList() {
    var listContainer = document.getElementById('main-notes-list');
    if (!listContainer) return;
    while (listContainer.firstChild) listContainer.removeChild(listContainer.firstChild);
    var sortedNotes = sortNotesByColor(notesData.slice());
    for (var i = 0; i < sortedNotes.length; i++) {
        var note = sortedNotes[i];
        var noteItem = document.createElement('div');
        noteItem.className = 'note-item';
        noteItem.style.backgroundColor = colorMap[note.color].bg;
        noteItem.style.color = colorMap[note.color].text;
        noteItem.onclick = (function(id) { return function() { openNoteById(id); }; })(note.id);
        var colorDot = document.createElement('div');
        colorDot.className = 'color-dot';
        colorDot.style.backgroundColor = colorMap[note.color].dot;
        var textSpan = document.createElement('span');
        textSpan.textContent = note.title;
        noteItem.appendChild(colorDot);
        noteItem.appendChild(textSpan);
        listContainer.appendChild(noteItem);
    }
}

function openScreen(screenId) {
    var screens = document.querySelectorAll('.screen');
    for (var i = 0; i < screens.length; i++) screens[i].classList.remove('active');
    var targetScreen = document.getElementById(screenId);
    if (targetScreen) targetScreen.classList.add('active');
}

function applyFontToNote(note) {
    var textarea = document.getElementById('note-textarea');
    if (!textarea) return;
    var fontFamily = note.fontFamily || 'Rubik';
    var fontSize = note.fontSize || '36px';
    textarea.style.fontFamily = fontFamily + ', sans-serif';
    textarea.style.fontSize = fontSize;
}

function openNoteById(noteId) {
    var note = findNoteById(noteId);
    if (!note) return;
    currentEditingNoteId = noteId;
    document.getElementById('note-pill-title').innerText = note.title;
    document.getElementById('note-pill-dot').style.backgroundColor = colorMap[note.color].dot;
    document.getElementById('note-pill').style.backgroundColor = colorMap[note.color].bg;
    var textarea = document.getElementById('note-textarea');
    textarea.value = note.text;
    applyFontToNote(note);
    openScreen('note-screen');
}

function openSettingsForCurrentNote() {
    if (!currentEditingNoteId) return;
    var note = findNoteById(currentEditingNoteId);
    if (!note) return;
    updateSettingsColorDOM(note.color);
    document.getElementById('current-font-family').innerText = note.fontFamily || 'Rubik';
    document.getElementById('current-font-size').innerText = note.fontSize || '36px';
    var timerParts = document.querySelectorAll('.timer-part');
    if (timerParts.length === 3) {
        timerParts[0].innerText = note.reminder.time;
        timerParts[1].innerText = note.reminder.day;
        timerParts[2].innerText = note.reminder.month;
    }
    openScreen('settings-screen');
}

function updateSettingsColorDOM(colorName) {
    var orderItem = document.getElementById('order-setting-item');
    if (orderItem) {
        orderItem.className = 'setting-item order-item';
        orderItem.classList.add('bg-' + colorName);
    }
    var dots = document.querySelectorAll('.color-opt');
    for (var i = 0; i < dots.length; i++) {
        dots[i].classList.remove('selected');
        if (dots[i].getAttribute('data-color') === colorName) dots[i].classList.add('selected');
    }
}

function setNoteColor(newColorName) {
    if (!currentEditingNoteId) return;
    var note = findNoteById(currentEditingNoteId);
    if (!note) return;
    note.color = newColorName;
    updateSettingsColorDOM(newColorName);
    document.getElementById('note-pill-dot').style.backgroundColor = colorMap[newColorName].dot;
    document.getElementById('note-pill').style.backgroundColor = colorMap[newColorName].bg;
    renderMainNotesList();
}

function initThemeToggle() {
    var themeSwitch = document.getElementById('theme-switch');
    var appContainer = document.getElementById('app-container');
    if (themeSwitch && appContainer) {
        themeSwitch.addEventListener('change', function(e) {
            if (e.target.checked) {
                appContainer.classList.remove('light-mode');
                appContainer.classList.add('dark-mode');
            } else {
                appContainer.classList.remove('dark-mode');
                appContainer.classList.add('light-mode');
            }
        });
    }
}

function openModal(title, items, selectedValue, onSelect) {
    var overlay = document.getElementById('modal-overlay');
    var modalTitle = document.getElementById('modal-title');
    var modalList = document.getElementById('modal-list');
    modalTitle.innerText = title;
    modalList.innerHTML = '';
    for (var i = 0; i < items.length; i++) {
        var itemDiv = document.createElement('div');
        itemDiv.className = 'modal-list-item';
        if (items[i] === selectedValue) itemDiv.classList.add('selected');
        itemDiv.innerText = items[i];
        itemDiv.onclick = (function(val) { return function() { onSelect(val); closeModal(); }; })(items[i]);
        modalList.appendChild(itemDiv);
    }
    overlay.style.display = 'flex';
}

function closeModal() {
    document.getElementById('modal-overlay').style.display = 'none';
}

function closeRenameModal() {
    document.getElementById('rename-modal').style.display = 'none';
}

function saveCurrentNote() {
    if (!currentEditingNoteId) return;
    var note = findNoteById(currentEditingNoteId);
    if (note) {
        note.text = document.getElementById('note-textarea').value;
    }
}

function initSettingsListeners() {
    var fontFamilySetting = document.getElementById('font-family-setting');
    if (fontFamilySetting) {
        fontFamilySetting.addEventListener('click', function(e) {
            var note = findNoteById(currentEditingNoteId);
            if (!note) return;
            openModal('Выберите гарнитуру', fontFamilies, note.fontFamily, function(selected) {
                note.fontFamily = selected;
                document.getElementById('current-font-family').innerText = selected;
                applyFontToNote(note);
            });
        });
    }

    var fontSizeElem = document.getElementById('current-font-size');
    if (fontSizeElem) {
        fontSizeElem.addEventListener('click', function(e) {
            e.stopPropagation();
            var note = findNoteById(currentEditingNoteId);
            if (!note) return;
            openModal('Выберите размер', fontSizes, note.fontSize, function(selected) {
                note.fontSize = selected;
                document.getElementById('current-font-size').innerText = selected;
                applyFontToNote(note);
            });
        });
    }

    var timerParts = document.querySelectorAll('.timer-part');
    for (var i = 0; i < timerParts.length; i++) {
        timerParts[i].addEventListener('click', function(e) {
            e.stopPropagation();
            var part = this.getAttribute('data-part');
            var note = findNoteById(currentEditingNoteId);
            if (!note) return;
            if (part === 'time') {
                var timeOptions = [];
                for (var h = 0; h < 24; h++) {
                    for (var m = 0; m < 60; m += 15) {
                        var hourStr = h < 10 ? '0' + h : '' + h;
                        var minStr = m < 10 ? '0' + m : '' + m;
                        timeOptions.push(hourStr + ':' + minStr);
                    }
                }
                openModal('Выберите время', timeOptions, note.reminder.time, function(selectedTime) {
                    note.reminder.time = selectedTime;
                    this.innerText = selectedTime;
                }.bind(this));
            } else if (part === 'day') {
                var currentMonth = note.reminder.month;
                var monthIndex = monthsList.indexOf(currentMonth);
                if (monthIndex === -1) monthIndex = 0;
                var daysInMonth = new Date(2025, monthIndex + 1, 0).getDate();
                var dayOptions = [];
                for (var d = 1; d <= daysInMonth; d++) dayOptions.push('' + d);
                openModal('Выберите день', dayOptions, note.reminder.day, function(selectedDay) {
                    note.reminder.day = selectedDay;
                    this.innerText = selectedDay;
                }.bind(this));
            } else if (part === 'month') {
                openModal('Выберите месяц', monthsList, note.reminder.month, function(selectedMonth) {
                    note.reminder.month = selectedMonth;
                    this.innerText = selectedMonth;
                }.bind(this));
            }
        });
    }
}

function createNewNote() {
    var newId = Date.now();
    var newNote = {
        id: newId,
        title: 'Новая заметка',
        color: 'white',
        text: '',
        fontFamily: 'Rubik',
        fontSize: '36px',
        reminder: { time: '12:00', day: '1', month: 'Января' }
    };
    notesData.push(newNote);
    renderMainNotesList();
    openNoteById(newId);
}

function deleteCurrentNote() {
    if (!currentEditingNoteId) return;
    var confirmDelete = confirm('Удалить заметку?');
    if (!confirmDelete) return;
    for (var i = 0; i < notesData.length; i++) {
        if (notesData[i].id === currentEditingNoteId) {
            notesData.splice(i, 1);
            break;
        }
    }
    currentEditingNoteId = null;
    renderMainNotesList();
    openScreen('main-screen');
}

function renameCurrentNote() {
    var note = findNoteById(currentEditingNoteId);
    if (!note) return;
    var modal = document.getElementById('rename-modal');
    var input = document.getElementById('rename-input');
    input.value = note.title;
    modal.style.display = 'flex';
    var saveBtn = document.getElementById('rename-save');
    var newSave = saveBtn.cloneNode(true);
    saveBtn.parentNode.replaceChild(newSave, saveBtn);
    newSave.addEventListener('click', function() {
        var newTitle = input.value.trim();
        if (newTitle === '') newTitle = 'Заметка';
        note.title = newTitle;
        document.getElementById('note-pill-title').innerText = newTitle;
        renderMainNotesList();
        closeRenameModal();
    });
}

document.addEventListener('DOMContentLoaded', function() {
    renderMainNotesList();
    initThemeToggle();
    var textarea = document.getElementById('note-textarea');
    if (textarea) {
        textarea.addEventListener('input', function(e) {
            if (currentEditingNoteId) {
                var note = findNoteById(currentEditingNoteId);
                if (note) note.text = e.target.value;
            }
        });
    }
    initSettingsListeners();
    var microBtn = document.getElementById('micro-btn');
    if (microBtn) microBtn.addEventListener('click', function() { console.log('микрофон (концепт)'); });
    var cameraDark = document.querySelector('.icon-camera.icon-dark');
    var cameraLight = document.querySelector('.icon-camera.icon-light');
    if (cameraDark) cameraDark.addEventListener('click', function() { console.log('камера (концепт)'); });
    if (cameraLight) cameraLight.addEventListener('click', function() { console.log('камера (концепт)'); });
    var addBtn = document.getElementById('add-note-btn');
    if (addBtn) addBtn.addEventListener('click', createNewNote);
    var deleteBtn = document.getElementById('delete-note-btn');
    if (deleteBtn) deleteBtn.addEventListener('click', deleteCurrentNote);
    var titlePill = document.getElementById('note-pill');
    if (titlePill) titlePill.addEventListener('click', function(e) {
        if (e.target === titlePill || e.target.classList.contains('color-dot') || e.target.id === 'note-pill-title') {
            renameCurrentNote();
        }
    });
    window.addEventListener('click', function(e) {
        if (e.target === document.getElementById('modal-overlay')) closeModal();
        if (e.target === document.getElementById('rename-modal')) closeRenameModal();
    });
});