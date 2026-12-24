
export function initSEO() {
  // Set a default page title if missing.
  if (!document.title.trim()) {
    document.title = "AdarshXAI | Personal Portfolio";
  }

  // Ensure description exists.
  let description = document.querySelector(
    'meta[name="description"]'
  );

  if (!description) {
    description = document.createElement("meta");
    description.name = "description";
    document.head.appendChild(description);
  }

  if (!description.content.trim()) {
    description.content =
      "Explore the AdarshXAI portfolio, projects, skills and digital work.";
  }

  // Set theme color if missing.
  let themeColor = document.querySelector(
    'meta[name="theme-color"]'
  );

  if (!themeColor) {
    themeColor = document.createElement("meta");
    themeColor.name = "theme-color";
    document.head.appendChild(themeColor);
  }

  if (!themeColor.content.trim()) {
    themeColor.content = "#050505";
  }

  // Add canonical URL if missing.
  let canonical = document.querySelector(
    'link[rel="canonical"]'
  );

  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    canonical.href = window.location.href.split("#")[0];
    document.head.appendChild(canonical);
  }
}
