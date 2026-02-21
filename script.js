const typedText = document.getElementById("typedText");
const words = ["interactive web apps.", "modern UI systems.", "memorable user experiences."];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
  const current = words[wordIndex];
  const displayed = isDeleting
    ? current.slice(0, Math.max(charIndex - 1, 0))
    : current.slice(0, Math.min(charIndex + 1, current.length));

  typedText.textContent = displayed;
  charIndex = displayed.length;

  let delay = isDeleting ? 45 : 90;
  if (!isDeleting && displayed === current) {
    delay = 1300;
    isDeleting = true;
  } else if (isDeleting && displayed.length === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    delay = 250;
  }

  setTimeout(typeLoop, delay);
}

typeLoop();

const themeToggle = document.getElementById("themeToggle");
const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light" || (!savedTheme && prefersLight)) {
  document.documentElement.classList.add("light");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  document.documentElement.classList.toggle("light");
  const isLight = document.documentElement.classList.contains("light");
  localStorage.setItem("theme", isLight ? "light" : "dark");
  themeToggle.textContent = isLight ? "☀️" : "🌙";
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));

const filterButtons = [...document.querySelectorAll(".filter")];
const projectCards = [...document.querySelectorAll(".project-card")];
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;

    projectCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.type === filter;
      card.classList.toggle("hidden", !matches);
    });
  });
});

const projectDetails = {
  dashboard: {
    title: "SaaS Analytics Dashboard",
    description:
      "Built with React + D3, featuring realtime charts, custom reports, and role-based views for product and finance teams.",
  },
  "design-system": {
    title: "Design System Kit",
    description:
      "Token-driven component library with visual regression testing, MDX docs, and framework wrappers for React and Vue.",
  },
  "audit-cli": {
    title: "Performance Audit CLI",
    description:
      "A Node.js CLI that runs Lighthouse, a11y checks, and bundle analysis, outputting score trends to CI dashboards.",
  },
};

const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const closeModal = document.getElementById("closeModal");

[...document.querySelectorAll(".project-btn")].forEach((button) => {
  button.addEventListener("click", () => {
    const detail = projectDetails[button.dataset.project];
    modalTitle.textContent = detail.title;
    modalDescription.textContent = detail.description;
    modal.showModal();
  });
});

closeModal.addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
  const { left, right, top, bottom } = modal.getBoundingClientRect();
  const insideBounds =
    event.clientX >= left && event.clientX <= right && event.clientY >= top && event.clientY <= bottom;

  if (!insideBounds) {
    modal.close();
  }
});

const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    formMessage.textContent = "Please fill out all fields correctly before submitting.";
    formMessage.className = "form-message error";
    form.reportValidity();
    return;
  }

  formMessage.textContent = "Message sent! Thanks — I’ll get back to you soon.";
  formMessage.className = "form-message success";
  form.reset();
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".reveal").forEach((section) => observer.observe(section));

const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 500);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
