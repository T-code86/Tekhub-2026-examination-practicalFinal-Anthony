const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const popup = document.getElementById("popup");
const contactForm = document.getElementById("contactForm");
let popupTimer;

function showPopup(message) {
if (!popup) return;
  popup.textContent = message;
  popup.classList.add("show");
  window.clearTimeout(popupTimer);
  popupTimer = window.setTimeout(() => {
    popup.classList.remove("show");
  }, 3000);
}
if (menuToggle && navMenu) {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

if (navMenu) {
  navMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      navMenu.classList.remove("active");
      menuToggle?.setAttribute("aria-expanded", "false");
    }
  });
}

document.querySelectorAll(".popup-trigger, .nav-button, .btn-explore, .btn-quote").forEach((button) => {
  button.addEventListener("click", () => {
    const messages = {
      "nav-button": "Table booking is coming soon.",
      "btn-explore": "Table booking is not available at the moment. Please try again later.",
      "btn-quote": "Get a quote for table booking.",
    };
    const messageKey = Object.keys(messages).find((className) => button.classList.contains(className));
    showPopup(messageKey ? messages[messageKey] : "Button clicked!");
  });
});

 if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    showPopup("Thanks! Your form was submitted.");
    contactForm.reset();
  });
};