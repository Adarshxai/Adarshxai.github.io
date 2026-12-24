
/* =================================
   ADARSHXAI - SOCIAL SHARE
================================= */

function initSocialShare() {
  const shareButton = document.getElementById("native-share");
  const copyButton = document.getElementById("copy-link");
  const status = document.getElementById("share-status");

  const pageUrl = window.location.href;
  const pageTitle = document.title;

  // Native device sharing
  if (shareButton) {
    shareButton.addEventListener("click", async () => {
      const shareData = {
        title: pageTitle,
        text: "Check out the AdarshXAI portfolio!",
        url: pageUrl
      };

      try {
        if (navigator.share) {
          await navigator.share(shareData);
        } else {
          await navigator.clipboard.writeText(pageUrl);

          if (status) {
            status.textContent = "Website link copied!";
          }
        }
      } catch (error) {
        if (error.name !== "AbortError" && status) {
          status.textContent = "Unable to share right now.";
        }
      }
    });
  }

  // Copy website link
  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(pageUrl);

        if (status) {
          status.textContent = "Link copied successfully!";
        }
      } catch (error) {
        if (status) {
          status.textContent = "Copy is not available in this browser.";
        }
      }
    });
  }

  // Social platform links
  const encodedUrl = encodeURIComponent(pageUrl);
  const encodedText = encodeURIComponent(
    "Check out the AdarshXAI portfolio!"
  );

  const links = {
    whatsapp: `https://wa.me/?text=${encodedText}%20${encodedUrl}`,
    telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`
  };

  Object.entries(links).forEach(([platform, url]) => {
    const button = document.querySelector(
      `[data-share="${platform}"]`
    );

    if (button) {
      button.addEventListener("click", () => {
        window.open(
          url,
          "_blank",
          "noopener,noreferrer"
        );
      });
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSocialShare);
} else {
  initSocialShare();
}
