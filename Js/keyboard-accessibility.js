
export function initKeyboardAccessibility() {
  // Escape key closes mobile navigation and dialogs.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      const menu = document.querySelector(".nav-links");
      const toggle = document.querySelector(
        ".menu-toggle, #menu-toggle"
      );

      if (menu?.classList.contains("active")) {
        menu.classList.remove("active");
        toggle?.setAttribute("aria-expanded", "false");
        toggle?.focus();
      }

      document.querySelectorAll(
        "dialog[open]"
      ).forEach((dialog) => {
        if (typeof dialog.close === "function") {
          dialog.close();
        }
      });
    }
  });

  // Add keyboard-visible focus styling.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Tab") {
      document.body.classList.add("keyboard-user");
    }
  });

  document.addEventListener("pointerdown", () => {
    document.body.classList.remove("keyboard-user");
  });

  // Skip link support.
  const skipLink = document.querySelector(".skip-link");

  if (skipLink) {
    skipLink.addEventListener("click", () => {
      const target = document.querySelector(
        skipLink.getAttribute("href")
      );

      if (target) {
        target.setAttribute("tabindex", "-1");
        target.focus();
      }
    });
  }
}
