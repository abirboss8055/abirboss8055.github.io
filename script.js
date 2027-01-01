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

// ==========================================================================
// Apps Showcase (2-Row Auto-Slide, Swipe & Popup Modal)
// ==========================================================================
const appsTrack1 = document.getElementById("appsTrack1");
const appsTrack2 = document.getElementById("appsTrack2");
const appsRow1 = document.getElementById("appsRow1");
const appsRow2 = document.getElementById("appsRow2");
const appModalBackdrop = document.getElementById("appModalBackdrop");
const appModalClose = document.getElementById("appModalClose");
const appModalIcon = document.getElementById("appModalIcon");
const appModalPlatform = document.getElementById("appModalPlatform");
const appModalTitle = document.getElementById("appModalTitle");
const appModalDesc = document.getElementById("appModalDesc");
const appModalActions = document.getElementById("appModalActions");

const FALLBACK_APPS = [
  {
    title: "CutoutLab",
    platform: "web",
    tag: "Web App",
    icon: "",
    description: "Browser-based image cutout and background removal workspace built for fast, clean exports.",
    url: "https://heyabir.bro.bd/cutoutlab/"
  },
  {
    title: "VectorForge",
    platform: "web",
    tag: "Web App",
    icon: "",
    description: "Lightweight vector graphics and SVG utility built for quick browser-based editing and export.",
    url: "https://heyabir.bro.bd/vectorforge/"
  },
  {
    title: "DropBeam",
    platform: "web",
    tag: "Web App",
    icon: "",
    description: "Fast peer-focused file sharing and transfer web app with a minimal, distraction-free interface.",
    url: "https://heyabir.bro.bd/dropbeam/"
  },
  {
    title: "QRForge",
    platform: "web",
    tag: "Web App",
    icon: "",
    description: "Instant QR code generator with clean styling and one-click export, running completely client-side.",
    url: "https://heyabir.bro.bd/qrforge/"
  }
];

function getAppInitials(title) {
  const words = String(title || "AP").trim().split(/\s+/);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return words[0].slice(0, 2).toUpperCase();
}

function toDirectDownloadUrl(url) {
  if (!url || typeof url !== "string") return "#";
  const trimmed = url.trim();
  const fileMatch = trimmed.match(/drive\.google\.com\/file\/d\/([^/]+)/i);
  if (fileMatch && fileMatch[1]) {
    return `https://drive.google.com/uc?export=download&id=${fileMatch[1]}`;
  }
  const openMatch = trimmed.match(/drive\.google\.com\/(?:open|uc)\?(?:[^#]*&)?id=([^&]+)/i);
  if (openMatch && openMatch[1]) {
    return `https://drive.google.com/uc?export=download&id=${openMatch[1]}`;
  }
  return trimmed;
}

function createAppIcon(app) {
  const wrap = document.createElement("div");
  const initials = getAppInitials(app.title);

  if (app.icon && app.icon.trim()) {
    const img = document.createElement("img");
    img.src = app.icon.trim();
    img.alt = `${app.title} icon`;
    img.loading = "lazy";
    img.addEventListener("error", () => {
      wrap.innerHTML = `<span class="app-icon-fallback">${initials}</span>`;
    });
    wrap.appendChild(img);
  } else {
    wrap.innerHTML = `<span class="app-icon-fallback">${initials}</span>`;
  }
  return wrap;
}

function getPlatformBadge(platform) {
  const p = String(platform || "web").toLowerCase();
  if (p === "android") return "Android • APK";
  if (p === "windows") return "Windows • EXE";
  return "Web App";
}

function showToastMessage(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
    toast.textContent = "Email copied to clipboard";
  }, 2400);
}

function openAppModal(app) {
  if (!appModalBackdrop) return;

  appModalIcon.innerHTML = "";
  const iconContent = createAppIcon(app);
  while (iconContent.firstChild) {
    appModalIcon.appendChild(iconContent.firstChild);
  }

  const platform = String(app.platform || "web").toLowerCase();
  appModalPlatform.textContent = app.tag || getPlatformBadge(platform);
  appModalTitle.textContent = app.title;
  appModalDesc.textContent = app.description || "";
  appModalActions.innerHTML = "";

  if (platform === "android" || platform === "windows") {
    const downloadUrl = toDirectDownloadUrl(app.url);
    const label = platform === "android" ? "Download Now for Android" : "Download Now for Windows";
    const btn = document.createElement("a");
    btn.href = downloadUrl;
    btn.target = "_blank";
    btn.rel = "noopener noreferrer";
    btn.setAttribute("download", "");
    btn.className = "btn btn-primary";
    btn.setAttribute("data-cursor", "hover");
    btn.innerHTML = `<span>${label}</span><span class="btn-arrow">&#8595;</span>`;
    btn.addEventListener("click", () => {
      showToastMessage(`Starting ${platform === "android" ? "Android" : "Windows"} download...`);
    });
    appModalActions.appendChild(btn);
  } else {
    const btn = document.createElement("a");
    btn.href = app.url || "#";
    btn.target = "_blank";
    btn.rel = "noopener noreferrer";
    btn.className = "btn btn-primary";
    btn.setAttribute("data-cursor", "hover");
    btn.innerHTML = `<span>See Now</span><span class="btn-arrow">&#8599;</span>`;
    appModalActions.appendChild(btn);
  }

  const closeGhost = document.createElement("button");
  closeGhost.type = "button";
  closeGhost.className = "btn btn-ghost";
  closeGhost.setAttribute("data-cursor", "hover");
  closeGhost.textContent = "Close";
  closeGhost.addEventListener("click", closeAppModal);
  appModalActions.appendChild(closeGhost);

  appModalBackdrop.classList.add("open");
  appModalBackdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  bindCursorHover();
}

function closeAppModal() {
  if (!appModalBackdrop) return;
  appModalBackdrop.classList.remove("open");
  appModalBackdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

if (appModalClose) {
  appModalClose.addEventListener("click", closeAppModal);
}

if (appModalBackdrop) {
  appModalBackdrop.addEventListener("click", (e) => {
    if (e.target === appModalBackdrop) closeAppModal();
  });
}

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && appModalBackdrop && appModalBackdrop.classList.contains("open")) {
    closeAppModal();
  }
});

function buildAppCard(app, dragState) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "app-card";
  card.setAttribute("data-cursor", "hover");

  const iconBox = createAppIcon(app);
  iconBox.className = "app-card-icon";

  const info = document.createElement("div");
  info.className = "app-card-info";

  const title = document.createElement("span");
  title.className = "app-card-title";
  title.textContent = app.title;

  const tag = document.createElement("span");
  tag.className = "app-card-tag";
  tag.textContent = app.tag || getPlatformBadge(app.platform);

  info.appendChild(title);
  info.appendChild(tag);
  card.appendChild(iconBox);
  card.appendChild(info);

  card.addEventListener("click", () => {
    if (dragState.moved) return;
    openAppModal(app);
  });

  return card;
}

function setupAutoSwipeRow(viewport, track, items, direction = 1, speed = 0.65) {
  if (!viewport || !track || !items.length) return;
  track.innerHTML = "";

  const dragState = { isDown: false, startX: 0, scrollStart: 0, moved: false };

  // Repeat items 4 times so the infinite marquee loop is seamless on any screen width
  const setsCount = 4;
  for (let s = 0; s < setsCount; s++) {
    items.forEach((app) => {
      track.appendChild(buildAppCard(app, dragState));
    });
  }

  let paused = false;
  let scrollPos = 0;

  requestAnimationFrame(() => {
    const singleSetWidth = track.scrollWidth / setsCount;
    scrollPos = singleSetWidth;
    viewport.scrollLeft = scrollPos;

    function wrapScrollPos() {
      if (singleSetWidth <= 0) return;
      if (scrollPos >= singleSetWidth * 2) {
        scrollPos -= singleSetWidth;
        viewport.scrollLeft = scrollPos;
      } else if (scrollPos < singleSetWidth) {
        scrollPos += singleSetWidth;
        viewport.scrollLeft = scrollPos;
      }
    }

    function step() {
      if (!paused && !dragState.isDown && singleSetWidth > 0) {
        scrollPos += speed * direction;
        wrapScrollPos();
        viewport.scrollLeft = scrollPos;
      } else {
        scrollPos = viewport.scrollLeft;
        wrapScrollPos();
      }
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });

  viewport.addEventListener("mouseenter", () => { paused = true; });
  viewport.addEventListener("mouseleave", () => {
    scrollPos = viewport.scrollLeft;
    paused = false;
  });
  viewport.addEventListener("touchstart", () => { paused = true; }, { passive: true });
  viewport.addEventListener("touchend", () => {
    setTimeout(() => {
      scrollPos = viewport.scrollLeft;
      paused = false;
    }, 1000);
  }, { passive: true });

  viewport.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch") return;
    dragState.isDown = true;
    dragState.moved = false;
    dragState.startX = e.clientX;
    dragState.scrollStart = viewport.scrollLeft;
    viewport.classList.add("is-dragging");
  });

  window.addEventListener("pointermove", (e) => {
    if (!dragState.isDown) return;
    const dx = e.clientX - dragState.startX;
    if (Math.abs(dx) > 6) dragState.moved = true;
    viewport.scrollLeft = dragState.scrollStart - dx;
    scrollPos = viewport.scrollLeft;
  });

  window.addEventListener("pointerup", () => {
    if (!dragState.isDown) return;
    dragState.isDown = false;
    scrollPos = viewport.scrollLeft;
    viewport.classList.remove("is-dragging");
    setTimeout(() => { dragState.moved = false; }, 50);
  });
}

function renderAppsShowcase(apps) {
  if (!Array.isArray(apps) || apps.length === 0) return;
  const row1Items = [];
  const row2Items = [];
  apps.forEach((app, i) => {
    if (i % 2 === 0) row1Items.push(app);
    else row2Items.push(app);
  });

  if (row2Items.length === 0) row2Items.push(...row1Items);

  // Row 1: Left to Right (direction = -1 visually moves cards ->)
  // Row 2: Right to Left (direction = 1 visually moves cards <-)
  setupAutoSwipeRow(appsRow1, appsTrack1, row1Items, -1, 0.65);
  setupAutoSwipeRow(appsRow2, appsTrack2, row2Items, 1, 0.65);
  bindCursorHover();
}

async function loadApps() {
  try {
    const res = await fetch(`./apps.json?v=${Date.now()}`);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        renderAppsShowcase(data);
        return;
      }
    }
  } catch {
    // Fallback when opened offline or via file://
  }
  renderAppsShowcase(FALLBACK_APPS);
}

loadApps();
