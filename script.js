// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ===== MOBILE NAVIGATION TOGGLE =====
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");

  // Animate hamburger icon
  const spans = navToggle.querySelectorAll("span");
  spans[0].style.transform = navMenu.classList.contains("active")
    ? "rotate(45deg) translate(8px, 8px)"
    : "none";
  spans[1].style.opacity = navMenu.classList.contains("active") ? "0" : "1";
  spans[2].style.transform = navMenu.classList.contains("active")
    ? "rotate(-45deg) translate(8px, -8px)"
    : "none";
});

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll(".nav-link");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    const spans = navToggle.querySelectorAll("span");
    spans[0].style.transform = "none";
    spans[1].style.opacity = "1";
    spans[2].style.transform = "none";
  });
});

// ===== ACTIVE NAVIGATION LINK =====
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active");
    }
  });
});

// ===== SCROLL TO TOP BUTTON =====
const scrollToTop = document.getElementById("scrollToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollToTop.classList.add("visible");
  } else {
    scrollToTop.classList.remove("visible");
  }
});

scrollToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// ===== TYPING EFFECT FOR HERO TITLE =====
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.textContent = "";

  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }

  type();
}

// Initialize typing effect
window.addEventListener("load", () => {
  const typingElement = document.querySelector(".typing-text");
  if (typingElement) {
    typeWriter(typingElement, "Seetaram Sharma", 150);
  }
});

// ===== ANIMATED PARTICLES BACKGROUND =====
function createParticles() {
  const particlesContainer = document.getElementById("particles");
  if (!particlesContainer) return;

  const particleCount = 50;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.style.position = "absolute";
    particle.style.width = Math.random() * 4 + 1 + "px";
    particle.style.height = particle.style.width;
    particle.style.background = `rgba(99, 102, 241, ${Math.random() * 0.5})`;
    particle.style.borderRadius = "50%";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.animation = `float ${
      Math.random() * 10 + 5
    }s ease-in-out infinite`;
    particle.style.animationDelay = Math.random() * 5 + "s";

    particlesContainer.appendChild(particle);
  }
}

createParticles();

// ===== SKILL BARS ANIMATION ON SCROLL =====
function animateSkillBars() {
  const skillBars = document.querySelectorAll(".progress");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const width = entry.target.style.width;
          entry.target.style.width = "0%";
          setTimeout(() => {
            entry.target.style.width = width;
          }, 100);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  skillBars.forEach((bar) => observer.observe(bar));
}

animateSkillBars();

// ===== FADE IN ANIMATION ON SCROLL =====
function fadeInOnScroll() {
  const elements = document.querySelectorAll(
    ".project-card, .achievement-card, .skill-category, .timeline-item"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "0";
          entry.target.style.transform = "translateY(30px)";
          entry.target.style.transition = "all 0.6s ease-out";

          setTimeout(() => {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
          }, 100);

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  elements.forEach((element) => observer.observe(element));
}

fadeInOnScroll();

// ===== CONTACT FORM HANDLING =====
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Get form values
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const subject = document.getElementById("subject").value;
  const message = document.getElementById("message").value;

  // Create mailto link
  const mailtoLink = `mailto:seetaramsharma126@gmail.com?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
  )}`;

  // Open default email client
  window.location.href = mailtoLink;

  // Show success message
  alert("Thank you for your message! Your default email client will open.");

  // Reset form
  contactForm.reset();
});

// ===== SMOOTH SCROLL FOR ALL ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetSection = document.querySelector(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ===== DYNAMIC PROFILE IMAGE PLACEHOLDER =====
function createProfilePlaceholder() {
  const profileImage = document.getElementById("profileImage");

  // Create a canvas for placeholder
  const canvas = document.createElement("canvas");
  canvas.width = 450;
  canvas.height = 450;
  const ctx = canvas.getContext("2d");

  // Create gradient background
  const gradient = ctx.createLinearGradient(0, 0, 450, 450);
  gradient.addColorStop(0, "#6366f1");
  gradient.addColorStop(1, "#a855f7");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 450, 450);

  // Add initials
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 120px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("SS", 225, 225);

  // Set as image source
  profileImage.src = canvas.toDataURL();
  profileImage.alt = "Seetaram Sharma Profile";
}

// Check if profile image exists, if not create placeholder
const profileImage = document.getElementById("profileImage");
profileImage.addEventListener("error", () => {
  createProfilePlaceholder();
});

// Initialize placeholder if no src is set
if (!profileImage.src || profileImage.src.includes("profile-image.jpg")) {
  createProfilePlaceholder();
}

// ===== PROJECT IMAGE PLACEHOLDERS =====
function createProjectPlaceholder(img, text) {
  const canvas = document.createElement("canvas");
  canvas.width = 600;
  canvas.height = 400;
  const ctx = canvas.getContext("2d");

  // Background gradient
  const gradient = ctx.createLinearGradient(0, 0, 600, 400);
  gradient.addColorStop(0, "#1e293b");
  gradient.addColorStop(1, "#334155");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 600, 400);

  // Add icon
  ctx.fillStyle = "#6366f1";
  ctx.font = "bold 80px Arial";
  ctx.textAlign = "center";
  ctx.fillText("💻", 300, 150);

  // Add text
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "bold 24px Inter, sans-serif";
  ctx.fillText(text, 300, 280);

  img.src = canvas.toDataURL();
}

// Create placeholders for all project images
document.addEventListener("DOMContentLoaded", () => {
  const projectImages = document.querySelectorAll(".project-image img");
  projectImages.forEach((img, index) => {
    const projectTitle =
      img.closest(".project-card")?.querySelector("h4")?.textContent ||
      `Project ${index + 1}`;
    img.addEventListener("error", () => {
      createProjectPlaceholder(img, projectTitle);
    });

    // If image doesn't have a valid src, create placeholder immediately
    if (!img.src || img.src.includes(".jpg")) {
      createProjectPlaceholder(img, projectTitle);
    }
  });
});

// ===== COUNTER ANIMATION FOR STATS =====
function animateCounter(element, target, duration = 2000) {
  let current = 0;
  const increment = target / (duration / 16);

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target + "+";
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current) + "+";
    }
  }, 16);
}

// Animate platform counts on scroll
const platformCounts = document.querySelectorAll(".platform-count");
const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const text = entry.target.textContent;
        const match = text.match(/\d+/);
        if (match) {
          const number = parseInt(match[0]);
          animateCounter(entry.target, number);
        }
        countObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

platformCounts.forEach((count) => countObserver.observe(count));

// ===== CONSOLE MESSAGE =====
console.log(
  "%c👋 Welcome to my portfolio!",
  "color: #6366f1; font-size: 20px; font-weight: bold;"
);
console.log(
  "%cInterested in the code? Check out my GitHub!",
  "color: #a855f7; font-size: 14px;"
);
console.log(
  "%chttps://github.com/seetaramsharma",
  "color: #00d4ff; font-size: 12px;"
);

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener("keydown", (e) => {
  // Ctrl/Cmd + K to focus search or contact
  if ((e.ctrlKey || e.metaKey) && e.key === "k") {
    e.preventDefault();
    document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
  }

  // Esc to close mobile menu
  if (e.key === "Escape" && navMenu.classList.contains("active")) {
    navMenu.classList.remove("active");
  }
});

// ===== PAGE LOAD ANIMATIONS =====
window.addEventListener("load", () => {
  // Add loaded class to body for CSS animations
  document.body.classList.add("loaded");

  // Preload critical images
  const criticalImages = ["profile-image.jpg"];

  criticalImages.forEach((src) => {
    const img = new Image();
    img.src = src;
  });
});

// ===== THEME CUSTOMIZATION (Optional - for future enhancement) =====
function setThemeColor(color) {
  document.documentElement.style.setProperty("--primary-color", color);
}

// ===== PERFORMANCE OPTIMIZATION =====
// Lazy load images
if ("loading" in HTMLImageElement.prototype) {
  const images = document.querySelectorAll('img[loading="lazy"]');
  images.forEach((img) => {
    img.src = img.dataset.src;
  });
} else {
  // Fallback for browsers that don't support lazy loading
  const script = document.createElement("script");
  script.src =
    "https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js";
  document.body.appendChild(script);
}

// ===== ACCESSIBILITY ENHANCEMENTS =====
// Skip to main content
const skipLink = document.createElement("a");
skipLink.href = "#about";
skipLink.textContent = "Skip to main content";
skipLink.className = "skip-link";
skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 0;
    background: var(--primary-color);
    color: white;
    padding: 8px;
    text-decoration: none;
    z-index: 9999;
`;
skipLink.addEventListener("focus", () => {
  skipLink.style.top = "0";
});
skipLink.addEventListener("blur", () => {
  skipLink.style.top = "-40px";
});
document.body.insertBefore(skipLink, document.body.firstChild);

// ===== EASTER EGG =====
let konamiCode = [];
const konamiPattern = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

document.addEventListener("keydown", (e) => {
  konamiCode.push(e.key);
  konamiCode = konamiCode.slice(-10);

  if (konamiCode.join(",") === konamiPattern.join(",")) {
    // Activate special effect
    document.body.style.animation = "rainbow 2s infinite";
    setTimeout(() => {
      document.body.style.animation = "";
    }, 5000);

    console.log(
      "%c🎉 Konami Code Activated!",
      "color: #00d4ff; font-size: 24px; font-weight: bold;"
    );
  }
});

// Add rainbow animation
const style = document.createElement("style");
style.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(style);
