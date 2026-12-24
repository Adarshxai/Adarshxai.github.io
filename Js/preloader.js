
export function initPreloader() {
  const preloader = document.getElementById("preloader");

  if (!preloader) return;

  const hidePreloader = () => {
    preloader.classList.add("preloader-hidden");

    window.setTimeout(() => {
      preloader.remove();
    }, 500);
  };

  if (document.readyState === "complete") {
    hidePreloader();
  } else {
    window.addEventListener("load", hidePreloader, {
      once: true
    });
  }

  // Safety fallback: loading indicator should not stay forever.
  window.setTimeout(hidePreloader, 4000);
}
