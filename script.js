/* =====================================================================
   SAFAL SHARMA (@safal_s18) — Editable Portfolio Data & Interactivity
   Edit the arrays below anytime to add new projects, honors, or links!
   ===================================================================== */

const PROFILE = {
  fullName: "Safal Sharma",
  handle: "@safal_s18",
  role: "AI Learner",
  currentCity: "Kathmandu, Nepal",
  permanentCity: "Nepalgunj, Nepal",
  domain: "sharmasafal96-del.github.io/safalisagod",
  email: "sharma.safal96@gmail.com",
};

const PILLARS = [
  {
    index: "01",
    title: "Computer Vision & Perception",
    desc: "Exploring how machines see, interpret, and respond to real-world visual data.",
  },
  {
    index: "02",
    title: "Open-Source AI Systems",
    desc: "Learning directly from active open-source models, local LLMs, agents, and frameworks.",
  },
  {
    index: "03",
    title: "Generative AI & Agents",
    desc: "Building foundational fluency through hands-on labs, badges, and guided AI workflows.",
  },
  {
    index: "04",
    title: "Learning by Creating",
    desc: "Staying in the learning phase while consistently shipping, testing, and competing.",
  },
];

const PROJECTS = [
  {
    id: "github-open-source-ai",
    category: "Open-Source AI",
    year: "2026",
    title: "GitHub Open-Source AI",
    subtitle: "Global Hub for AI Codebases & Agents",
    metric: "Python · TypeScript · C++ · Rust · Star-Ranked Discovery",
    summary:
      "The largest hub for free, open-source AI codebases, autonomous agents, local LLMs, and modern ML frameworks — filtered by programming language and star count to surface active, well-supported repositories.",
    notes: [
      "Filter by language (Python, TypeScript, C++, Rust, and more) to study production-ready AI patterns.",
      "Sort by star count and recent activity to find maintained local LLM, agent, and computer vision codebases.",
      "Serves as a core research and building launchpad for my hands-on learning workflow.",
    ],
    links: [
      {
        label: "Explore Topic Hub",
        url: "https://github.com/topics/open-source-ai",
        primary: true,
      },
    ],
  },
  {
    id: "awesome-open-source-ai",
    category: "Curated Directory",
    year: "2026",
    title: "Awesome Open Source AI",
    subtitle: "Models, Guides & Self-Hosted AI Tools",
    metric: "PyTorch · TensorFlow · Whisper · Local LLM Tools",
    summary:
      "A curated directory of open-source AI models, guides, and core frameworks designed to make self-hosting AI agents, image generators, and speech-to-text tools practical and accessible.",
    notes: [
      "Centralizes essential deep learning frameworks including PyTorch, TensorFlow, and Whisper.",
      "Ideal starting point for self-hosting AI agents, image generators, and speech-to-text pipelines.",
      "Pairs practical setup guides with battle-tested open-weight model recommendations.",
    ],
    links: [
      {
        label: "Open Directory",
        url: "https://awesomeosai.com",
        primary: true,
      },
    ],
  },
];

const HONORS = [
  {
    id: "codex-winner",
    category: "Awards",
    year: "Winner",
    badge: "1st Place",
    title: "Intra-School CodeX Winner",
    issuer: "School Coding Competition",
    summary:
      "Earned first place in the Intra-School CodeX competition — solving algorithmic and creative coding challenges under time pressure.",
  },
  {
    id: "ai-seminars",
    category: "Events",
    year: "Active",
    badge: "Participant",
    title: "AI Seminars & Learning Sessions",
    issuer: "Community & Tech Forums",
    summary:
      "Actively participated in multiple AI seminars focused on emerging generative models, computer vision concepts, and practical developer workflows.",
  },
  {
    id: "microsoft-applied-skills",
    category: "Certifications",
    year: "Credential Track",
    badge: "Live Lab Verified",
    title: "Microsoft Applied Skills",
    issuer: "Microsoft Learn",
    summary:
      "Free, lab-based assessments where you complete real AI tasks inside a live Microsoft environment to earn a verified credential.",
    link: "https://learn.microsoft.com/en-us/credentials/browse/?credential_types=applied%20skills",
    linkLabel: "View Credential Portal",
  },
  {
    id: "databricks-genai",
    category: "Certifications",
    year: "Badge Track",
    badge: "Fundamentals",
    title: "Databricks GenAI & AI Agent Fundamentals",
    issuer: "Databricks Academy",
    summary:
      "Free, non-proctored online badge assessments on Databricks' certification portal covering Generative AI concepts and modern AI agent architectures.",
    link: "https://www.databricks.com/learn/certification",
    linkLabel: "View Certification Portal",
  },
];

const SOCIALS = [
  {
    label: "GitHub",
    handle: "@sharmasafal96-del",
    href: "https://github.com/sharmasafal96-del",
    icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-1.94c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.02 1.75 2.69 1.25 3.35.95.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.13v3.16c0 .3.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`,
  },
  {
    label: "Instagram",
    handle: "@safal_s18",
    href: "https://www.instagram.com/safal_s18/",
    icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`,
  },
];

/* ==================== RENDER SECTIONS ==================== */
function renderPillars() {
  const container = document.getElementById("pillars-grid");
  container.innerHTML = PILLARS.map(
    (p, idx) => `
      <article class="pillar-card reveal" style="--delay: ${idx * 70}ms">
        <span class="pillar-index">${p.index}</span>
        <h3 class="pillar-title">${p.title}</h3>
        <p class="pillar-desc">${p.desc}</p>
      </article>
    `
  ).join("");
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  const indexList = document.getElementById("index-list");
  const indexCount = document.getElementById("index-count");

  grid.innerHTML = PROJECTS.map(
    (proj, idx) => `
      <button type="button" class="project-card reveal" style="--delay: ${idx * 90}ms" data-project-id="${proj.id}">
        <div class="project-top">
          <span class="badge-gold">${proj.category}</span>
          <span class="mono-muted">${proj.year}</span>
        </div>
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-subtitle">${proj.subtitle}</p>
        <p class="project-summary">${proj.summary}</p>
        <div class="project-metric">${proj.metric}</div>
        <div class="project-foot">
          <span>Inspect dossier</span>
          <span class="project-arrow" aria-hidden="true">↗</span>
        </div>
      </button>
    `
  ).join("");

  indexCount.textContent = `${String(PROJECTS.length).padStart(2, "0")} ENTRIES`;
  indexList.innerHTML = PROJECTS.map(
    (proj, idx) => `
      <button type="button" class="index-row" data-project-id="${proj.id}">
        <span class="mono-num">${String(idx + 1).padStart(2, "0")}</span>
        <span class="index-row-title">${proj.title}</span>
        <span class="index-row-cat">${proj.category}</span>
        <span class="index-row-year">${proj.year}</span>
        <span class="index-row-arrow" aria-hidden="true">↗</span>
      </button>
    `
  ).join("");

  document.querySelectorAll("[data-project-id]").forEach((btn) => {
    btn.addEventListener("click", () => openDossier(btn.dataset.projectId, btn));
  });
}

function renderHonors(filter = "All") {
  const grid = document.getElementById("honors-grid");
  const list = filter === "All" ? HONORS : HONORS.filter((h) => h.category === filter);

  grid.innerHTML = list
    .map(
      (h, idx) => `
        <article class="honor-card reveal visible" style="--delay: ${idx * 60}ms">
          <div class="honor-top">
            <span class="honor-badge">${h.badge}</span>
            <span class="mono-muted">${h.year}</span>
          </div>
          <h3 class="honor-title">${h.title}</h3>
          <p class="honor-issuer">${h.issuer}</p>
          <p class="honor-summary">${h.summary}</p>
          ${
            h.link
              ? `<a class="honor-link" href="${h.link}" target="_blank" rel="noopener noreferrer">
                  ${h.linkLabel || "Learn more"} <span aria-hidden="true">↗</span>
                </a>`
              : ""
          }
        </article>
      `
    )
    .join("");
}

function renderSocials() {
  const row = document.getElementById("socials-row");
  row.innerHTML = SOCIALS.map(
    (s) => `
      <a class="social-pill" href="${s.href}" target="_blank" rel="noopener noreferrer" aria-label="${s.label} (${s.handle})">
        ${s.icon}
        <span class="social-pill-label">${s.label}</span>
        <span class="social-pill-handle">${s.handle}</span>
      </a>
    `
  ).join("");
}

/* ==================== DOSSIER MODAL ==================== */
let lastTriggerEl = null;

function openDossier(id, triggerEl) {
  const proj = PROJECTS.find((p) => p.id === id);
  if (!proj) return;

  lastTriggerEl = triggerEl || document.activeElement;

  document.getElementById("dossier-category").textContent = proj.category;
  document.getElementById("dossier-year").textContent = proj.year;
  document.getElementById("dossier-title").textContent = proj.title;
  document.getElementById("dossier-subtitle").textContent = proj.subtitle;
  document.getElementById("dossier-metric").textContent = proj.metric;
  document.getElementById("dossier-summary").textContent = proj.summary;

  document.getElementById("dossier-notes").innerHTML = proj.notes
    .map((n) => `<li>${n}</li>`)
    .join("");

  document.getElementById("dossier-actions").innerHTML = (proj.links || [])
    .map(
      (l) => `
        <a
          href="${l.url}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn ${l.primary ? "btn-primary" : "btn-ghost"}"
        >
          ${l.label} <span aria-hidden="true">↗</span>
        </a>
      `
    )
    .join("");

  const modal = document.getElementById("dossier-modal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("modal-close").focus();
}

function closeDossier() {
  const modal = document.getElementById("dossier-modal");
  if (!modal.classList.contains("open")) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
    lastTriggerEl.focus();
  }
}

/* ==================== TOAST & COPY EMAIL ==================== */
let toastTimer = null;

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function initCopyEmail() {
  const btn = document.getElementById("copy-email-btn");
  const copyIcon = document.getElementById("copy-icon");
  const checkIcon = document.getElementById("check-icon");
  const label = document.getElementById("copy-label");
  let resetTimer = null;

  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = PROFILE.email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }

    btn.classList.add("copied");
    copyIcon.classList.add("hidden");
    checkIcon.classList.remove("hidden");
    label.textContent = "Copied";
    showToast(`Copied ${PROFILE.email}`);

    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      btn.classList.remove("copied");
      copyIcon.classList.remove("hidden");
      checkIcon.classList.add("hidden");
      label.textContent = "Copy email";
    }, 2200);
  });
}

/* ==================== FILTERS & MOBILE MENU ==================== */
function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderHonors(btn.dataset.filter);
    });
  });
}

function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-nav");
  const closeMenu = () => {
    toggle.classList.remove("open");
    drawer.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  toggle.addEventListener("click", () => {
    const isOpen = drawer.classList.toggle("open");
    toggle.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    drawer.setAttribute("aria-hidden", String(!isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

/* ==================== SCROLL CHOREOGRAPHY & REVEAL ==================== */
function initScrollTracking() {
  const bar = document.getElementById("scroll-progress-bar");
  const header = document.getElementById("site-header");
  const hudLabel = document.getElementById("act-hud-label");
  const hudPct = document.getElementById("act-hud-pct");
  const sections = [...document.querySelectorAll("section[data-act]")];
  const navLinks = [...document.querySelectorAll("[data-section]")];

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(1, Math.max(0, scrollTop / docHeight));

    bar.style.width = `${(pct * 100).toFixed(2)}%`;
    hudPct.textContent = `${String(Math.round(pct * 100)).padStart(2, "0")}%`;
    header.classList.toggle("scrolled", scrollTop > 28);

    const probe = scrollTop + window.innerHeight * 0.36;
    let active = sections[0];
    for (const sec of sections) {
      if (sec.offsetTop <= probe) active = sec;
    }

    if (active) {
      hudLabel.textContent = active.dataset.act;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.dataset.section === active.id);
      });
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initReveals() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function initPortraitParallax() {
  const frame = document.getElementById("portrait-frame");
  if (!frame || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  frame.addEventListener("pointermove", (e) => {
    const r = frame.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    frame.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 5}deg)`;
  });

  frame.addEventListener("pointerleave", () => {
    frame.style.transform = "";
  });
}

/* ==================== KATHMANDU LIVE CLOCK ==================== */
function initClock() {
  const clockEl = document.getElementById("ktm-clock");
  const yearEl = document.getElementById("year");
  const update = () => {
    const now = new Date();
    const timeStr = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kathmandu",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(now);
    clockEl.textContent = `KTM · ${timeStr} NPT`;
    yearEl.textContent = String(now.getFullYear());
  };
  update();
  setInterval(update, 1000);
}

/* ==================== SCROLL-SYNCED GOLDEN VISION CANVAS ==================== */
function initCanvasBackdrop() {
  const canvas = document.getElementById("cinema-canvas");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");

  let w = 0;
  let h = 0;
  let dpr = 1;
  let scrollProgress = 0;
  const pointer = { x: 0.5, y: 0.35 };

  const NODE_COUNT = 54;
  const nodes = Array.from({ length: NODE_COUNT }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.00018,
    vy: (Math.random() - 0.5) * 0.00018,
    r: 1 + Math.random() * 1.9,
    alpha: 0.25 + Math.random() * 0.55,
  }));

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener("resize", resize);
  window.addEventListener(
    "scroll",
    () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / max));
    },
    { passive: true }
  );
  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.x = e.clientX / Math.max(1, w);
      pointer.y = e.clientY / Math.max(1, h);
    },
    { passive: true }
  );

  resize();

  function draw() {
    ctx.clearRect(0, 0, w, h);

    // Subtle shifting golden orbital arc synchronized with scroll
    const cx = w * (0.76 - scrollProgress * 0.42);
    const cy = h * (0.34 + Math.sin(scrollProgress * Math.PI) * 0.14);
    const radius = Math.min(w, h) * (0.42 + scrollProgress * 0.1);

    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 1.35);
    glow.addColorStop(0, "rgba(245, 196, 107, 0.09)");
    glow.addColorStop(0.5, "rgba(232, 197, 137, 0.025)");
    glow.addColorStop(1, "rgba(6, 8, 13, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(scrollProgress * Math.PI * 0.65);
    ctx.strokeStyle = "rgba(232, 197, 137, 0.09)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 1.25);
    ctx.stroke();

    ctx.setLineDash([4, 8]);
    ctx.strokeStyle = "rgba(232, 197, 137, 0.06)";
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.72, Math.PI * 0.2, Math.PI * 1.7);
    ctx.stroke();
    ctx.restore();

    // Neural / computer-vision constellation mesh
    const maxDist = Math.min(180, Math.max(110, w * 0.12));
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > 1) n.vx *= -1;
      if (n.y < 0 || n.y > 1) n.vy *= -1;

      const px = n.x * w + (pointer.x - 0.5) * -18;
      const py = ((n.y - scrollProgress * 0.12 + 1) % 1) * h + (pointer.y - 0.5) * -14;

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const mx = m.x * w + (pointer.x - 0.5) * -18;
        const my = ((m.y - scrollProgress * 0.12 + 1) % 1) * h + (pointer.y - 0.5) * -14;
        const dx = px - mx;
        const dy = py - my;
        const dist = Math.hypot(dx, dy);
        if (dist < maxDist) {
          const lineAlpha = (1 - dist / maxDist) * 0.12;
          ctx.strokeStyle = `rgba(232, 197, 137, ${lineAlpha.toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(mx, my);
          ctx.stroke();
        }
      }

      ctx.fillStyle = `rgba(245, 206, 134, ${n.alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(px, py, n.r, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

/* ==================== INIT ==================== */
document.addEventListener("DOMContentLoaded", () => {
  renderPillars();
  renderProjects();
  renderHonors("All");
  renderSocials();

  initCopyEmail();
  initFilters();
  initMobileMenu();
  initScrollTracking();
  initReveals();
  initPortraitParallax();
  initClock();
  initCanvasBackdrop();

  // Modal dismissal handlers
  const modal = document.getElementById("dossier-modal");
  document.getElementById("modal-close").addEventListener("click", closeDossier);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeDossier();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDossier();
  });
});
