/* ==========================================================
   ResQBite
   Donate Page
   Author: Saheli Sen
========================================================== */

/* ==========================================================
   DOM ELEMENTS
========================================================== */

const donationForm = document.getElementById("donationForm");

const quantityInput = donationForm.querySelector('input[type="number"]');

const originalPriceInput = donationForm.querySelectorAll(
  'input[type="number"]',
)[1];

const discountedPriceInput = donationForm.querySelectorAll(
  'input[type="number"]',
)[2];

const imageInput = donationForm.querySelector('input[type="file"]');

const pointsDisplay = document.getElementById("greenPoints");

/* ==========================================================
   GREEN POINTS
========================================================== */

function calculatePoints() {
  const quantity = Number(quantityInput.value) || 0;

  const original = Number(originalPriceInput.value) || 0;

  const discounted = Number(discountedPriceInput.value) || 0;

  let points = quantity * 5;

  if (original > 0 && discounted > 0) {
    const discount = ((original - discounted) / original) * 100;

    points += Math.floor(discount);
  }

  pointsDisplay.textContent = `${points} Points`;
}

quantityInput.addEventListener("input", calculatePoints);

originalPriceInput.addEventListener("input", calculatePoints);

discountedPriceInput.addEventListener("input", calculatePoints);

/* ==========================================================
   IMAGE PREVIEW
========================================================== */

const preview = document.createElement("div");

preview.className = "image-preview";

imageInput.insertAdjacentElement("afterend", preview);

imageInput.addEventListener("change", () => {
  preview.innerHTML = "";

  [...imageInput.files].forEach((file) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const img = document.createElement("img");

      img.src = e.target.result;

      img.alt = file.name;

      img.width = 120;

      preview.appendChild(img);
    };

    reader.readAsDataURL(file);
  });
});

/* ==========================================================
   SAVE DRAFT
========================================================== */

function saveDraft() {
  const formData = {};

  [...donationForm.elements].forEach((element) => {
    if (element.name && element.type !== "file") {
      formData[element.name] = element.value;
    }
  });

  localStorage.setItem("donationDraft", JSON.stringify(formData));
}

function loadDraft() {
  const draft = JSON.parse(localStorage.getItem("donationDraft"));

  if (!draft) return;

  [...donationForm.elements].forEach((element) => {
    if (draft[element.name]) {
      element.value = draft[element.name];
    }
  });

  calculatePoints();
}

donationForm.addEventListener("input", saveDraft);

/* ==========================================================
   SUBMIT
========================================================== */

donationForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!donationForm.checkValidity()) {
    donationForm.reportValidity();

    return;
  }

  localStorage.removeItem("donationDraft");

  alert("🎉 Thank you! Your food listing has been submitted successfully.");

  donationForm.reset();

  preview.innerHTML = "";

  pointsDisplay.textContent = "0 Points";
});

/* ==========================================================
   INITIALIZE
========================================================== */

loadDraft();

calculatePoints();
