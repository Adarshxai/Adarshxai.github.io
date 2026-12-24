
export function initBlogSearch() {
  const searchInput = document.getElementById("blog-search");
  const blogPosts = document.querySelectorAll("[data-blog-post]");
  const resultStatus = document.getElementById("blog-search-status");

  if (!searchInput || !blogPosts.length) return;

  searchInput.addEventListener("input", () => {
    const query = searchInput.value
      .trim()
      .toLowerCase();

    let visibleCount = 0;

    blogPosts.forEach((post) => {
      const searchableText = post.textContent.toLowerCase();

      const matches = searchableText.includes(query);

      post.hidden = !matches;

      if (matches) visibleCount++;
    });

    if (resultStatus) {
      resultStatus.textContent = query
        ? `${visibleCount} blog post(s) found.`
        : `Showing all ${visibleCount} blog post(s).`;
    }
  });
}
