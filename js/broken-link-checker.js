
export async function checkBrokenLinks() {
  const links = [...document.querySelectorAll("a[href]")];

  const internalLinks = links.filter((link) => {
    try {
      const url = new URL(link.href, window.location.href);

      return (
        url.origin === window.location.origin &&
        ["http:", "https:"].includes(url.protocol)
      );
    } catch {
      return false;
    }
  });

  const results = [];

  for (const link of internalLinks) {
    const url = new URL(link.href, window.location.href);

    if (url.hash) {
      const target = document.getElementById(
        decodeURIComponent(url.hash.slice(1))
      );

      if (!target) {
        results.push({
          link: link.href,
          status: "Missing section"
        });
      }

      continue;
    }

    if (url.pathname === window.location.pathname) {
      continue;
    }

    try {
      const response = await fetch(url.href, {
        method: "HEAD",
        cache: "no-store"
      });

      results.push({
        link: link.href,
        status: response.ok
          ? "OK"
          : `HTTP ${response.status}`
      });
    } catch {
      results.push({
        link: link.href,
        status: "Could not verify"
      });
    }
  }

  console.table(results);
  return results;
}
