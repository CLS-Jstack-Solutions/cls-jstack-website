// Fade-in on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.1 });
document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

// Contact form (EmailJS). The public key is meant to be public.
// Restrict it to clsjstacksolutions.com in the EmailJS dashboard.
emailjs.init({ publicKey: "VRAfk8bmSTaPID3je" });

const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  submitBtn.disabled = true;
  status.style.color = "#1F4E5F";
  status.textContent = "Sending message...";
  const templateParams = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value,
  };
  emailjs
    .send("service_mgxecdf", "template_tazo1bd", templateParams)
    .then(() => {
      status.style.color = "green";
      status.textContent = "Message sent successfully!";
      form.reset();
      submitBtn.disabled = false;
    })
    .catch((error) => {
      console.error("EmailJS Error:", error);
      status.style.color = "red";
      status.textContent = "Failed to send message. Please try again.";
      submitBtn.disabled = false;
    });
});

// Mobile menu
const menuToggle = document.getElementById("mobile-menu");
const navLinks = document.querySelector(".nav-links");
const bars = menuToggle.querySelectorAll("span");

function resetBars() {
  bars[0].style.transform = "none";
  bars[1].style.opacity = "1";
  bars[2].style.transform = "none";
}

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  if (navLinks.classList.contains("active")) {
    bars[0].style.transform = "rotate(45deg) translate(5px, 5px)";
    bars[1].style.opacity = "0";
    bars[2].style.transform = "rotate(-45deg) translate(7px, -7px)";
  } else {
    resetBars();
  }
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    resetBars();
  });
});
