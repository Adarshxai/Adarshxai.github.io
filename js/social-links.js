
export function initSocialLinks() {
  const socialLinks = document.querySelectorAll(
    'a[data-social-link]'
  );

  socialLinks.forEach((link) => {
    const url = link.getAttribute("href");

    if (!url) return;

    try {
      const parsedURL = new URL(url, window.location.href);

      const allowedProtocols = [
        "https:",
        "http:",
        "mailto:",
        "tel:"
      ];

      if (!allowedProtocols.includes(parsedURL.protocol)) {
        link.removeAttribute("href");
        link.setAttribute("aria-disabled", "true");
        return;
      }

      if (
        parsedURL.protocol === "https:" ||
        parsedURL.protocol === "http:"
      ) {
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");
      }
    } catch {
      link.removeAttribute("href");
      link.setAttribute("aria-disabled", "true");
    }
  });
}
