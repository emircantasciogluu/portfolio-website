// Navigation toggle
const toggleButton = document.querySelector(".nav-toggle");
const navList = document.querySelector(".nav-list");

toggleButton.addEventListener("click", () => {
  navList.classList.toggle("active");
});

// Smooth scrolling
document.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    target.scrollIntoView({ behavior: "smooth" });

    navList.classList.remove("active");
  });
});

// Form validation
const form = document.getElementById("contact-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");

  if (!name.value || !email.value || !message.value) {
    alert("Please fill in all fields.");
    return;
  }

  alert("Message sent successfully!");
  form.reset();
});

// Debug log
console.log("Portfolio project loaded successfully");
