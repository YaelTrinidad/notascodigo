const addNoteBtn = document.getElementById('addNoteBtn');
const noteModal = document.getElementById('noteModal');
const noteInput = document.getElementById('noteInput');
const saveBtn = document.getElementById('saveBtn');
const cancelBtn = document.getElementById('cancelBtn');
const notesGrid = document.getElementById('notesGrid');
const emptyState = document.getElementById('emptyState');

const colors = ['yellow', 'coral', 'purple', 'green', 'blue', 'pink'];
let notes = JSON.parse(localStorage.getItem('notes')) || [];

// Formatear fecha
function formatDate(date) {
    const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    const d = new Date(date);
    return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

// Mostrar/ocultar estado vacío
function updateEmptyState() {
    if (notes.length === 0) {
        notesGrid.style.display = 'none';
        emptyState.style.display = 'block';
    } else {
        notesGrid.style.display = 'grid';
        emptyState.style.display = 'none';
    }
}

// Renderizar notas
function renderNotes() {
    notesGrid.innerHTML = '';
    
    notes.forEach((note, index) => {
        const noteCard = document.createElement('div');
        noteCard.className = `note-card ${note.color}`;
        
        noteCard.innerHTML = `
            <div class="note-content">${note.text}</div>
            <div class="note-footer">
                <div class="note-date">${note.date}</div>
                <div class="note-actions">
                    <button class="icon-btn delete-btn" onclick="deleteNote(${index})">×</button>
                </div>
            </div>
        `;
        
        notesGrid.appendChild(noteCard);
    });

    updateEmptyState();
}

// Abrir modal
addNoteBtn.addEventListener('click', () => {
    noteModal.classList.add('active');
    noteInput.focus();
});

// Cerrar modal
cancelBtn.addEventListener('click', () => {
    noteModal.classList.remove('active');
    noteInput.value = '';
});

// Cerrar modal al hacer clic fuera
noteModal.addEventListener('click', (e) => {
    if (e.target === noteModal) {
        noteModal.classList.remove('active');
        noteInput.value = '';
    }
});

// Guardar nota
saveBtn.addEventListener('click', () => {
    const text = noteInput.value.trim();
    
    if (text === '') {
        alert('Por favor escribe algo en la nota');
        return;
    }

    const newNote = {
        text: text,
        date: formatDate(new Date()),
        color: colors[Math.floor(Math.random() * colors.length)]
    };

    notes.unshift(newNote); // Agregar al inicio
    localStorage.setItem('notes', JSON.stringify(notes));
    
    noteModal.classList.remove('active');
    noteInput.value = '';
    renderNotes();
});

// Eliminar nota
function deleteNote(index) {
    if (confirm('¿Estás seguro de que quieres eliminar esta nota?')) {
        notes.splice(index, 1);
        localStorage.setItem('notes', JSON.stringify(notes));
        renderNotes();
    }
}

// Enter para guardar
noteInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
        saveBtn.click();
    }
});

// Cargar notas al inicio
renderNotes();