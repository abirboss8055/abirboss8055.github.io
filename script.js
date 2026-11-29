// All public repositories from https://github.com/abirboss8055
const REPOSITORIES = [
  {
    name: "orderguard",
    title: "OrderGuard",
    language: "PHP",
    category: "app",
    description:
      "Lightweight WooCommerce anti-fake-order plugin supporting Classic Checkout, Block Checkout, and CartFlows with IP/device locking and WhatsApp support.",
    repoUrl: "https://github.com/abirboss8055/orderguard",
    liveUrl: "https://abirboss8055.github.io/orderguard/"
  },
  {
    name: "hostscout",
    title: "HostScout",
    language: "HTML / Node.js",
    category: "automation",
    description:
      "Serverless daily tracker for domain promos, web hosting coupons, and free hosting providers, automated with Node.js and GitHub Actions.",
    repoUrl: "https://github.com/abirboss8055/hostscout",
    liveUrl: "https://abirboss8055.github.io/hostscout/"
  },
  {
    name: "chronocast",
    title: "ChronoCast",
    language: "HTML / Actions",
    category: "automation",
    description:
      "Headless, serverless multi-platform social scheduler with an AI-ready JSON schema, automated via GitHub Actions.",
    repoUrl: "https://github.com/abirboss8055/chronocast",
    liveUrl: "https://abirboss8055.github.io/chronocast/"
  },
  {
    name: "tech-opportunity-radar",
    title: "Tech Opportunity Radar",
    language: "HTML / Node.js",
    category: "automation",
    description:
      "Serverless daily aggregator for remote tech roles, internships, and open-source hackathons, automated with Node.js and GitHub Actions.",
    repoUrl: "https://github.com/abirboss8055/tech-opportunity-radar",
    liveUrl: "https://abirboss8055.github.io/tech-opportunity-radar/"
  },
  {
    name: "Task-Management-System",
    title: "Task Management System",
    language: "TypeScript",
    category: "app",
    description:
      "Task Management System for growing brands, structured for team workflows and scalable frontend architecture.",
    repoUrl: "https://github.com/abirboss8055/Task-Management-System",
    liveUrl: null
  },
  {
    name: "AI-Prompt-Version-Control-System",
    title: "AI Prompt Version Control",
    language: "JavaScript",
    category: "app",
    description:
      "JavaScript web application for tracking, organizing, and versioning AI prompts cleanly.",
    repoUrl: "https://github.com/abirboss8055/AI-Prompt-Version-Control-System",
    liveUrl: null
  },
  {
    name: "Serverless-Uptime-Monitor",
    title: "Serverless Uptime Monitor",
    language: "HTML",
    category: "automation",
    description:
      "Automated serverless uptime monitoring dashboard for tracking website availability and status.",
    repoUrl: "https://github.com/abirboss8055/Serverless-Uptime-Monitor",
    liveUrl: null
  },
  {
    name: "serverless-data-pipeline",
    title: "Serverless Data Pipeline",
    language: "HTML",
    category: "automation",
    description:
      "Automated serverless data pipeline and web dashboard for scheduled data collection and presentation.",
    repoUrl: "https://github.com/abirboss8055/serverless-data-pipeline",
    liveUrl: null
  },
  {
    name: "AR-Hridoy",
    title: "AR Hridoy",
    language: "HTML",
    category: "frontend",
    description:
      "Custom responsive web frontend and personal showcase built with clean HTML and CSS.",
    repoUrl: "https://github.com/abirboss8055/AR-Hridoy",
    liveUrl: null
  }
];

const orbitalDial = document.getElementById("orbitalDial");
const orbitalStage = document.querySelector(".orbital-stage");
const orbitalCount = document.getElementById("orbitalCount");
const orbitalCenterTitle = document.getElementById("orbitalCenterTitle");
const orbitalCenterLang = document.getElementById("orbitalCenterLang");
const panelIndex = document.getElementById("panelIndex");
const panelLang = document.getElementById("panelLang");
const panelTitle = document.getElementById("panelTitle");
const panelDesc = document.getElementById("panelDesc");
const panelLinks = document.getElementById("panelLinks");
const orbitPrev = document.getElementById("orbitPrev");
const orbitNext = document.getElementById("orbitNext");
const orbitAutoBtn = document.getElementById("orbitAutoBtn");

const filterButtons = document.querySelectorAll(".filter-btn");
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
const copyEmailBtn = document.getElementById("copyEmailBtn");
const toast = document.getElementById("toast");
const scrollProgress = document.getElementById("scrollProgress");
const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

let allRepos = [...REPOSITORIES];
let activeRepos = [...allRepos];
let activeIndex = 0;
let autoRotate = true;
let orbitTimer = null;

function updateRepoCounts() {
  const allBtn = document.querySelector(".filter-btn[data-filter='all']");
  if (allBtn) {
    allBtn.textContent = `All (${allRepos.length})`;
  }
  const statNum = document.querySelector(".stat-num[data-count]");
  if (statNum) {
    statNum.textContent = String(allRepos.length);
  }
}

function getOrbitRadius() {
  if (!orbitalStage) return 180;
  return Math.max(115, orbitalStage.clientWidth * 0.43);
}

function buildOrbit(filter = "all") {
  if (!orbitalDial) return;
  activeRepos =
    filter === "all"
      ? [...allRepos]
      : allRepos.filter((repo) => repo.category === filter);

  activeIndex = 0;
  orbitalDial.innerHTML = "";

  const total = activeRepos.length;
  const radius = getOrbitRadius();

  activeRepos.forEach((repo, idx) => {
    const angle = (360 / total) * idx - 90;
    const rad = (angle * Math.PI) / 180;
    const x = Math.cos(rad) * radius;
    const y = Math.sin(rad) * radius;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "orbital-node";
    btn.setAttribute("role", "listitem");
    btn.setAttribute("aria-label", `${repo.title} (${repo.language})`);
    btn.setAttribute("data-cursor", "hover");
    btn.style.transform = `translate(${x}px, ${y}px)`;

    const label = document.createElement("span");
    label.className = "orbital-node-label";
    label.textContent = String(idx + 1).padStart(2, "0");
    btn.appendChild(label);

    btn.addEventListener("click", () => {
      setActiveProject(idx);
    });

    orbitalDial.appendChild(btn);
  });

  setActiveProject(0);
  bindCursorHover();
}

function setActiveProject(idx) {
  if (!activeRepos.length) return;
  const total = activeRepos.length;
  activeIndex = ((idx % total) + total) % total;
  const repo = activeRepos[activeIndex];

  const dialRotation = -(360 / total) * activeIndex;
  if (orbitalDial) {
    orbitalDial.style.transform = `rotate(${dialRotation}deg)`;
  }

  const nodes = orbitalDial ? orbitalDial.querySelectorAll(".orbital-node") : [];
  nodes.forEach((node, i) => {
    node.classList.toggle("active", i === activeIndex);
    const label = node.querySelector(".orbital-node-label");
    if (label) {
      label.style.transform = `rotate(${-dialRotation}deg)`;
    }
  });

  const numStr = String(activeIndex + 1).padStart(2, "0");
  const totalStr = String(total).padStart(2, "0");

  if (orbitalCount) orbitalCount.textContent = `${numStr} / ${totalStr}`;
  if (orbitalCenterTitle) orbitalCenterTitle.textContent = repo.title;
  if (orbitalCenterLang) orbitalCenterLang.textContent = repo.language;

  if (panelIndex) panelIndex.textContent = `PROJECT ${numStr}`;
  if (panelLang) panelLang.textContent = repo.language;
  if (panelTitle) panelTitle.textContent = repo.title;
  if (panelDesc) panelDesc.textContent = repo.description;

  if (panelLinks) {
    const liveBtn = repo.liveUrl
      ? `<a href="${repo.liveUrl}" target="_blank" rel="noopener noreferrer" class="proj-link" data-cursor="hover">Live Demo &#8599;</a>`
      : "";
    panelLinks.innerHTML = `
      ${liveBtn}
      <a href="${repo.repoUrl}" target="_blank" rel="noopener noreferrer" class="proj-link" data-cursor="hover">View Code &#8599;</a>
    `;
    bindCursorHover();
  }
}

function startAutoOrbit() {
  stopAutoOrbit();
  if (!autoRotate) return;
  orbitTimer = setInterval(() => {
    setActiveProject(activeIndex + 1);
  }, 4200);
}

function stopAutoOrbit() {
  if (orbitTimer) {
    clearInterval(orbitTimer);
    orbitTimer = null;
  }
}

if (orbitPrev) {
  orbitPrev.addEventListener("click", () => {
    setActiveProject(activeIndex - 1);
    startAutoOrbit();
  });
}

if (orbitNext) {
  orbitNext.addEventListener("click", () => {
    setActiveProject(activeIndex + 1);
    startAutoOrbit();
  });
}

if (orbitAutoBtn) {
  orbitAutoBtn.addEventListener("click", () => {
    autoRotate = !autoRotate;
    orbitAutoBtn.textContent = autoRotate ? "Pause Orbit" : "Resume Orbit";
    if (autoRotate) {
      startAutoOrbit();
    } else {
      stopAutoOrbit();
    }
  });
}

if (orbitalStage) {
  orbitalStage.addEventListener("mouseenter", stopAutoOrbit);
  orbitalStage.addEventListener("mouseleave", startAutoOrbit);
}

window.addEventListener("resize", () => {
  const radius = getOrbitRadius();
  const total = activeRepos.length;
  if (!orbitalDial || !total) return;
  orbitalDial.querySelectorAll(".orbital-node").forEach((btn, idx) => {
    const angle = (360 / total) * idx - 90;
    const rad = (angle * Math.PI) / 180;
    const x = Math.cos(rad) * radius;
    const y = Math.sin(rad) * radius;
    btn.style.transform = `translate(${x}px, ${y}px)`;
  });
});

// Filter handling
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    buildOrbit(btn.dataset.filter);
    startAutoOrbit();
  });
});

// Monochrome theme toggle (Noir / Paper)
const savedTheme = localStorage.getItem("abir-theme");
if (savedTheme === "light" || savedTheme === "dark") {
  document.documentElement.setAttribute("data-theme", savedTheme);
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("abir-theme", next);
  });
}

// Mobile navigation drawer
if (menuToggle && mobileNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileNav.setAttribute("aria-hidden", String(!isOpen));
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      mobileNav.setAttribute("aria-hidden", "true");
    });
  });
}

// Copy email with toast feedback
if (copyEmailBtn && toast) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 2400);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

// Scroll progress bar
window.addEventListener(
  "scroll",
  () => {
    if (!scrollProgress) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${pct}%`;
  },
  { passive: true }
);

// IntersectionObserver for smooth scroll reveals
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal-up, .reveal-fade").forEach((el) => {
  observer.observe(el);
});

// Custom cursor (desktop)
const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");
let mouseX = 0;
let mouseY = 0;
let ringX = 0;
let ringY = 0;

if (dot && ring && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    document.body.classList.add("cursor-active");
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    requestAnimationFrame(animateRing);
  }
  animateRing();
}

function bindCursorHover() {
  document.querySelectorAll("[data-cursor='hover']").forEach((el) => {
    el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
    el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
  });
}

async function loadSyncedRepos() {
  try {
    const res = await fetch(`./repos.json?v=${Date.now()}`);
    if (!res.ok) return;
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      allRepos = data;
      updateRepoCounts();
      const activeFilterBtn = document.querySelector(".filter-btn.active");
      const currentFilter = activeFilterBtn ? activeFilterBtn.dataset.filter : "all";
      buildOrbit(currentFilter);
      startAutoOrbit();
    }
  } catch {
    // Keep built-in fallback list when opened offline or via file://
  }
}

updateRepoCounts();
buildOrbit("all");
startAutoOrbit();
bindCursorHover();
loadSyncedRepos();
