/* ==========================================================
   ResQBite
   Community Food Sustainability Platform
   Author: Saheli Sen
========================================================== */

/* ==========================================================
   APPLICATION STATE
========================================================== */

const app = {
  meals: [],
  favorites: [],
  theme: "light",
};

/* ==========================================================
   DOM ELEMENTS
========================================================== */

const featuredMealsContainer = document.getElementById("featuredMeals");
const counters = document.querySelectorAll(".counter");
const tickerTrack = document.querySelector(".ticker-track");
const themeButton = document.getElementById("themeToggle");
const searchInput = document.querySelector(".search-box input");
const menuButton = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

/* ==========================================================
   FEATURED MEALS DATA
========================================================== */

app.meals = [
  {
    id: 1,
    name: "Cheese Pizza Slice Box",
    restaurant: "Pizza Hub",
    category: "Pizza",
    price: 69,
    discount: "60% OFF",
    pickup: "Before 9 PM",
    badge: "Pickup Soon",
    badgeClass: "soon",
    image: "images/meals/pizza.jpg",
  },
  {
    id: 2,
    name: "Bakery Surprise Box",
    restaurant: "Sweet Oven",
    category: "Bakery",
    price: 79,
    discount: "65% OFF",
    pickup: "Before 7 PM",
    badge: "Last Chance",
    badgeClass: "last",
    image: "images/meals/bakery.jpg",
  },
  {
    id: 3,
    name: "Veg Thali",
    restaurant: "Green Bowl",
    category: "Lunch",
    price: 59,
    discount: "55% OFF",
    pickup: "Before 8 PM",
    badge: "Fresh",
    badgeClass: "fresh",
    image: "images/meals/thali.jpg",
  },
];

/* ==========================================================
   CREATE MEAL CARD
========================================================== */

function createMealCard(meal) {
  const isFavorite = app.favorites.includes(meal.id);

  return `
    <article class="meal-card reveal">

      <span class="meal-badge ${meal.badgeClass}">
        ${meal.badge}
      </span>

      <button
        class="favorite-btn"
        data-id="${meal.id}"
        aria-label="Save Meal">
        ${isFavorite ? "❤️" : "🤍"}
      </button>

      <img
        src="${meal.image}"
        alt="${meal.name}"
      >

      <div class="meal-content">

        <small>${meal.category}</small>

        <h3>${meal.name}</h3>

        <p class="restaurant">
          ${meal.restaurant}
        </p>

        <div class="meal-info">
          <span>₹${meal.price}</span>
          <span>${meal.discount}</span>
        </div>

        <p class="pickup">
          Pickup ${meal.pickup}
        </p>

        <button class="primary-btn reserve-btn">
          Reserve Meal
        </button>

      </div>

    </article>
  `;
}

/* ==========================================================
   LOAD FEATURED MEALS
========================================================== */

function loadFeaturedMeals() {
  if (!featuredMealsContainer) return;

  featuredMealsContainer.innerHTML = app.meals.map(createMealCard).join("");

  initReveal();
}

/* ==========================================================
   FAVORITES
========================================================== */

function loadFavorites() {
  const saved = localStorage.getItem("favorites");
  app.favorites = saved ? JSON.parse(saved) : [];
}

function saveFavorites() {
  localStorage.setItem("favorites", JSON.stringify(app.favorites));
}

function toggleFavorite(id) {
  if (app.favorites.includes(id)) {
    app.favorites = app.favorites.filter((mealId) => mealId !== id);
  } else {
    app.favorites.push(id);
  }

  saveFavorites();
  loadFeaturedMeals();
}

function initFavoriteButtons() {
  document.addEventListener("click", (event) => {
    const button = event.target.closest(".favorite-btn");

    if (!button) return;

    toggleFavorite(Number(button.dataset.id));
  });
}

/* ==========================================================
   COUNTER ANIMATION
========================================================== */

function animateCounter(counter) {
  const target = Number(counter.dataset.target);
  const duration = 1800;
  let start = 0;
  const increment = target / (duration / 16);

  function update() {
    start += increment;

    if (start < target) {
      counter.textContent = Math.floor(start).toLocaleString();
      requestAnimationFrame(update);
    } else {
      counter.textContent = target.toLocaleString();
    }
  }

  update();
}

function initCounters() {
  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.4,
    },
  );

  counters.forEach((counter) => observer.observe(counter));
}

/* ==========================================================
   SCROLL REVEAL
========================================================== */

function initReveal() {
  const observer = new IntersectionObserver(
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

  document.querySelectorAll(".reveal").forEach((element) => {
    observer.observe(element);
  });
}
/* ==========================================================
   TODAY'S RESCUE TICKER
========================================================== */

const tickerMessages = [
  "🍱 286 Rescue Meals Available Today",
  "🏪 42 Restaurants Donated Today",
  "🌍 680 kg Food Saved Today",
  "🎁 Double Green Points This Weekend",
  "❤️ Every Meal Rescued Makes a Difference",
];

function initTicker() {
  if (!tickerTrack) return;

  let index = 0;
  tickerTrack.textContent = tickerMessages[index];

  setInterval(() => {
    tickerTrack.style.opacity = "0";

    setTimeout(() => {
      index = (index + 1) % tickerMessages.length;
      tickerTrack.textContent = tickerMessages[index];
      tickerTrack.style.opacity = "1";
    }, 300);
  }, 3500);
}

/* ==========================================================
   DARK MODE
========================================================== */

function initTheme() {
  if (!themeButton) return;

  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    app.theme = "dark";
    themeButton.textContent = "☀️";
  } else {
    document.body.classList.remove("dark");
    themeButton.textContent = "🌙";
  }

  themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const darkMode = document.body.classList.contains("dark");

    app.theme = darkMode ? "dark" : "light";

    localStorage.setItem("theme", app.theme);

    themeButton.textContent = darkMode ? "☀️" : "🌙";
  });
}

/* ==========================================================
   LIVE SEARCH
========================================================== */

function initSearch() {
  if (!searchInput || !featuredMealsContainer) return;

  searchInput.addEventListener("input", () => {
    const keyword = searchInput.value.trim().toLowerCase();

    const filteredMeals = app.meals.filter(
      (meal) =>
        meal.name.toLowerCase().includes(keyword) ||
        meal.restaurant.toLowerCase().includes(keyword) ||
        meal.category.toLowerCase().includes(keyword),
    );

    featuredMealsContainer.innerHTML = filteredMeals
      .map(createMealCard)
      .join("");

    initReveal();
  });
}

/* ==========================================================
   MOBILE MENU
========================================================== */

function initMobileMenu() {
  if (!menuButton || !navLinks) return;

  menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

/* ==========================================================
   INITIALIZE APPLICATION
========================================================== */

function init() {
  loadFavorites();

  loadFeaturedMeals();

  initCounters();

  initReveal();

  initTicker();

  initTheme();

  initFavoriteButtons();

  initSearch();

  initMobileMenu();
}

document.addEventListener("DOMContentLoaded", init);
