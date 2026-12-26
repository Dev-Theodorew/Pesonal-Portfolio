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
