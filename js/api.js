/* ==========================================================
   API LAYER
========================================================== */

async function getMeals() {
  try {
    const response = await fetch("data/meals.json");

    if (!response.ok) {
      throw new Error("Unable to load meals.");
    }

    return await response.json();
  } catch (error) {
    console.error(error);

    return [];
  }
}
