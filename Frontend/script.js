/* ==========================================================
   Vaishnavi Vishwakarma — Interactive Timeline & Portfolio JS
   ========================================================== */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const toastEl = document.getElementById("toast");

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    setTimeout(() => toastEl.classList.remove("is-visible"), 2600);
  }

  // 1. Green Terminal Typing Line
  const typedEl = document.getElementById("typedLine");
  const lines = [
    "i build java, sql & medisure ai",
    "i develop clean oop backend logic",
    "i explore oracle cloud generative ai",
    "i solve problems with python & sql",
  ];

  if (typedEl && !prefersReducedMotion) {
    let idx = 0;
    let charIdx = lines[0].length;
    let deleting = true;

    const tick = () => {
      const current = lines[idx];
      if (deleting) {
        charIdx--;
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          idx = (idx + 1) % lines.length;
          setTimeout(tick, 350);
          return;
        }
        setTimeout(tick, 38);
      } else {
        charIdx++;
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(tick, 2100);
          return;
        }
        setTimeout(tick, 58);
      }
    };
    setTimeout(tick, 2000);
  }

  // 2. Interactive "My Timeline" with Gliding Magenta Needle
  const milestones = {
    btech: {
      title: "B.Tech Computer Science & Engineering",
      desc1:
        "Pursuing Bachelor of Technology in Computer Science & Engineering (2024–2028) at Indore Institute of Science and Technology, Indore with a current CGPA of 6.52 / 10.",
      desc2:
        "Building strong fundamentals in Java, Python, C, C++, SQL, and web technologies, following Class XII (77%) and Class X (91%) from Gurukul Vidhya Mandir, Nagda Junction.",
      primaryText: "Visit Institution Website",
      primaryUrl: "https://indoreinstitute.com/",
      secondaryText: "View LinkedIn Profile",
      secondaryUrl: "https://www.linkedin.com/in/vaishnavi-vishwakarma-984615381/",
      badgeCode: "IIST",
      orgName: "IIST Indore",
      orgUrl: "https://indoreinstitute.com/",
      orgLabel: "indoreinstitute.com",
    },
    oracle: {
      title: "Oracle Certified Professional — OCI 2025 Generative AI",
      desc1:
        "Earned the Oracle Cloud Infrastructure 2025 Certified Generative AI Professional credential from Oracle University on October 29, 2025.",
      desc2:
        "Covers Large Language Models, prompt engineering, OCI Generative AI service architecture, and enterprise AI workflows.",
      primaryText: "Verify on LinkedIn",
      primaryUrl: "https://www.linkedin.com/in/vaishnavi-vishwakarma-984615381/details/certifications/",
      secondaryText: "Oracle University",
      secondaryUrl: "https://education.oracle.com/",
      badgeCode: "OCI",
      orgName: "Oracle University",
      orgUrl: "https://education.oracle.com/",
      orgLabel: "education.oracle.com",
    },
    medisure: {
      title: "MediSure AI — Medicine Detection Application",
      desc1:
        "Developing an intelligent medicine detection application using Java, Python, HTML, CSS, JavaScript, and SQL to help users identify medicines from uploaded images.",
      desc2:
        "Implemented medicine image upload and identification functionality while building out end-to-end verification and database lookup.",
      primaryText: "View GitHub Profile",
      primaryUrl: "https://github.com/vaishnavivishwakarma2004-code",
      secondaryText: "Connect on LinkedIn",
      secondaryUrl: "https://www.linkedin.com/in/vaishnavi-vishwakarma-984615381/",
      badgeCode: "AI",
      orgName: "MediSure AI",
      orgUrl: "https://github.com/vaishnavivishwakarma2004-code",
      orgLabel: "github.com/vaishnavivishwakarma2004-code",
    },
    deloitte: {
      title: "Deloitte Data Analytics Job Simulation",
      desc1:
        "Completed the Deloitte Data Analytics Job Simulation on Forage (June 20, 2026), applying analytical reasoning to real-world datasets.",
      desc2:
        "Executed practical simulation tasks spanning structured data analysis and forensic technology workflows.",
      primaryText: "Verify on LinkedIn",
      primaryUrl: "https://www.linkedin.com/in/vaishnavi-vishwakarma-984615381/details/certifications/",
      secondaryText: "Explore Forage",
      secondaryUrl: "https://www.theforage.com/",
      badgeCode: "DATA",
      orgName: "Deloitte · Forage",
      orgUrl: "https://www.theforage.com/",
      orgLabel: "theforage.com",
    },
    nptel: {
      title: "Programming with Java — NPTEL Certification",
      desc1:
        "Completed the NPTEL Programming with Java course to strengthen core Java syntax, object-oriented programming, and problem-solving skills.",
      desc2:
        "Focused on classes, inheritance, interfaces, exception handling, and building a solid foundation for entry-level Java Developer roles.",
      primaryText: "Verify on LinkedIn",
      primaryUrl: "https://www.linkedin.com/in/vaishnavi-vishwakarma-984615381/details/certifications/",
      secondaryText: "NPTEL Portal",
      secondaryUrl: "https://nptel.ac.in/",
      badgeCode: "JAVA",
      orgName: "NPTEL Swayam",
      orgUrl: "https://nptel.ac.in/",
      orgLabel: "nptel.ac.in",
    },
  };

  const trackEl = document.getElementById("timelineTrack");
  const needleEl = document.getElementById("timelineNeedle");
  const pillBtns = document.querySelectorAll(".tl-pill");
  const detailEl = document.getElementById("timelineDetail");

  function moveNeedleTo(btn) {
    if (!trackEl || !needleEl || !btn) return;
    const trackRect = trackEl.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const xOffset = btnRect.left - trackRect.left + btnRect.width / 2;
    needleEl.style.transform = `translateX(${xOffset.toFixed(1)}px)`;
  }

  function setMilestone(key, btn) {
    const data = milestones[key];
    if (!data) return;

    pillBtns.forEach((b) => {
      b.classList.remove("is-active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-selected", "true");
    moveNeedleTo(btn);

    if (detailEl) detailEl.style.opacity = "0.45";
    setTimeout(() => {
      document.getElementById("tlTitle").textContent = data.title;
      document.getElementById("tlDesc1").textContent = data.desc1;
      document.getElementById("tlDesc2").textContent = data.desc2;

      const pLink = document.getElementById("tlPrimaryLink");
      pLink.innerHTML = `${data.primaryText} <span>&nearr;</span>`;
      pLink.href = data.primaryUrl;

      const sLink = document.getElementById("tlSecondaryLink");
      sLink.innerHTML = `${data.secondaryText} <span>&nearr;</span>`;
      sLink.href = data.secondaryUrl;

      document.getElementById("tlBadgeCode").textContent = data.badgeCode;
      document.getElementById("tlOrgName").textContent = data.orgName;

      const oUrl = document.getElementById("tlOrgUrl");
      oUrl.textContent = data.orgLabel;
      oUrl.href = data.orgUrl;

      if (detailEl) detailEl.style.opacity = "1";
    }, 110);
  }

  pillBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      setMilestone(btn.getAttribute("data-milestone"), btn);
    });
  });

  window.addEventListener("resize", () => {
    const active = document.querySelector(".tl-pill.is-active");
    if (active) moveNeedleTo(active);
  });
  requestAnimationFrame(() => {
    const active = document.querySelector(".tl-pill.is-active");
    if (active) moveNeedleTo(active);
  });

  // 3. Mobile Nav Toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 4. Scroll-Spy for Nav & Left Golden Rail
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-link");
  const railSegs = document.querySelectorAll(".left-rail__seg");

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navItems.forEach((n) => n.classList.toggle("is-active", n.getAttribute("href") === `#${id}`));
            railSegs.forEach((s) => s.classList.toggle("is-active", s.getAttribute("data-rail") === id));
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => obs.observe(sec));
  }

  // 5. Resume Modal
  const resumeModal = document.getElementById("resumeModal");
  const openResumeBtn = document.getElementById("openResumeBtn");
  const printResumeBtn = document.getElementById("printResumeBtn");

  if (openResumeBtn && resumeModal) {
    openResumeBtn.addEventListener("click", () => {
      resumeModal.hidden = false;
      document.body.style.overflow = "hidden";
    });
  }
  if (printResumeBtn) {
    printResumeBtn.addEventListener("click", () => window.print());
  }
  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => {
      if (resumeModal) resumeModal.hidden = true;
      document.body.style.overflow = "";
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && resumeModal && !resumeModal.hidden) {
      resumeModal.hidden = true;
      document.body.style.overflow = "";
    }
  });

  // 6. About Me Screen Animation (full section)
  const aboutScreen1 = document.getElementById("aboutScreen1");
  const aboutScreen2 = document.getElementById("aboutScreen2");
  const aboutScreenLeft = document.getElementById("aboutScreenLeft");
  const aboutScreenRight = document.getElementById("aboutScreenRight");

  if (aboutScreen1 && aboutScreen2) {
    const triggerAbout = () => {
      // Step 1 → slide out left
      aboutScreen1.classList.add("go-left");
      setTimeout(() => {
        // Step 2 → show split layout
        aboutScreen2.classList.add("visible");
        aboutScreen2.setAttribute("aria-hidden", "false");
        // Slide in left and right simultaneously
        setTimeout(() => {
          if (aboutScreenLeft) aboutScreenLeft.classList.add("slide-in");
          if (aboutScreenRight) aboutScreenRight.classList.add("slide-in");
        }, 60);
      }, 700);
    };

    // Trigger when About section enters viewport
    if ("IntersectionObserver" in window) {
      const aboutObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setTimeout(triggerAbout, 600);
            aboutObs.disconnect();
          }
        });
      }, { threshold: 0.3 });
      const aboutSec = document.getElementById("about");
      if (aboutSec) aboutObs.observe(aboutSec);
    }
  }

  // 7. Certifications Rotating Carousel
  const certCards = document.querySelectorAll(".cert-card");
  const certDotBtns = document.querySelectorAll(".cert-dot");
  const CERT_COUNT = certCards.length;
  let certActive = 0;
  let certTimer = null;

  function setCertPositions(active) {
    certCards.forEach((card, i) => {
      card.classList.remove("pos-center", "pos-left", "pos-right");
      if (i === active) {
        card.classList.add("pos-center");
      } else if (i === (active - 1 + CERT_COUNT) % CERT_COUNT) {
        card.classList.add("pos-left");
      } else {
        card.classList.add("pos-right");
      }
    });
    certDotBtns.forEach((d, i) => d.classList.toggle("is-active", i === active));
  }

  function certNext() {
    certActive = (certActive + 1) % CERT_COUNT;
    setCertPositions(certActive);
  }

  if (CERT_COUNT > 0) {
    setCertPositions(0);
    certTimer = setInterval(certNext, 2800);

    // Click on side cards to bring to center
    certCards.forEach((card, i) => {
      card.addEventListener("click", () => {
        certActive = i;
        setCertPositions(certActive);
        clearInterval(certTimer);
        certTimer = setInterval(certNext, 2800);
      });
    });

    // Dot clicks
    certDotBtns.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        certActive = i;
        setCertPositions(certActive);
        clearInterval(certTimer);
        certTimer = setInterval(certNext, 2800);
      });
    });
  }

  // 8. Let's Talk — Send Message toggle
  const ltMessageBtn = document.getElementById("ltMessageBtn");
  const ltMessageForm = document.getElementById("ltMessageForm");
  const ltCloseForm = document.getElementById("ltCloseForm");

  if (ltMessageBtn && ltMessageForm) {
    ltMessageBtn.addEventListener("click", () => {
      ltMessageForm.hidden = false;
      ltMessageForm.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }
  if (ltCloseForm && ltMessageForm) {
    ltCloseForm.addEventListener("click", () => { ltMessageForm.hidden = true; });
  }

  // 8. Copy Buttons
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.getAttribute("data-copy");
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
        showToast(`Copied: ${val}`);
      } catch {
        showToast(val);
      }
    });
  });

  // 7. Contact Form
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const message = document.getElementById("senderMessage").value.trim();
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Hi Vaishnavi,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`);
      window.location.href = `mailto:vaishnavivishwakarma2004@gmail.com?subject=${subject}&body=${body}`;
      showToast("Opening email client...");
      contactForm.reset();
    });
  }

  // 8. Footer Year
  const yearNow = document.getElementById("yearNow");
  if (yearNow) {
    yearNow.textContent = String(new Date().getFullYear());
  }

  // 9. Full-Screen Seamless Side-Scrolling 3-Filter Portrait Reel (1 Photo at a Time)
  const reelTrack = document.getElementById("portraitReelTrack");
  const reelSlides = document.querySelectorAll("#portraitReelTrack .reel-slide");
  const reelDots = document.querySelectorAll("#reelDots .reel-dot");
  const reelLabel = document.getElementById("reelFilterLabel");
  const TOTAL_UNIQUE_SLIDES = 3;

  if (reelTrack && reelSlides.length > 0) {
    let currentSlide = 0;
    let reelTimer = null;

    function getStepPct() {
      return 100;
    }

    function updateIndicators(logicalIdx) {
      reelDots.forEach((d, i) => d.classList.toggle("is-active", i === logicalIdx));
      if (reelLabel && reelSlides[logicalIdx]) {
        const name = reelSlides[logicalIdx].getAttribute("data-filter-name");
        if (name) reelLabel.textContent = name;
      }
    }

    function applyTransform(slideIdx, animate) {
      reelTrack.style.transition = animate ? "transform 0.78s cubic-bezier(0.22, 1, 0.36, 1)" : "none";
      reelTrack.style.transform = `translateX(-${(slideIdx * getStepPct()).toFixed(4)}%)`;
    }

    function goToSlide(index, animate = true) {
      currentSlide = index;
      applyTransform(currentSlide, animate);

      const logicalIdx = ((currentSlide % TOTAL_UNIQUE_SLIDES) + TOTAL_UNIQUE_SLIDES) % TOTAL_UNIQUE_SLIDES;
      reelSlides.forEach((s, i) => s.classList.toggle("is-active", i === currentSlide));
      updateIndicators(logicalIdx);
    }

    reelTrack.addEventListener("transitionend", () => {
      if (currentSlide >= TOTAL_UNIQUE_SLIDES) {
        currentSlide = currentSlide % TOTAL_UNIQUE_SLIDES;
        applyTransform(currentSlide, false);
        reelSlides.forEach((s, i) => s.classList.toggle("is-active", i === currentSlide));
      }
    });

    function startReel() {
      if (prefersReducedMotion) return;
      clearInterval(reelTimer);
      reelTimer = setInterval(() => {
        goToSlide(currentSlide + 1, true);
      }, 2400);
    }

    reelDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = Number(dot.getAttribute("data-slide"));
        if (!Number.isNaN(idx)) {
          goToSlide(idx, true);
          startReel();
        }
      });
    });

    window.addEventListener("resize", () => {
      applyTransform(currentSlide, false);
    });

    let touchStartX = 0;
    reelTrack.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    reelTrack.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 35) {
        const nextIdx = dx < 0 ? currentSlide + 1 : Math.max(0, currentSlide - 1);
        goToSlide(nextIdx, true);
        startReel();
      }
    }, { passive: true });

    goToSlide(0, false);
    startReel();
  }
})();
