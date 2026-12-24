
/* =========================================
   AdarshXAI - Universal Search
   Projects | Blog | Portfolio
========================================= */

(() => {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    initSearch();
  });

  function initSearch() {
    const searchInput = document.querySelector("#site-search");
    const searchButton = document.querySelector("#search-button");
    const resultsContainer = document.querySelector("#search-results");

    if (!searchInput || !resultsContainer) return;

    const searchableItems = [
      ...document.querySelectorAll(
        "main h1, main h2, main h3, main p, .project-card, .blog-card"
      )
    ];

    function search(query) {
      const value = query.trim().toLowerCase();

      resultsContainer.innerHTML = "";

      if (!value) {
        resultsContainer.hidden = true;
        return;
      }

      const matches = searchableItems
        .map((element) => {
          const text = element.textContent.trim();
          return {
            element,
            text,
            match: text.toLowerCase().includes(value)
          };
        })
        .filter((item) => item.match)
        .slice(0, 10);

      resultsContainer.hidden = false;

      if (!matches.length) {
        const empty = document.createElement("p");
        empty.textContent = "No results found.";
        resultsContainer.appendChild(empty);
        return;
      }

      matches.forEach(({ element, text }) => {
        const result = document.createElement("button");

        result.type = "button";
        result.className = "search-result";
        result.textContent = text.slice(0, 120);

        result.addEventListener("click", () => {
          const target = element.closest(
            ".project-card, .blog-card, section"
          ) || element;

          target.scrollIntoView({
            behavior: "smooth",
            block: "center"
          });

          resultsContainer.hidden = true;
          searchInput.value = "";
        });

        resultsContainer.appendChild(result);
      });
    }

    searchInput.addEventListener("input", () => {
      search(searchInput.value);
    });

    if (searchButton) {
      searchButton.addEventListener("click", () => {
        search(searchInput.value);
        searchInput.focus();
      });
    }

    // Escape closes results
    searchInput.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        resultsContainer.hidden = true;
        searchInput.value = "";
      }
    });

    // Ctrl + K or Command + K opens search
    document.addEventListener("keydown", (event) => {
      const shortcut = (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k";

      if (shortcut) {
        event.preventDefault();
        searchInput.focus();
      }
    });

    // Close results when clicking outside
    document.addEventListener("click", (event) => {
      if (
        !resultsContainer.contains(event.target) &&
        event.target !== searchInput &&
        event.target !== searchButton
      ) {
        resultsContainer.hidden = true;
      }
    });
  }
})();
