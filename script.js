document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Scroll Progress Bar & Sticky Header Styling
  const scrollProgress = document.getElementById("scrollProgress");
  const navbar = document.getElementById("navbar");

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${scrollPercent}%`;
    }

    if (navbar) {
      navbar.classList.toggle("scrolled", scrollTop > 30);
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // 3. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
      });
    });
  }

  // 4. Intersection Observer for Smooth Scroll Reveals & Skill Bars
  const revealElements = document.querySelectorAll(".reveal");
  const progressBars = document.querySelectorAll(".progress-fill");

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          // Animate software progress bars when skills panel enters viewport
          entry.target.querySelectorAll(".progress-fill").forEach((bar) => {
            const targetWidth = bar.getAttribute("data-width");
            if (targetWidth) bar.style.width = targetWidth;
          });

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.14,
      rootMargin: "0px 0px -40px 0px",
    },
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // Fallback for progress bars if observed directly
  progressBars.forEach((bar) => {
    const parent = bar.closest(".reveal");
    if (!parent) {
      bar.style.width = bar.getAttribute("data-width") || "0%";
    }
  });

  // 5. Active Navigation Link Highlighting on Scroll
  const sections = document.querySelectorAll("section[id]");
  const navAnchors = document.querySelectorAll(".nav-link");

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navAnchors.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { threshold: 0.4 },
  );

  sections.forEach((sec) => sectionObserver.observe(sec));

  // 6. One-Click Copy Email Address
  const copyEmailCard = document.getElementById("copyEmailCard");
  const copyStatus = document.getElementById("copyStatus");

  if (copyEmailCard && copyStatus) {
    copyEmailCard.addEventListener("click", async () => {
      const email = "ksajid7954@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyStatus.textContent = "Copied!";
        setTimeout(() => {
          copyStatus.textContent = "Copy";
        }, 2200);
      } catch {
        copyStatus.textContent = email;
      }
    });
  }

  // 7. WhatsApp Message Launcher
  const whatsappForm = document.getElementById("whatsappForm");
  const whatsappMessage = document.getElementById("whatsappMessage");

  if (whatsappForm && whatsappMessage) {
    whatsappMessage.addEventListener("input", () => {
      whatsappMessage.setCustomValidity("");
    });

    whatsappForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const message = whatsappMessage.value.trim();

      if (!message) {
        whatsappMessage.setCustomValidity("Please enter a message before continuing.");
        whatsappMessage.reportValidity();
        return;
      }

      window.location.href = `https://wa.me/918901340789?text=${encodeURIComponent(message)}`;
    });
  }
});
