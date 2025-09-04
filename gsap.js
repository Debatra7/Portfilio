// GSAP Animations and Menu Functionality
gsap.registerPlugin(ScrollTrigger);

// Loading Screen Elements
const loadingScreen = document.querySelector("#loading-screen");
const cursor = document.querySelector(".cursor");
const loadingProgress = document.querySelector(".loading-progress");
const typingText = document.querySelector("#typing-text");

// Loading Screen Animation
function initLoadingScreen() {
  const name = "Debatra";
  let currentIndex = 0;

  // Hide the main content initially
  document.body.style.overflow = "hidden";

  // Type out the name character by character
  const typeWriter = setInterval(() => {
    if (currentIndex < name.length) {
      typingText.textContent += name[currentIndex];
      currentIndex++;

      // Animate the typing text appearance
      gsap.to(typingText, {
        opacity: 1,
        y: 0,
        duration: 0.1,
        ease: "power2.out",
      });
    } else {
      clearInterval(typeWriter);

      // Show cursor after typing is complete
      gsap.to(cursor, {
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
      });

      // Start loading bar animation
      gsap.to(loadingProgress, {
        width: "100%",
        duration: 1,
        ease: "power2.inOut",
        onComplete: () => {
          // Fade out loading screen
          gsap.to(loadingScreen, {
            opacity: 0,
            duration: 0.5,
            ease: "power2.inOut",
            onComplete: () => {
              loadingScreen.classList.add("fade-out");
              document.body.style.overflow = "auto";

              // Initialize page animations after loading screen
              initPageAnimations();
              initScrollAnimations();
              initAllAnimations();
            },
          });
        },
      });
    }
  }, 100); // Type speed: 150ms per character
}

// DOM Elements
const menuIconContainer = document.querySelector("#menu-icon-container");
const navLinksContainer = document.querySelector("#nav-links-container");
const menuIcon = document.querySelector("#menu-icon");
const closeIcon = document.querySelector("#close-icon");
const navLinks = document.querySelectorAll(".nav-link a");
const sections = document.querySelectorAll("section");
const containers = document.querySelectorAll(
  "#main-container, #about-container, #projects-container, #contact-container"
);

// Initial page load animation
function initPageAnimations() {
  // Header animation with scene-like transition
  gsap.from("header", {
    y: -100,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
  });

  // Logo animation with micro-interaction
  gsap.from("#logo-image-container", {
    x: -50,
    opacity: 0,
    duration: 1,
    delay: 0.2,
    ease: "power3.out",
  });

  // Navigation links animation with stagger
  gsap.from(".nav-link", {
    y: -30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    delay: 0.4,
    ease: "power3.out",
  });

  // Menu icon animation
  gsap.from("#menu-icon-container", {
    x: 50,
    opacity: 0,
    duration: 1,
    delay: 0.6,
    ease: "power3.out",
  });

  // Hero section animations with text reveal
  initHeroAnimations();

  // Add micro-interactions to navigation
  initNavigationInteractions();
}

// Menu animations with GSAP
function animateMenuOpen() {
  // Animate menu container
  gsap.to(navLinksContainer, {
    right: 0,
    duration: 0.6,
    ease: "power3.out",
  });

  // Animate menu icon
  gsap.to(menuIcon, {
    rotation: 180,
    opacity: 0,
    duration: 0.3,
    ease: "power2.inOut",
  });

  // Animate close icon
  gsap.to(closeIcon, {
    rotation: 0,
    opacity: 1,
    duration: 0.3,
    delay: 0.2,
    ease: "power2.inOut",
  });

  // Animate navigation links
  gsap.to(".nav-link", {
    x: 0,
    opacity: 1,
    duration: 0.6,
    stagger: 0.1,
    delay: 0.3,
    ease: "power3.out",
  });

  // Prevent body scroll
  document.body.style.overflow = "hidden";
}

function animateMenuClose() {
  // Animate menu container
  gsap.to(navLinksContainer, {
    right: "-100%",
    duration: 0.6,
    ease: "power3.in",
  });

  // Animate menu icon
  gsap.to(menuIcon, {
    rotation: 0,
    opacity: 1,
    duration: 0.3,
    delay: 0.3,
    ease: "power2.inOut",
  });

  // Animate close icon
  gsap.to(closeIcon, {
    rotation: -180,
    opacity: 0,
    duration: 0.3,
    ease: "power2.inOut",
  });

  // Animate navigation links
  gsap.to(".nav-link", {
    x: 50,
    opacity: 0,
    duration: 0.4,
    stagger: 0.05,
    ease: "power3.in",
  });

  // Restore body scroll
  document.body.style.overflow = "auto";
}

// Toggle menu function
function toggleMenu() {
  const isActive = navLinksContainer.classList.contains("active");

  if (isActive) {
    navLinksContainer.classList.remove("active");
    menuIcon.classList.remove("active");
    closeIcon.classList.remove("active");
    animateMenuClose();
  } else {
    navLinksContainer.classList.add("active");
    menuIcon.classList.add("active");
    closeIcon.classList.add("active");
    animateMenuOpen();
  }
}

// Hero Section Animations with Text Reveal
function initHeroAnimations() {
  // Text reveal animation with stagger
  gsap.to(".title-line", {
    opacity: 1,
    y: 0,
    duration: 1,
    stagger: 0.2,
    delay: 0.8,
    ease: "power3.out",
  });

  // Subtitle animation
  gsap.to(".hero-subtitle", {
    opacity: 1,
    x: 0,
    duration: 0.8,
    delay: 1.2,
    ease: "power3.out",
  });

  // Description animation
  gsap.to(".hero-description", {
    opacity: 1,
    y: 0,
    duration: 0.8,
    delay: 1.4,
    ease: "power3.out",
  });

  // Buttons animation
  gsap.to(".hero-buttons", {
    opacity: 1,
    y: 0,
    duration: 0.8,
    delay: 1.6,
    ease: "power3.out",
  });

  // Floating elements animation
  gsap.from(".floating-shape", {
    scale: 0,
    rotation: 180,
    duration: 1.5,
    stagger: 0.2,
    delay: 1.8,
    ease: "back.out(1.7)",
  });

  // Add continuous floating animation
  gsap.to(".floating-shape", {
    y: "+=20",
    rotation: "+=360",
    duration: 3,
    stagger: 0.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });
}

// Navigation Interactions
function initNavigationInteractions() {
  // Logo hover effect
  const logo = document.querySelector("#logo-image-container");
  logo.addEventListener("mouseenter", () => {
    gsap.to(logo, {
      scale: 1.1,
      rotation: 5,
      duration: 0.3,
      ease: "power2.out",
    });
  });

  logo.addEventListener("mouseleave", () => {
    gsap.to(logo, {
      scale: 1,
      rotation: 0,
      duration: 0.3,
      ease: "power2.out",
    });
  });

  // Navigation link hover animations with micro-interactions
  navLinks.forEach((link) => {
    link.addEventListener("mouseenter", () => {
      gsap.to(link, {
        y: -3,
        scale: 1.05,
        duration: 0.3,
        ease: "power2.out",
      });
    });

    link.addEventListener("mouseleave", () => {
      gsap.to(link, {
        y: 0,
        scale: 1,
        duration: 0.3,
        ease: "power2.out",
      });
    });
  });
}

// Scroll-triggered animations with advanced effects
function initScrollAnimations() {
  // Section animations with parallax effect
  sections.forEach((section, index) => {
    gsap.fromTo(
      section,
      {
        opacity: 0,
        y: 100,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      }
    );
  });

  // About section animations
  initAboutAnimations();

  // Projects section animations
  initProjectsAnimations();

  // Contact section animations
  initContactAnimations();

  // Parallax scrolling effects
  initParallaxEffects();
}

// About Section Animations
function initAboutAnimations() {
  // Section header animation
  gsap.fromTo(
    ".section-header",
    {
      opacity: 0,
      y: 50,
    },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".section-header",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    }
  );

  // Skills grid animation with stagger
  gsap.fromTo(
    ".skill-item",
    {
      opacity: 0,
      y: 50,
      scale: 0.8,
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      stagger: 0.2,
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: ".skills-grid",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    }
  );

  // Profile card animation
  gsap.fromTo(
    ".profile-card",
    {
      opacity: 0,
      x: 50,
      rotation: 5,
    },
    {
      opacity: 1,
      x: 0,
      rotation: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".profile-card",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    }
  );

  // Add hover effects to skill items
  document.querySelectorAll(".skill-item").forEach((item) => {
    item.addEventListener("mouseenter", () => {
      gsap.to(item, {
        scale: 1.05,
        y: -10,
        duration: 0.3,
        ease: "power2.out",
      });
    });

    item.addEventListener("mouseleave", () => {
      gsap.to(item, {
        scale: 1,
        y: 0,
        duration: 0.3,
        ease: "power2.out",
      });
    });
  });
}

// Projects Section Animations
function initProjectsAnimations() {
  // Project cards animation with flip effect
  gsap.fromTo(
    ".project-card",
    {
      opacity: 0,
      y: 100,
      rotationX: 45,
    },
    {
      opacity: 1,
      y: 0,
      rotationX: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".projects-grid",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    }
  );

  // Add card flip animations on hover
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("mouseenter", () => {
      gsap.to(card, {
        y: -15,
        rotationY: 5,
        scale: 1.02,
        duration: 0.4,
        ease: "power2.out",
      });
    });

    card.addEventListener("mouseleave", () => {
      gsap.to(card, {
        y: 0,
        rotationY: 0,
        scale: 1,
        duration: 0.4,
        ease: "power2.out",
      });
    });
  });

  // Tech tags animation
  gsap.fromTo(
    ".tech-tag",
    {
      opacity: 0,
      scale: 0,
    },
    {
      opacity: 1,
      scale: 1,
      duration: 0.5,
      stagger: 0.1,
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: ".projects-grid",
        start: "top 60%",
        toggleActions: "play none none reverse",
      },
    }
  );
}

// Contact Section Animations
function initContactAnimations() {
  // Contact info animation
  gsap.fromTo(
    ".contact-info",
    {
      opacity: 0,
      x: -50,
    },
    {
      opacity: 1,
      x: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".contact-content",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    }
  );

  // Contact form animation
  gsap.fromTo(
    ".contact-form",
    {
      opacity: 0,
      x: 50,
    },
    {
      opacity: 1,
      x: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".contact-content",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    }
  );

  // Social links animation with stagger
  gsap.fromTo(
    ".social-link",
    {
      opacity: 0,
      y: 30,
      scale: 0.8,
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.6,
      stagger: 0.1,
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: ".social-links",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    }
  );

  // Form input focus animations
  document.querySelectorAll(".form-input").forEach((input) => {
    input.addEventListener("focus", () => {
      gsap.to(input, {
        scale: 1.02,
        duration: 0.3,
        ease: "power2.out",
      });
    });

    input.addEventListener("blur", () => {
      gsap.to(input, {
        scale: 1,
        duration: 0.3,
        ease: "power2.out",
      });
    });
  });

  // Social link hover effects
  document.querySelectorAll(".social-link").forEach((link) => {
    link.addEventListener("mouseenter", () => {
      gsap.to(link, {
        y: -5,
        scale: 1.05,
        duration: 0.3,
        ease: "power2.out",
      });
    });

    link.addEventListener("mouseleave", () => {
      gsap.to(link, {
        y: 0,
        scale: 1,
        duration: 0.3,
        ease: "power2.out",
      });
    });
  });
}

// Parallax Scrolling Effects
function initParallaxEffects() {
  // Floating shapes parallax
  gsap.to(".floating-shape", {
    y: (i, target) => -ScrollTrigger.maxScroll(window) * target.dataset.speed,
    ease: "none",
    scrollTrigger: {
      trigger: "body",
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  });

  // Background parallax for sections
  gsap.utils.toArray("section").forEach((section, index) => {
    if (index > 0) {
      gsap.to(section, {
        backgroundPosition: "50% 100px",
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }
  });
}

// Button Animations with Morphing Effects
function initButtonAnimations() {
  document
    .querySelectorAll(".btn-primary, .btn-secondary, .btn-resume")
    .forEach((btn) => {
      btn.addEventListener("mouseenter", () => {
        gsap.to(btn, {
          scale: 1.05,
          y: -3,
          boxShadow: "0 15px 40px rgba(102, 126, 234, 0.4)",
          duration: 0.3,
          ease: "power2.out",
        });
      });

      btn.addEventListener("mouseleave", () => {
        gsap.to(btn, {
          scale: 1,
          y: 0,
          boxShadow: "0 10px 30px rgba(102, 126, 234, 0.3)",
          duration: 0.3,
          ease: "power2.out",
        });
      });

      btn.addEventListener("click", () => {
        gsap.to(btn, {
          scale: 0.95,
          duration: 0.1,
          yoyo: true,
          repeat: 1,
          ease: "power2.inOut",
        });
      });
    });
}

// Active Navigation State Management
function initActiveNavigation() {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link a");

  sections.forEach((section) => {
    ScrollTrigger.create({
      trigger: section,
      start: "top 50%",
      end: "bottom 50%",
      onEnter: () => {
        const id = section.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      },
      onEnterBack: () => {
        const id = section.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      },
    });
  });
}

// Smooth scrolling with GSAP
function smoothScrollTo(targetId) {
  const targetSection = document.querySelector(targetId);
  if (targetSection) {
    gsap.to(window, {
      duration: 1.5,
      scrollTo: {
        y: targetSection,
        offsetY: 80,
      },
      ease: "power3.inOut",
    });
  }
}

// Event listeners
menuIconContainer.addEventListener("click", toggleMenu);

// Button click handlers
document.addEventListener("DOMContentLoaded", () => {
  // Hero button handlers
  const viewWorkBtn = document.querySelector(
    '.btn-primary[data-text="View My Work"]'
  );
  const getInTouchBtn = document.querySelector(
    '.btn-secondary[data-text="Get In Touch"]'
  );

  if (viewWorkBtn) {
    viewWorkBtn.addEventListener("click", () => {
      smoothScrollTo("#projects");
    });
  }

  if (getInTouchBtn) {
    getInTouchBtn.addEventListener("click", () => {
      smoothScrollTo("#contact");
    });
  }
});

// Close menu when clicking on navigation links
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href");

    if (navLinksContainer.classList.contains("active")) {
      toggleMenu();
    }

    // Smooth scroll to section
    smoothScrollTo(targetId);
  });
});

// Close menu when clicking outside
document.addEventListener("click", (e) => {
  if (
    navLinksContainer.classList.contains("active") &&
    !navLinksContainer.contains(e.target) &&
    !menuIconContainer.contains(e.target)
  ) {
    toggleMenu();
  }
});

// Close menu on window resize
window.addEventListener("resize", () => {
  if (
    window.innerWidth > 768 &&
    navLinksContainer.classList.contains("active")
  ) {
    toggleMenu();
  }
});

// Mobile Detection
const isMobile = window.innerWidth <= 768;

// Initialize loading screen when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  initLoadingScreen();
});

// Initialize all animations after loading screen
function initAllAnimations() {
  // Initialize button animations
  initButtonAnimations();

  // Initialize active navigation
  initActiveNavigation();

  // Mobile optimizations
  if (isMobile) {
    // Disable some heavy animations on mobile
    gsap.set(".floating-shape", { display: "none" });

    // Simplify parallax effects
    ScrollTrigger.getAll().forEach((trigger) => {
      if (trigger.vars && trigger.vars.scrub) {
        trigger.kill();
      }
    });
  }
}

// Refresh ScrollTrigger on window resize
window.addEventListener("resize", () => {
  ScrollTrigger.refresh();

  // Re-initialize mobile optimizations
  if (window.innerWidth <= 768 && !isMobile) {
    location.reload(); // Simple way to reinitialize for mobile
  }
});

// Add data attributes for parallax speeds
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".floating-shape").forEach((shape, index) => {
    shape.setAttribute("data-speed", (index + 1) * 0.5);
  });
});
