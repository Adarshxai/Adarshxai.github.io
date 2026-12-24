
export function initProjectDetails() {
  const buttons = document.querySelectorAll(
    "[data-project-details]"
  );

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const project = button.closest(".project-card");

      if (!project) return;

      const details = project.querySelector(
        ".project-description"
      );

      if (!details) return;

      const isExpanded =
        button.getAttribute("aria-expanded") === "true";

      button.setAttribute(
        "aria-expanded",
        String(!isExpanded)
      );

      details.hidden = isExpanded;

      button.textContent = isExpanded
        ? "View Details"
        : "Hide Details";
    });
  });
}
