
/* =========================================
   AdarshXAI - Interactive Calendar
========================================= */

(() => {
  "use strict";

  document.addEventListener("DOMContentLoaded", initCalendar);

  function initCalendar() {
    const container = document.querySelector("#calendar-widget");

    if (!container) return;

    let currentDate = new Date();

    const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    const header = document.createElement("div");
    header.className = "calendar-header";

    const previous = document.createElement("button");
    previous.type = "button";
    previous.textContent = "←";
    previous.setAttribute("aria-label", "Previous month");

    const title = document.createElement("h3");
    title.className = "calendar-title";

    const next = document.createElement("button");
    next.type = "button";
    next.textContent = "→";
    next.setAttribute("aria-label", "Next month");

    header.append(previous, title, next);

    const todayButton = document.createElement("button");
    todayButton.type = "button";
    todayButton.className = "calendar-today";
    todayButton.textContent = "Go to Today";

    const grid = document.createElement("div");
    grid.className = "calendar-grid";
    grid.setAttribute("role", "grid");

    weekdays.forEach((day) => {
      const label = document.createElement("div");
      label.className = "calendar-weekday";
      label.textContent = day;
      label.setAttribute("role", "columnheader");
      grid.appendChild(label);
    });

    container.replaceChildren(header, grid, todayButton);

    function renderCalendar() {
      const year = currentDate.getFullYear();
      const month = currentDate.getMonth();

      title.textContent = new Intl.DateTimeFormat("en-IN", {
        month: "long",
        year: "numeric"
      }).format(currentDate);

      // Keep weekday headings
      while (grid.children.length > 7) {
        grid.lastElementChild.remove();
      }

      const firstDay = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();

      const today = new Date();

      for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement("div");
        empty.className = "calendar-empty";
        empty.setAttribute("aria-hidden", "true");
        grid.appendChild(empty);
      }

      for (let day = 1; day <= daysInMonth; day++) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "calendar-day";
        button.textContent = day;
        button.setAttribute("role", "gridcell");

        const isToday =
          day === today.getDate() &&
          month === today.getMonth() &&
          year === today.getFullYear();

        if (isToday) {
          button.classList.add("is-today");
          button.setAttribute("aria-current", "date");
        }

        button.setAttribute(
          "aria-label",
          `${day} ${title.textContent}`
        );

        button.addEventListener("click", () => {
          grid.querySelectorAll(".is-selected").forEach((item) => {
            item.classList.remove("is-selected");
          });

          button.classList.add("is-selected");

          container.dispatchEvent(
            new CustomEvent("calendar:date-selected", {
              bubbles: true,
              detail: {
                date: new Date(year, month, day)
              }
            })
          );
        });

        grid.appendChild(button);
      }
    }

    previous.addEventListener("click", () => {
      currentDate.setMonth(currentDate.getMonth() - 1);
      renderCalendar();
    });

    next.addEventListener("click", () => {
      currentDate.setMonth(currentDate.getMonth() + 1);
      renderCalendar();
    });

    todayButton.addEventListener("click", () => {
      currentDate = new Date();
      renderCalendar();
    });

    renderCalendar();
  }
})();
