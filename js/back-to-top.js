
/* =================================
   ADARSHXAI - BACK TO TOP
================================= */

function initBackToTop() {
  const button = document.getElementById("back-to-top");

  if (!button) return;

  const scrollThreshold = 400;
  let ticking = false;

  function updateButton() {
    const shouldShow = window.scrollY > scrollThreshold;

    button.classList.toggle("visible", shouldShow);
    button.setAttribute("aria-hidden", String(!shouldShow));
    button.tabIndex = shouldShow ? 0 : -1;

    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateButton);
      ticking = true;
    }
  }, { passive: true });

  button.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ? "instant" : "smooth"
    });
  });

  updateButton();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initBackToTop);
} else {
  initBackToTop();
}
