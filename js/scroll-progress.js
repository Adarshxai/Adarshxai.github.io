
/* =================================
   ADARSHXAI - SCROLL PROGRESS
================================= */

function initScrollProgress() {
  const progressBar = document.getElementById("scroll-progress");

  if (!progressBar) return;

  let ticking = false;

  function updateProgress() {
    const scrollTop = window.scrollY;
    const scrollHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollHeight > 0
      ? Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100))
      : 0;

    progressBar.style.width = `${progress}%`;
    progressBar.setAttribute("aria-valuenow", Math.round(progress));

    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(updateProgress);
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener("resize", updateProgress);

  updateProgress();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initScrollProgress);
} else {
  initScrollProgress();
}
