
/* =================================
   ADARSHXAI - LANGUAGE SWITCHER
   Hindi + English
================================= */

function initLanguageSwitcher() {
  const selector = document.getElementById("language-select");

  if (!selector) return;

  const translations = {
    en: {
      home: "Home",
      about: "About",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
      welcome: "Welcome to AdarshXAI",
      subtitle: "Explore my digital portfolio",
      viewProjects: "View Projects",
      contactMe: "Contact Me"
    },

    hi: {
      home: "होम",
      about: "मेरे बारे में",
      projects: "प्रोजेक्ट्स",
      skills: "कौशल",
      contact: "संपर्क",
      welcome: "AdarshXAI में आपका स्वागत है",
      subtitle: "मेरा डिजिटल पोर्टफोलियो देखें",
      viewProjects: "प्रोजेक्ट देखें",
      contactMe: "संपर्क करें"
    }
  };

  function applyLanguage(language) {
    const dictionary = translations[language];

    if (!dictionary) return;

    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;

      if (dictionary[key]) {
        element.textContent = dictionary[key];
      }
    });

    try {
      localStorage.setItem("adarshxai_language", language);
    } catch (error) {
      // Language still works for the current page.
    }

    selector.value = language;
  }

  let savedLanguage = "en";

  try {
    savedLanguage =
      localStorage.getItem("adarshxai_language") || "en";
  } catch (error) {
    savedLanguage = "en";
  }

  selector.addEventListener("change", () => {
    applyLanguage(selector.value);
  });

  applyLanguage(savedLanguage);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initLanguageSwitcher);
} else {
  initLanguageSwitcher();
}
