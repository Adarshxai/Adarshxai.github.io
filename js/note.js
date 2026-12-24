
/* =========================================
   AdarshXAI - Notes Manager
   Browser LocalStorage
========================================= */

(() => {
  "use strict";

  const STORAGE_KEY = "adarshxai-notes-v2";

  document.addEventListener("DOMContentLoaded", initNotes);

  function initNotes() {
    const titleInput = document.querySelector("#note-title");
    const contentInput = document.querySelector("#note-content");
    const addButton = document.querySelector("#add-note");
    const searchInput = document.querySelector("#note-search");
    const notesContainer = document.querySelector("#notes-list");
    const status = document.querySelector("#notes-status");

    if (
      !titleInput ||
      !contentInput ||
      !addButton ||
      !notesContainer
    ) return;

    let notes = loadNotes();
    let editingId = null;

    addButton.addEventListener("click", saveNote);

    searchInput?.addEventListener("input", renderNotes);

    function loadNotes() {
      try {
        const saved = JSON.parse(
          localStorage.getItem(STORAGE_KEY) || "[]"
        );

        return Array.isArray(saved) ? saved : [];
      } catch {
        return [];
      }
    }

    function persistNotes() {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(notes)
        );

        showStatus("Notes saved on this device.");
      } catch (error) {
        console.error("Notes storage error:", error);
        showStatus("Unable to save notes. Storage may be full.");
      }
    }

    function saveNote() {
      const title = titleInput.value.trim();
      const content = contentInput.value.trim();

      if (!title && !content) {
        showStatus("Please enter a title or note.");
        return;
      }

      if (title.length > 100 || content.length > 5000) {
        showStatus("Title limit: 100 characters. Note limit: 5000.");
        return;
      }

      const now = new Date().toISOString();

      if (editingId) {
        const existing = notes.find(
          (note) => note.id === editingId
        );

        if (existing) {
          existing.title = title || "Untitled";
          existing.content = content;
          existing.updatedAt = now;
        }

        editingId = null;
        addButton.textContent = "Add Note";
      } else {
        notes.unshift({
          id: createId(),
          title: title || "Untitled",
          content,
          createdAt: now,
          updatedAt: now
        });
      }

      persistNotes();
      clearForm();
      renderNotes();
    }

    function createId() {
      if (window.crypto?.randomUUID) {
        return window.crypto.randomUUID();
      }

      return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    }

    function editNote(id) {
      const note = notes.find((item) => item.id === id);
      if (!note) return;

      titleInput.value = note.title;
      contentInput.value = note.content;

      editingId = id;
      addButton.textContent = "Update Note";

      titleInput.focus();
    }

    function deleteNote(id) {
      const confirmed = window.confirm(
        "Are you sure you want to delete this note?"
      );

      if (!confirmed) return;

      notes = notes.filter((note) => note.id !== id);

      if (editingId === id) {
        editingId = null;
        addButton.textContent = "Add Note";
        clearForm();
      }

      persistNotes();
      renderNotes();
    }

    function clearForm() {
      titleInput.value = "";
      contentInput.value = "";
    }

    function showStatus(message) {
      if (status) status.textContent = message;
    }

    function renderNotes() {
      const query = (searchInput?.value || "")
        .trim()
        .toLowerCase();

      notesContainer.replaceChildren();

      const filteredNotes = notes.filter((note) => {
        return (
          note.title.toLowerCase().includes(query) ||
          note.content.toLowerCase().includes(query)
        );
      });

      if (!filteredNotes.length) {
        const empty = document.createElement("p");
        empty.textContent = query
          ? "No matching notes found."
          : "No notes yet. Create your first note!";
        notesContainer.appendChild(empty);
        return;
      }

      filteredNotes.forEach((note) => {
        const card = document.createElement("article");
        card.className = "note-card";

        const heading = document.createElement("h3");
        heading.textContent = note.title;

        const content = document.createElement("p");
        content.textContent = note.content;

        const date = document.createElement("small");
        date.textContent =
          `Updated: ${new Date(note.updatedAt).toLocaleString()}`;

        const actions = document.createElement("div");
        actions.className = "note-actions";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => {
          editNote(note.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => {
          deleteNote(note.id);
        });

        actions.append(editButton, deleteButton);
        card.append(heading, content, date, actions);

        notesContainer.appendChild(card);
      });
    }

    renderNotes();
  }
})();
