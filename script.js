// Fade-in effect on page load
window.addEventListener("load", () => {
  document.body.style.opacity = "1";
});

// Smooth typing placeholder effect
const input = document.querySelector("main input");

const suggestions = [
  "Search for Biryani...",
  "Try Pizza near you...",
  "Find Burgers...",
  "Explore Chinese food...",
  "Search for Desserts..."
];

let i = 0;
let j = 0;
let currentText = "";
let isDeleting = false;

function typeEffect() {
  currentText = suggestions[i];

  if (!isDeleting) {
    input.setAttribute("placeholder", currentText.substring(0, j++));
  } else {
    input.setAttribute("placeholder", currentText.substring(0, j--));
  }

  if (j === currentText.length + 1) {
    isDeleting = true;
    setTimeout(typeEffect, 1200);
    return;
  }

  if (j === 0) {
    isDeleting = false;
    i = (i + 1) % suggestions.length;
  }

  setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();

// Navbar scroll effect
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");

  if (window.scrollY > 50) {
    header.style.background = "#e23744";
    header.style.transition = "0.3s";
  } else {
   header.style.background = "#e23744";
  }
});

// Input focus animation
input.addEventListener("focus", () => {
  input.style.transform = "scale(1.05)";
});

input.addEventListener("blur", () => {
  input.style.transform = "scale(1)";
});