// Observer module: reveal animation on scroll.
const revealTargets = document.querySelectorAll(".section, .hero");

function addRevealClasses() {
  revealTargets.forEach((section) => section.classList.add("reveal"));
}

function showAll() {
  revealTargets.forEach((section) => section.classList.add("is-visible"));
}

addRevealClasses();

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  revealTargets.forEach((section) => observer.observe(section));
} else {
  showAll();
}
