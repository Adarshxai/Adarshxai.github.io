
export function initProjectFilter() {
  const filterButtons = document.querySelectorAll(
    "[data-project-filter]"
  );

  const projects = document.querySelectorAll(
    "[data-project-category]"
  );

  if (!filterButtons.length || !projects.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory =
        button.dataset.projectFilter;

      filterButtons.forEach((item) => {
        const active = item === button;

        item.classList.toggle("active", active);
        item.setAttribute(
          "aria-pressed",
          String(active)
        );
      });

      projects.forEach((project) => {
        const category =
          project.dataset.projectCategory;

        const shouldShow =
          selectedCategory === "all" ||
          category === selectedCategory;

        project.hidden = !shouldShow;
      });
    });
  });
}
