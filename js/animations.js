
/* =========================================
   AdarshXAI - Premium Animations
   No backend | Vanilla JavaScript
========================================= */

(() => {
  "use strict";

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reducedMotion) return;

  document.addEventListener("DOMContentLoaded", () => {
    initPageEntrance();
    initParallax();
    initMouseGlow();
    initParticles();
  });

  // 1. Page entrance animation
  function initPageEntrance() {
    document.body.classList.add("page-loaded");
  }

  // 2. Parallax scrolling
  function initParallax() {
    const elements = document.querySelectorAll("[data-parallax]");

    if (!elements.length) return;

    let ticking = false;

    function updateParallax() {
      const scrollY = window.scrollY;

      elements.forEach((element) => {
        const speed = Number(element.dataset.parallax) || 0.15;
        const rect = element.getBoundingClientRect();
        const offset = (rect.top + scrollY) * speed;

        element.style.setProperty(
          "--parallax-offset",
          `${-offset * 0.15}px`
        );
      });

      ticking = false;
    }

    window.addEventListener("scroll", () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });

    updateParallax();
  }

  // 3. Mouse-follow glow
  function initMouseGlow() {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const glow = document.createElement("div");
    glow.className = "mouse-glow";
    glow.setAttribute("aria-hidden", "true");

    document.body.appendChild(glow);

    let frame;

    window.addEventListener("pointermove", (event) => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        glow.style.left = `${event.clientX}px`;
        glow.style.top = `${event.clientY}px`;
        glow.classList.add("visible");
      });
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
      glow.classList.remove("visible");
    });
  }

  // 4. Lightweight particle background
  function initParticles() {
    const canvas = document.createElement("canvas");
    canvas.className = "particle-canvas";
    canvas.setAttribute("aria-hidden", "true");

    const hero = document.querySelector(".hero");

    if (!hero) return;

    hero.prepend(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles = [];
    let width = 0;
    let height = 0;
    let animationFrame;

    const particleCount = window.innerWidth < 768 ? 25 : 55;

    function resizeCanvas() {
      const rect = hero.getBoundingClientRect();

      width = rect.width;
      height = rect.height;

      const ratio = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      particles = Array.from(
        { length: particleCount },
        () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.5 + 0.5,
          speedX: (Math.random() - 0.5) * 0.35,
          speedY: (Math.random() - 0.5) * 0.35
        })
      );
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((particle) => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        if (particle.x < 0 || particle.x > width) {
          particle.speedX *= -1;
        }

        if (particle.y < 0 || particle.y > height) {
          particle.speedY *= -1;
        }

        ctx.beginPath();
        ctx.arc(
          particle.x,
          particle.y,
          particle.radius,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = "rgba(150, 150, 150, 0.55)";
        ctx.fill();
      });

      animationFrame = requestAnimationFrame(animate);
    }

    resizeCanvas();
    animate();

    window.addEventListener("resize", resizeCanvas);

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrame);
      } else {
        cancelAnimationFrame(animationFrame);
        animate();
      }
    });
  }
})();
