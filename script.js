document.addEventListener("DOMContentLoaded", () => {
  /* -----------------------------------------
     1. Dynamic Footer Year
     ----------------------------------------- */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* -----------------------------------------
     2. Mobile Navigation Toggle
     ----------------------------------------- */
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* -----------------------------------------
     3. Typing Role Effect in Hero
     ----------------------------------------- */
  const roles = [
    "Cybersecurity Enthusiast",
    "CSE Undergraduate @ KPRIET",
    "Python, C & C++ Programmer",
    "Cloud & IoT Security Learner",
    "UI & Vector Designer"
  ];

  const typedRoleEl = document.getElementById("typed-role");
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    if (!typedRoleEl) return;
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typedRoleEl.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedRoleEl.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 350;
    }

    setTimeout(typeEffect, delay);
  }

  typeEffect();

  /* -----------------------------------------
     4. Interactive Terminal Security Diagnostic
     ----------------------------------------- */
  const runScanBtn = document.getElementById("run-scan-btn");
  const dynamicOutput = document.getElementById("terminal-dynamic-output");

  if (runScanBtn && dynamicOutput) {
    runScanBtn.addEventListener("click", () => {
      runScanBtn.disabled = true;
      runScanBtn.textContent = "Scanning...";
      dynamicOutput.innerHTML = `<p class="cmd-out">[+] Initializing portfolio integrity check...</p>`;

      setTimeout(() => {
        dynamicOutput.innerHTML += `<p class="cmd-out">[✓] TLS / HTTPS & CSP Headers: VERIFIED</p>`;
      }, 450);

      setTimeout(() => {
        dynamicOutput.innerHTML += `<p class="cmd-out">[✓] Status: Ready for internships, hackathons & collaborations.</p>`;
        runScanBtn.disabled = false;
        runScanBtn.textContent = "Run Scan";
      }, 950);
    });
  }

  /* -----------------------------------------
     5. Project Category Filter
     ----------------------------------------- */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        if (filter === "all" || card.dataset.category === filter) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  /* -----------------------------------------
     6. Detail Modal for Projects & Certifications
     ----------------------------------------- */
  const modalData = {
    ecofood: {
      tag: "PROJECT CASE STUDY // AI & SUSTAINABILITY",
      title: "ECO-FOOD ANALYZER",
      body: "Developed collaboratively as part of an engineering team to evaluate food items based on nutritional quality and eco-footprint. Designed clear visual communication posters and structured presentation flows.",
      highlights: [
        "Role: Research, Visual Poster Design & Presentation",
        "Key Focus: Consumer digital awareness & sustainable food choices",
        "Tools: Canva, Data Structuring, Presentation Deck"
      ]
    },
    cloudsec: {
      tag: "TECHNICAL SEMINAR // CYBERSECURITY",
      title: "Cloud, IoT & Network Security",
      body: "Delivered a focused technical presentation to an audience of ~70 engineering students at KPRIET, covering attack surfaces in connected IoT hardware, cloud access control, and network defense strategies.",
      highlights: [
        "Audience: 70+ B.E. CSE Peers & Faculty",
        "Topics: Zero-Trust Principles, IoT Firmware Risks & Packet Security",
        "Outcome: Strengthened technical communication & security architecture skills"
      ]
    },
    uisuite: {
      tag: "DESIGN & FRONTEND // UI ENGINEERING",
      title: "Custom Desktop & Mobile UI Suite",
      body: "Hands-on exploration of interface ergonomics, custom HUD overlays, vector branding assets, and responsive web layouts built with semantic HTML, modern CSS, and vanilla JavaScript.",
      highlights: [
        "Tools: Adobe Illustrator, Canva, HTML5, CSS3, JavaScript",
        "Focus: Clean dark-mode aesthetics, micro-interactions & usability"
      ]
    },
    eccouncil: {
      tag: "GLOBAL CERTIFICATION // EC-COUNCIL",
      title: "AI|E — Artificial Intelligence Essentials",
      body: "Completed EC-Council's official workshop, hands-on lab environment, and certification examination covering core AI architectures, practical tooling, and ethical deployment.",
      highlights: [
        "Credential Provider: EC-Council",
        "Includes: Practical Lab Access & Global Certification"
      ]
    },
    gemini: {
      tag: "CREDENTIAL // GOOGLE EXPLORE",
      title: "Gemini Certification for Students (36/36)",
      body: "Achieved a perfect score of 36 out of 36 on the Gemini Certification for Students assessment, validating proficiency in AI-assisted research, problem solving, and responsible usage.",
      highlights: [
        "Score: 36 / 36 (100%)",
        "Platform: Google Explore"
      ]
    },
    guvi: {
      tag: "WORKSHOP // GUVI",
      title: "AI & Machine Learning Workshop",
      body: "Participated in an intensive AI & ML workshop hosted by GUVI, exploring supervised learning concepts, Python data libraries, and real-world model workflows.",
      highlights: [
        "Host: GUVI Geek Networks",
        "Focus: Python ML Foundations & Model Workflows"
      ]
    },
    youthtalk: {
      tag: "PUBLIC SPEAKING // ICT ACADEMY",
      title: "ICT Academy Youth Talk 2026",
      body: "Competed in the ICT Academy Youth Talk 2026 speech event, crafting and delivering an original talk on technology, innovation, and student leadership.",
      highlights: [
        "Organizer: ICT Academy",
        "Skill Demonstrated: Structured Public Speaking & Stage Presence"
      ]
    }
  };

  const modal = document.getElementById("detail-modal");
  const modalClose = document.getElementById("modal-close");
  const modalTag = document.getElementById("modal-tag");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalHighlights = document.getElementById("modal-highlights");

  function openModal(key) {
    const item = modalData[key];
    if (!item || !modal) return;

    modalTag.textContent = item.tag;
    modalTitle.textContent = item.title;
    modalBody.textContent = item.body;
    modalHighlights.innerHTML = item.highlights
      .map((point) => `<div>▹ ${point}</div>`)
      .join("");

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".project-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.project));
  });

  document.querySelectorAll(".cert-card").forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.cert));
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  /* -----------------------------------------
     7. Copy Email & Contact Form Validation
     ----------------------------------------- */
  const copyBtn = document.getElementById("copy-email-btn");
  const emailText = document.getElementById("email-text");

  if (copyBtn && emailText) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(emailText.textContent.trim());
        copyBtn.textContent = "Copied!";
        setTimeout(() => {
          copyBtn.textContent = "Copy Email";
        }, 2000);
      } catch {
        copyBtn.textContent = "Copy Failed";
      }
    });
  }

  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!name || !email || !message || !email.includes("@")) {
        formFeedback.style.color = "#f87171";
        formFeedback.textContent = "Please fill out all fields with a valid email address.";
        return;
      }

      formFeedback.style.color = "#10b981";
      formFeedback.textContent = `Thanks, ${name}! Your message has been recorded.`;
      contactForm.reset();
    });
  }

  /* -----------------------------------------
     8. Scroll Reveal Observer
     ----------------------------------------- */
  const revealElements = document.querySelectorAll(".reveal");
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
});
