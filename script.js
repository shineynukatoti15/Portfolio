// 5. EmailJS Contact Form Submission
const EMAILJS_PUBLIC_KEY = "pVZFNEZ0T7NW5PWfp";
const EMAILJS_SERVICE_ID = "service_07t6n8k";
const EMAILJS_TEMPLATE_ID = "template_ofg7ivs"; 
// 1. Add blur/background to navbar on scroll
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (!navbar) return;
  if (window.scrollY > 30) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// 2. Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

// 3. Smooth scroll for all in-page anchor links (including "Get in Touch")
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const href = anchor.getAttribute("href");
    if (!href || href === "#") return;

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
      history.pushState(null, "", href);
    } else if (href === "#contact") {
      e.preventDefault();
      console.error('Missing id="contact" on the contact section/footer in index.html');
    }
  });
});

// 4. Research & AI category filter
const filterBtns = document.querySelectorAll(".filter-btn");
const researchCards = document.querySelectorAll(".research-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");
    researchCards.forEach((card) => {
      const category = card.getAttribute("data-category");
      if (filter === "all" || category === filter) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// 5. Smooth scroll-reveal animations
const revealElements = document.querySelectorAll(".reveal");

if (revealElements.length > 0 && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => observer.observe(el));
} else {
  // Fallback so content stays visible if IntersectionObserver isn't supported
  revealElements.forEach((el) => el.classList.add("visible"));
}

// 6. EmailJS Contact Form Submission
const EMAILJS_PUBLIC_KEY = "service_07t6n8k";     // Paste from EmailJS -> Account -> General
const EMAILJS_SERVICE_ID = "template_81ti2kw";     // Your Gmail Service ID
const EMAILJS_TEMPLATE_ID = "pVZFNEZ0T7NW5PWfp";   // Paste from EmailJS -> Email Templates

if (typeof emailjs !== "undefined" && EMAILJS_PUBLIC_KEY !== "service_07t6n8k") {
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
}

const contactForm = document.getElementById("contactForm");
const sendBtn = document.getElementById("sendBtn");
const formStatus = document.getElementById("formStatus");

if (contactForm && sendBtn && formStatus) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    sendBtn.disabled = true;
    sendBtn.textContent = "Sending...";
    formStatus.textContent = "";
    formStatus.className = "form-status";

    if (typeof emailjs === "undefined") {
      formStatus.textContent = "Email service failed to load. Please refresh or email me directly.";
      formStatus.classList.add("error");
      sendBtn.disabled = false;
      sendBtn.textContent = "Send Message →";
      return;
    }

    emailjs
      .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, this)
      .then(() => {
        formStatus.textContent = "Message sent successfully! I'll get back to you soon.";
        formStatus.classList.add("success");
        contactForm.reset();
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        formStatus.textContent = "Failed to send message. Please email me directly instead.";
        formStatus.classList.add("error");
      })
      .finally(() => {
        sendBtn.disabled = false;
        sendBtn.textContent = "Send Message →";
      });
  });
}
