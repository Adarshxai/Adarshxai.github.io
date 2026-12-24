
/* =================================
   ADARSHXAI - TOUCH GESTURES
================================= */

function initTouchGestures() {
  let touchStartX = 0;
  let touchStartY = 0;

  const menu = document.querySelector(".nav-links");
  const menuToggle = document.querySelector(
    ".menu-toggle, .hamburger, #menu-toggle"
  );

  const threshold = 80;

  document.addEventListener("touchstart", (event) => {
    if (!event.touches || event.touches.length !== 1) return;

    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;
  }, { passive: true });

  document.addEventListener("touchend", (event) => {
    if (!event.changedTouches || event.changedTouches.length !== 1) return;

    const endX = event.changedTouches[0].clientX;
    const endY = event.changedTouches[0].clientY;

    const deltaX = endX - touchStartX;
    const deltaY = endY - touchStartY;

    // Ignore vertical scrolling and small movements.
    if (Math.abs(deltaX) < threshold) return;
    if (Math.abs(deltaX) < Math.abs(deltaY)) return;

    // Swipe right: close an open mobile menu.
    if (deltaX > 0 && menu) {
      menu.classList.remove("active", "open");

      if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", "false");
      }

      document.body.classList.remove("menu-open");
    }
  }, { passive: true });

}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initTouchGestures);
} else {
  initTouchGestures();
}
