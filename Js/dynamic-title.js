
/* =================================
   ADARSHXAI - DYNAMIC PAGE TITLE
================================= */

function initDynamicTitle() {
  const defaultTitle = "AdarshXAI | Personal Portfolio";

  const sections = document.querySelectorAll(
    "main section[id], main [data-page-title]"
  );

  if (!sections.length) {
    document.title = defaultTitle;
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const visibleSections = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) =>
          b.intersectionRatio - a.intersectionRatio
        );

      if (!visibleSections.length) return;

      const section = visibleSections[0].target;

      const customTitle =
        section.dataset.pageTitle ||
        section.querySelector("h1, h2, h3")?.textContent?.trim() ||
        section.id;

      document.title = `${customTitle} | AdarshXAI`;
    },
    {
      threshold: [0.25, 0.5, 0.75]
    }
  );

  sections.forEach((section) => observer.observe(section));

  window.addEventListener("pagehide", () => {
    observer.disconnect();
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initDynamicTitle);
} else {
  initDynamicTitle();
}
