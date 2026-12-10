/* ==========================================================
   ResQBite
   Meals Page
   Author: Saheli Sen
========================================================== */
/* ==========================================================
   APPLICATION STATE
========================================================== */

let meals = [];

/* ==========================================================
   DOM
========================================================== */

const mealContainer = document.getElementById("mealContainer");

const resultsCount = document.getElementById("resultsCount");

const searchInput = document.getElementById("mealSearch");

const categoryFilter = document.getElementById("categoryFilter");

const priceFilter = document.getElementById("priceFilter");

const sortMeals = document.getElementById("sortMeals");

/* ==========================================================
   LOAD JSON DATA
========================================================== */

async function loadMeals() {
  try {
    const response = await fetch("data/meals.json");

    if (!response.ok) {
      throw new Error("Unable to load meals.");
    }

    meals = await response.json();

    displayMeals(meals);
  } catch (error) {
    console.error(error);
  }
}

/* ==========================================================
   FAVORITES
========================================================== */

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

/* ==========================================================
   CREATE CARD
========================================================== */

function createMealCard(meal) {
  const favorite = favorites.includes(meal.id);

  return `

    <article class="meal-card">

        <span class="meal-badge ${meal.badgeClass}">
            ${meal.badge}
        </span>

        <button
            class="favorite-btn"
            data-id="${meal.id}">
            ${favorite ? "❤️" : "🤍"}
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

                <span>${meal.discount}% OFF</span>

            </div>

            <p class="pickup">

                Pickup ${meal.pickup}

            </p>

            <button class="primary-btn">

                Reserve Meal

            </button>

        </div>

    </article>

    `;
}

/* ==========================================================
   DISPLAY MEALS
========================================================== */

function displayMeals(list) {
  mealContainer.innerHTML = list.map(createMealCard).join("");

  resultsCount.textContent = `${list.length} meals found`;
}

/* ==========================================================
   FILTERS
========================================================== */

function filterMeals() {
  let filtered = [...meals];

  const keyword = searchInput.value.toLowerCase();

  filtered = filtered.filter(
    (meal) =>
      meal.name.toLowerCase().includes(keyword) ||
      meal.restaurant.toLowerCase().includes(keyword),
  );

  if (categoryFilter.value !== "all") {
    filtered = filtered.filter(
      (meal) => meal.category === categoryFilter.value,
    );
  }

  if (priceFilter.value !== "all") {
    filtered = filtered.filter(
      (meal) => meal.price <= Number(priceFilter.value),
    );
  }

  switch (sortMeals.value) {
    case "priceLow":
      filtered.sort((a, b) => a.price - b.price);

      break;

    case "priceHigh":
      filtered.sort((a, b) => b.price - a.price);

      break;

    case "discount":
      filtered.sort((a, b) => b.discount - a.discount);

      break;
  }

  displayMeals(filtered);
}

/* ==========================================================
   FAVORITES
========================================================== */

document.addEventListener("click", (event) => {
  const button = event.target.closest(".favorite-btn");

  if (!button) return;

  const id = Number(button.dataset.id);

  if (favorites.includes(id)) {
    favorites = favorites.filter((meal) => meal !== id);
  } else {
    favorites.push(id);
  }

  localStorage.setItem(
    "favorites",

    JSON.stringify(favorites),
  );

  filterMeals();
});

/* ==========================================================
   EVENTS
========================================================== */

searchInput.addEventListener(
  "input",

  filterMeals,
);

categoryFilter.addEventListener(
  "change",

  filterMeals,
);

priceFilter.addEventListener(
  "change",

  filterMeals,
);

sortMeals.addEventListener(
  "change",

  filterMeals,
);

/* ==========================================================
   INIT
========================================================== */

loadMeals();
