// Scroll animations
const animatedElements = document.querySelectorAll(".scroll-animate");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add(
          "animate__animated",
          "animate__fadeInUp",
          "show",
        );
      } else {
        entry.target.classList.remove(
          "animate__animated",
          "animate__fadeInUp",
          "show",
        );
      }
    });
  },
  {
    threshold: 0.1,
  },
);

animatedElements.forEach((element) => {
  observer.observe(element);
});

// Section navigation
const sections = document.querySelectorAll("main > section");

const navigationLinks = document.querySelectorAll(
  ".navbar a[href^='#'], .hero-buttons a[href^='#']",
);

const navLinks = document.querySelectorAll(".nav-links a");

function showSection(targetId) {
  // Show the selected section and hide the others
  sections.forEach((section) => {
    section.hidden = section.id !== targetId;
  });

  // Update the active navigation link
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${targetId}`;

    link.classList.toggle("active-link", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  // Scroll to the top
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });

  // Refresh scroll animations for the newly visible section
  animatedElements.forEach((element) => {
    observer.unobserve(element);

    if (element.closest("section")?.id === targetId) {
      observer.observe(element);
    }
  });
}

// Handle navigation clicks
navigationLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    const targetId = link.getAttribute("href").slice(1);
    const targetSection = document.getElementById(targetId);

    if (targetSection && targetSection.matches("main > section")) {
      showSection(targetId);
    }
  });
});

// Show Home when the website loads
showSection("home");
