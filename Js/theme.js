
(() => {
  "use strict";

  const STORAGE_KEY = "adarshxai-theme";
  const themeToggle = document.getElementById("themeToggle");
  const root = document.body;

  if (!root) return;

  const systemTheme = window.matchMedia(
    "(prefers-color-scheme: light)"
  );

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved === "light" || saved === "dark") {
        return saved;
      }
    } catch (error) {
      console.warn("Theme storage unavailable.");
    }

    return "system";
  }

  let currentPreference = getSavedTheme();

  function applyTheme(theme) {
    const isLight = theme === "light" ||
      (theme === "system" && systemTheme.matches);

    root.classList.toggle("light-theme", isLight);

    if (themeToggle) {
      themeToggle.textContent = isLight ? "☾" : "☼";

      themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
      );

      themeToggle.setAttribute(
        "aria-pressed",
        String(isLight)
      );
    }

    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", isLight ? "#f5f5f5" : "#080808");

    document.dispatchEvent(
      new CustomEvent("adarshxai:themechange", {
        detail: {
          theme: isLight ? "light" : "dark",
          preference: currentPreference
        }
      })
    );
  }

  function savePreference(theme) {
    currentPreference = theme;

    try {
      if (theme === "system") {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, theme);
      }
    } catch (error) {
      console.warn("Could not save theme preference.");
    }

    applyTheme(theme);
  }

  // Apply saved or system theme
  applyTheme(currentPreference);

  // Toggle between light and dark
  themeToggle?.addEventListener("click", () => {
    const currentlyLight = root.classList.contains("light-theme");

    savePreference(currentlyLight ? "dark" : "light");
  });

  // Detect operating system theme changes
  systemTheme.addEventListener("change", () => {
    if (currentPreference === "system") {
      applyTheme("system");
    }
  });

  // Public theme controls
  window.AdarshTheme = {
    set: (theme) => {
      if (["light", "dark", "system"].includes(theme)) {
        savePreference(theme);
      }
    },

    get: () => ({
      active: root.classList.contains("light-theme") ? "light" : "dark",
      preference: currentPreference
    })
  };

})();
