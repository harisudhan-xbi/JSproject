const noteText = document.getElementById("note-text");
const addBtn = document.getElementById("add-btn");
const notesList = document.getElementById("notes-list");
const searchInput = document.getElementById("search");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes(filter = "") {
  notesList.innerHTML = "";
  notes
    .filter(note => note.text.toLowerCase().includes(filter.toLowerCase()))
    .forEach((note, index) => {
      const noteEl = document.createElement("div");
      noteEl.classList.add("note");

      const textarea = document.createElement("textarea");
      textarea.value = note.text;
      textarea.disabled = true;

      const actions = document.createElement("div");
      actions.classList.add("actions");

      const editBtn = document.createElement("button");
      editBtn.classList.add("edit-btn");
      editBtn.innerText = "Edit";

      const deleteBtn = document.createElement("button");
      deleteBtn.classList.add("delete-btn");
      deleteBtn.innerText = "Delete";

      // Edit button logic
      editBtn.addEventListener("click", () => {
        if (textarea.disabled) {
          textarea.disabled = false;
          textarea.focus();
          editBtn.innerText = "Save";
        } else {
          textarea.disabled = true;
          notes[index].text = textarea.value;
          saveNotes();
          editBtn.innerText = "Edit";
        }
      });

      // Delete button logic
      deleteBtn.addEventListener("click", () => {
        notes.splice(index, 1);
        saveNotes();
        renderNotes(searchInput.value);
      });

      actions.appendChild(editBtn);
      actions.appendChild(deleteBtn);

      noteEl.appendChild(textarea);
      noteEl.appendChild(actions);

      notesList.appendChild(noteEl);
    });
}

// Add new note
addBtn.addEventListener("click", () => {
  const text = noteText.value.trim();
  if (text) {
    notes.push({ text });
    saveNotes();
    renderNotes(searchInput.value);
    noteText.value = "";
  }
});

// Search notes
searchInput.addEventListener("input", (e) => {
  renderNotes(e.target.value);
});

// Initial render
renderNotes();
