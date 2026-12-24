
/* =================================
   ADARSHXAI - COOKIE PREFERENCES
   No third-party tracking
================================= */

function initCookiePreferences() {
  const panel = document.getElementById("cookie-panel");
  const settingsButton = document.getElementById("cookie-settings");
  const saveButton = document.getElementById("cookie-save");
  const acceptButton = document.getElementById("cookie-accept");
  const rejectButton = document.getElementById("cookie-reject");

  const STORAGE_KEY = "adarshxai_cookie_preferences";

  if (!panel) return;

  const analyticsInput = document.getElementById("cookie-analytics");
  const functionalInput = document.getElementById("cookie-functional");

  function readPreferences() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY));
    } catch {
      return null;
    }
  }

  function showPanel() {
    panel.hidden = false;
  }

  function hidePanel() {
    panel.hidden = true;
  }

  function savePreferences(analytics, functional) {
    const preferences = {
      necessary: true,
      analytics: Boolean(analytics),
      functional: Boolean(functional),
      updatedAt: new Date().toISOString()
    };

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(preferences)
      );

      hidePanel();
    } catch {
      panel.hidden = false;
      const status = document.getElementById("cookie-status");

      if (status) {
        status.textContent = "Could not save preferences in this browser.";
      }
    }
  }

  const saved = readPreferences();

  if (saved) {
    if (analyticsInput) analyticsInput.checked = Boolean(saved.analytics);
    if (functionalInput) functionalInput.checked = Boolean(saved.functional);
    hidePanel();
  } else {
    showPanel();
  }

  if (saveButton) {
    saveButton.addEventListener("click", () => {
      savePreferences(
        analyticsInput?.checked,
        functionalInput?.checked
      );
    });
  }

  if (acceptButton) {
    acceptButton.addEventListener("click", () => {
      savePreferences(true, true);
    });
  }

  if (rejectButton) {
    rejectButton.addEventListener("click", () => {
      savePreferences(false, false);
    });
  }

  if (settingsButton) {
    settingsButton.addEventListener("click", showPanel);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initCookiePreferences);
} else {
  initCookiePreferences();
}
