
document.addEventListener("DOMContentLoaded", () => {

  // PRELOADER
  const preloader = document.getElementById("preloader");

  window.addEventListener("load", () => {
    preloader?.classList.add("hide");
  });

  setTimeout(() => {
    preloader?.classList.add("hide");
  }, 2500);


  // MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");

  function closeMenu() {
    menuToggle?.classList.remove("active");
    navLinks?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }

  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navItems.forEach(link => {
    link.addEventListener("click", closeMenu);
  });


  // THEME TOGGLE
  const themeToggle = document.getElementById("themeToggle");

  const savedTheme = localStorage.getItem("adarshxai-theme");

  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
  } else if (savedTheme === "dark") {
    document.body.classList.remove("light-theme");
  } else {
    const prefersLight = window.matchMedia(
      "(prefers-color-scheme: light)"
    ).matches;

    document.body.classList.toggle("light-theme", prefersLight);
  }

  function updateThemeIcon() {
    if (themeToggle) {
      themeToggle.textContent =
        document.body.classList.contains("light-theme") ? "☾" : "☼";
    }
  }

  updateThemeIcon();

  themeToggle?.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    const theme = document.body.classList.contains("light-theme")
      ? "light"
      : "dark";

    localStorage.setItem("adarshxai-theme", theme);
    updateThemeIcon();
  });


  // DIGITAL CLOCK
  const clock = document.getElementById("digitalClock");
  const dateDisplay = document.getElementById("currentDate");

  function updateClock() {
    const now = new Date();

    if (clock) {
      clock.textContent = now.toLocaleTimeString("en-IN", {
        hour12: true
      });
    }

    if (dateDisplay) {
      dateDisplay.textContent = now.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      });
    }
  }

  updateClock();
  setInterval(updateClock, 1000);


  // QUICK NOTES - LOCAL STORAGE
  const notes = document.getElementById("quickNotes");
  const notesStatus = document.getElementById("notesStatus");

  if (notes) {
    try {
      notes.value = localStorage.getItem("adarshxai-notes") || "";
    } catch (error) {
      notesStatus.textContent = "Storage unavailable";
    }

    notes.addEventListener("input", () => {
      try {
        localStorage.setItem("adarshxai-notes", notes.value);

        if (notesStatus) {
          notesStatus.textContent = "Saved locally ✓";
        }
      } catch (error) {
        if (notesStatus) {
          notesStatus.textContent = "Could not save notes";
        }
      }
    });
  }


  // DAILY QUOTES
  const quotes = [
    "Great things begin with small steps.",
    "Stay curious. Keep creating.",
    "Every expert was once a beginner.",
    "Consistency creates progress.",
    "Make ideas happen.",
    "Learn something new every day.",
    "Your journey is your own creation."
  ];

  const quoteText = document.getElementById("quoteText");
  const newQuote = document.getElementById("newQuote");

  let previousQuote = -1;

  newQuote?.addEventListener("click", () => {
    if (!quoteText) return;

    let index;

    do {
      index = Math.floor(Math.random() * quotes.length);
    } while (index === previousQuote && quotes.length > 1);

    previousQuote = index;
    quoteText.textContent = quotes[index];
  });


  // WEBSITE SEARCH
  const siteSearch = document.getElementById("siteSearch");
  const searchResult = document.getElementById("searchResult");

  const searchableSections = [
    { name: "Home", id: "home", keywords: "welcome hero portfolio" },
    { name: "About", id: "about", keywords: "adarsh personal introduction" },
    { name: "Projects", id: "projects", keywords: "work portfolio creations" },
    { name: "Tools", id: "tools", keywords: "clock notes quotes search" },
    { name: "Contact", id: "contact", keywords: "email message connect" }
  ];

  siteSearch?.addEventListener("input", () => {
    const query = siteSearch.value.trim().toLowerCase();

    if (!query) {
      searchResult.textContent = "Search this portfolio";
      return;
    }

    const result = searchableSections.find(section =>
      (section.name + " " + section.keywords)
        .toLowerCase()
        .includes(query)
    );

    if (result) {
      searchResult.innerHTML = "";

      const link = document.createElement("a");
      link.href = "#" + result.id;
      link.textContent = "Open " + result.name + " ↗";
      link.className = "text-link";

      searchResult.appendChild(link);
    } else {
      searchResult.textContent = "No matching section found.";
    }
  });


  // SCROLL PROGRESS + BACK TO TOP
  const scrollProgress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  const header = document.getElementById("header");

  function handleScroll() {
    const scrollTop = window.scrollY;
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollable > 0
      ? (scrollTop / scrollable) * 100
      : 0;

    if (scrollProgress) {
      scrollProgress.style.width = progress + "%";
    }

    backToTop?.classList.toggle("show", scrollTop > 400);

    header?.classList.toggle("scrolled", scrollTop > 30);
  }

  window.addEventListener("scroll", handleScroll, {
    passive: true
  });

  handleScroll();

  backToTop?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });


  // SCROLL REVEAL ANIMATIONS
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => observer.observe(element));
  } else {
    revealElements.forEach(element =>
      element.classList.add("visible")
    );
  }


  // ACTIVE NAVIGATION
  const sections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navItems.forEach(link => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === "#" + entry.target.id
            );
          });
        }
      });
    }, {
      rootMargin: "-35% 0px -55% 0px"
    });

    sections.forEach(section => sectionObserver.observe(section));
  }


  // CONTACT FORM - EMAIL APP FALLBACK
  const contactForm = document.getElementById("contactForm");

  contactForm?.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !email || !message) {
      alert("Please complete all fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Replace this placeholder with your real contact email.
    const recipient = "YOUR_EMAIL@example.com";

    if (recipient === "YOUR_EMAIL@example.com") {
      alert("Please add your email address in js/app.js first.");
      return;
    }

    const subject = encodeURIComponent("Portfolio message from " + name);

    const body = encodeURIComponent(
      "Name: " + name +
      "\nEmail: " + email +
      "\n\nMessage:\n" + message
    );

    window.location.href =
      `mailto:${recipient}?subject=${subject}&body=${body}`;
  });


  // FOOTER YEAR
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // DYNAMIC PAGE TITLE
  document.addEventListener("visibilitychange", () => {
    document.title = document.hidden
      ? "Come back soon | AdarshXAI"
      : "AdarshXAI | Personal Portfolio";
  });


  // INTERNET CONNECTION STATUS
  window.addEventListener("offline", () => {
    console.warn("Internet connection lost.");
  });

  window.addEventListener("online", () => {
    console.info("Internet connection restored.");
  });


  // SERVICE WORKER
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("./sw.js")
      .catch(error => console.error("Service Worker:", error));
  }

  console.log("AdarshXAI Portfolio initialized successfully.");

});
