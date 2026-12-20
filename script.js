/* ============ CUSTOM CURSOR ============ */
const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");

const finePointer = window.matchMedia(
  "(hover: hover) and (pointer: fine)"
).matches;

if (dot && ring && finePointer) {

  document.body.classList.add("custom-cursor");

  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;

  let rx = mx;
  let ry = my;

  document.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;

    dot.style.transform =
      `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
  }, { passive: true });

  function animateCursor() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;

    ring.style.transform =
      `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;

    requestAnimationFrame(animateCursor);
  }

  animateCursor();

  const HOVER_SELECTOR =
    "a, button, .project, .service, .photo-card, input, textarea, .social-btn";

  document.addEventListener("mouseover", (e) => {
    if (e.target.closest(HOVER_SELECTOR)) {
      ring.classList.add("hover");
    }
  });

  document.addEventListener("mouseout", (e) => {
    if (e.target.closest(HOVER_SELECTOR)) {
      ring.classList.remove("hover");
    }
  });
}


/* ============ NAV SHRINK + MOBILE MENU ============ */
const nav = document.getElementById("nav");
const burger = document.getElementById("burger");
const links = document.getElementById("links");

if (nav) {
  window.addEventListener("scroll", () => {
    nav.classList.toggle("shrink", window.scrollY > 40);
  }, { passive: true });
}

if (burger && links) {

  burger.setAttribute("aria-expanded", "false");

  burger.addEventListener("click", () => {
    const isOpen = burger.classList.toggle("open");

    links.classList.toggle("open", isOpen);

    burger.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      burger.classList.remove("open");
      links.classList.remove("open");

      burger.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (e) => {
    if (!links.classList.contains("open")) return;
    if (burger.contains(e.target) || links.contains(e.target)) return;

    burger.classList.remove("open");
    links.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!links.classList.contains("open")) return;

    burger.classList.remove("open");
    links.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  });
}


/* ============ SCROLL REVEAL ============ */
const revealEls = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const revealObs = new IntersectionObserver((entries) => {

    entries.forEach((entry, i) => {
      if (!entry.isIntersecting) return;

      setTimeout(() => {
        entry.target.classList.add("in");
      }, i * 80);

      revealObs.unobserve(entry.target);
    });

  }, {
    threshold: 0.15,
    rootMargin: "0px 0px -60px 0px"
  });

  revealEls.forEach((el) => revealObs.observe(el));

} else {
  revealEls.forEach((el) => el.classList.add("in"));
}


/* ============ STAT COUNTER ============ */
const counters = document.querySelectorAll("[data-count]");

if ("IntersectionObserver" in window) {

  const counterObs = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const el = entry.target;
      const target = Number(el.dataset.count);

      if (!Number.isFinite(target) || target < 0) {
        counterObs.unobserve(el);
        return;
      }

      let current = 0;
      const step = Math.max(1, Math.ceil(target / 45));

      const timer = setInterval(() => {
        current = Math.min(current + step, target);

        el.textContent = current;

        if (current >= target) {
          clearInterval(timer);
        }

      }, 24);

      counterObs.unobserve(el);
    });

  }, { threshold: 0.6 });

  counters.forEach((el) => counterObs.observe(el));

} else {
  counters.forEach((el) => {
    el.textContent = el.dataset.count;
  });
}


/* ============ ACTIVE NAV LINK ON SCROLL ============ */
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

if ("IntersectionObserver" in window) {

  const activeObs = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navLinks.forEach((link) => {
        const active =
          link.getAttribute("href") === `#${entry.target.id}`;

        link.classList.toggle("active", active);
      });
    });

  }, {
    rootMargin: "-45% 0px -45% 0px"
  });

  sections.forEach((sec) => activeObs.observe(sec));
}


/* ============ CONTACT FORM ============ */
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameField = contactForm.elements.namedItem("name");
    const emailField = contactForm.elements.namedItem("email");
    const messageField = contactForm.elements.namedItem("message");

    if (!nameField || !emailField || !messageField) {
      if (formStatus) {
        formStatus.textContent = "Form fields are missing.";
      }
      return;
    }

    const name = nameField.value.trim();
    const email = emailField.value.trim();
    const message = messageField.value.trim();

    if (!name || !email || !message) {
      if (formStatus) {
        formStatus.textContent = "Please fill in all fields.";
      }
      return;
    }

    if (!emailField.validity.valid) {
      if (formStatus) {
        formStatus.textContent = "Please enter a valid email.";
      }
      return;
    }

    const subject = encodeURIComponent(
      `Project Inquiry — ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    if (formStatus) {
      formStatus.textContent = "Opening your email app...";
    }

    window.location.href =
      `mailto:zenix0dev@gmail.com?subject=${subject}&body=${body}`;

    setTimeout(() => {
      if (formStatus) {
        formStatus.textContent =
          "If nothing opened, email me directly at zenix0dev@gmail.com";
      }
    }, 2500);

  });
}


/* ============ SMOOTH ANCHOR OFFSET ============ */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {

  anchor.addEventListener("click", function (e) {

    const targetId = this.getAttribute("href");

    if (!targetId || targetId === "#" || targetId.length < 2) {
      return;
    }

    const target = document.querySelector(targetId);

    if (!target) return;

    e.preventDefault();

    const navInner = document.querySelector(".nav-inner");

    const navHeight = navInner
      ? navInner.offsetHeight + 30
      : 100;

    const top =
      target.getBoundingClientRect().top +
      window.scrollY -
      navHeight;

    window.scrollTo({
      top,
      behavior: "smooth"
    });

  });

});
