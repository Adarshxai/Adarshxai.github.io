
/* =========================================
   AdarshXAI - Local Storage Manager
   Browser-only | No Backend
========================================= */

(() => {
  "use strict";

  const PREFIX = "adarshxai-";

  const KEYS = {
    notes: `${PREFIX}notes`,
    feedback: `${PREFIX}feedback`,
    preferences: `${PREFIX}preferences`
  };

  // Safely read JSON data
  function get(key, fallback = null) {
    try {
      const value = localStorage.getItem(key);

      if (value === null) return fallback;

      return JSON.parse(value);
    } catch (error) {
      console.warn("Storage read failed:", error);
      return fallback;
    }
  }

  // Safely save JSON data
  function set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.warn("Storage save failed:", error);
      return false;
    }
  }

  // Remove a specific key
  function remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.warn("Storage removal failed:", error);
      return false;
    }
  }

  // Notes management
  function getNotes() {
    const notes = get(KEYS.notes, []);
    return Array.isArray(notes) ? notes : [];
  }

  function saveNotes(notes) {
    if (!Array.isArray(notes)) return false;
    return set(KEYS.notes, notes);
  }

  // Feedback management
  function getFeedback() {
    const feedback = get(KEYS.feedback, []);
    return Array.isArray(feedback) ? feedback : [];
  }

  function addFeedback(entry) {
    if (!entry || typeof entry !== "object") {
      return false;
    }

    const feedback = getFeedback();

    feedback.push({
      rating: Number(entry.rating) || 0,
      message: String(entry.message || "").slice(0, 1000),
      date: new Date().toISOString()
    });

    // Keep only the latest 50 entries
    return set(KEYS.feedback, feedback.slice(-50));
  }

  // Preferences management
  function getPreferences() {
    return get(KEYS.preferences, {});
  }

  function savePreference(name, value) {
    if (typeof name !== "string" || !name.trim()) {
      return false;
    }

    const preferences = getPreferences();

    preferences[name] = value;

    return set(KEYS.preferences, preferences);
  }

  // Delete only AdarshXAI data
  function clearAll() {
    let success = true;

    Object.values(KEYS).forEach((key) => {
      if (!remove(key)) success = false;
    });

    return success;
  }

  // Public API
  window.AdarshStorage = Object.freeze({
    get,
    set,
    remove,
    getNotes,
    saveNotes,
    getFeedback,
    addFeedback,
    getPreferences,
    savePreference,
    clearAll
  });

})();
