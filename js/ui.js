/* ==========================================================
   REVEAL ANIMATION
========================================================== */

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },

  {
    threshold: 0.15,
  },
);

document.querySelectorAll(".reveal").forEach((item) => {
  revealObserver.observe(item);
});

/* ==========================================================
   COUNTER ANIMATION
========================================================== */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const counter = entry.target;

      const target = Number(counter.dataset.target);

      let current = 0;

      const increment = Math.ceil(target / 100);

      function update() {
        current += increment;

        if (current >= target) {
          counter.textContent = target.toLocaleString() + "+";
        } else {
          counter.textContent = current.toLocaleString();

          requestAnimationFrame(update);
        }
      }

      update();

      counterObserver.unobserve(counter);
    });
  },

  {
    threshold: 0.5,
  },
);

counters.forEach((counter) => {
  counterObserver.observe(counter);
});
