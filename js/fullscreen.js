
/* =================================
   ADARSHXAI - FULLSCREEN MODE
================================= */

function initFullscreen() {
  const button = document.getElementById("fullscreen-toggle");
  const status = document.getElementById("fullscreen-status");

  if (!button) return;

  function updateButton() {
    const isFullscreen = Boolean(document.fullscreenElement);

    button.textContent = isFullscreen
      ? "Exit Fullscreen"
      : "Enter Fullscreen";

    button.setAttribute(
      "aria-pressed",
      String(isFullscreen)
    );

    if (status) {
      status.textContent = isFullscreen
        ? "Fullscreen mode is active."
        : "Fullscreen mode is inactive.";
    }
  }

  button.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch (error) {
      if (status) {
        status.textContent =
          "Fullscreen is not supported or permission was denied.";
      }
    }
  });

  document.addEventListener("fullscreenchange", updateButton);

  updateButton();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initFullscreen);
} else {
  initFullscreen();
}
