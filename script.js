// GOALVEX - Main JavaScript

document.addEventListener("DOMContentLoaded", () => {
  console.log("GOALVEX is ready!");

  // Mobile navigation
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      navigation.classList.toggle("active");
    });
  }

  // Navigation links
  document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
      if (navigation) {
        navigation.classList.remove("active");
      }
    });
  });

  // Button feedback
  document.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      if (button.dataset.action === "coming-soon") {
        alert("This GOALVEX feature is under development.");
      }
    });
  });

  // Current year
  const year = document.querySelector("#current-year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }
});
