import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { CustomEase } from "gsap/CustomEase";
import "./styles.css";
import { campus, education, identity, projects, skills } from "./data.js";
import { schematics } from "./schematics.js";

gsap.registerPlugin(ScrollTrigger, Flip, CustomEase);
CustomEase.create("expoOut", "M0,0 C0.16,1 0.3,1 1,1");
CustomEase.create("settleOut", "M0,0 C0.18,1.16 0.32,1 1,1");

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const app = document.querySelector("#app");
const THEME_KEY = "ke-theme";

const state = {
  active: 0,
  caseOpen: false,
  transitioning: false,
  coverHome: null,
  manualLock: false,
};

function wait(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function projectById(id) {
  return projects.find((project) => project.id === id) ?? projects[0];
}

function coverMarkup(project) {
  return `
    <article class="project-cover" data-cover="${project.id}">
      <div class="cover-meta">
        <span>${project.index} / 05</span>
        <span>${project.dates}</span>
      </div>
      ${schematics[project.id]}
      <div>
        <p class="kicker">${project.role}</p>
        <h3 class="cover-title">${project.title}</h3>
      </div>
    </article>
  `;
}

function render() {
  app.innerHTML = `
    <div class="preloader" id="preloader" role="status" aria-label="Loading portfolio">
      <svg class="preloader-svg" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <mask id="keMask">
            <rect width="1000" height="1000" fill="white"></rect>
            <text id="keMonogram" class="preloader-monogram" x="500" y="545" text-anchor="middle" fill="black" font-family="Instrument Serif, Georgia, serif" font-size="168">KE</text>
          </mask>
        </defs>
        <rect width="1000" height="1000" fill="#141210" mask="url(#keMask)"></rect>
      </svg>
      <div class="preloader-ui">
        <p>KISHAN ESHWAR · PHOENIX</p>
        <button class="preloader-skip" id="preloaderSkip" type="button">Skip</button>
      </div>
    </div>
    <div class="pixel-wave" id="pixelWave" aria-hidden="true"></div>
    <div class="cursor" id="cursor" aria-hidden="true">
      <span class="cursor-x"></span>
      <span class="cursor-y"></span>
      <span class="cursor-readout" id="cursorReadout">X 0000  Y 0000</span>
    </div>

    <header class="site-header">
      <a class="brand" href="#top"><strong>KE</strong> ESHWAR</a>
      <nav class="nav" aria-label="Primary">
        <a href="#works">Works</a>
        <a href="#practice">Practice</a>
        <a href="#record">Record</a>
        <a href="#contact">Contact</a>
      </nav>
      <div class="header-end">
        <button class="theme-toggle" id="themeToggle" type="button" role="switch" aria-checked="false" aria-label="Dark mode">
          <span class="theme-toggle-track" aria-hidden="true"><span class="theme-toggle-thumb"></span></span>
          <span class="theme-toggle-label" id="themeToggleLabel">Day</span>
        </button>
        <div class="header-meta">33.4484° N · 112.0740° W</div>
      </div>
    </header>

    <main id="main">
      <section class="hero" id="top">
        <div>
          <p class="kicker">Barrett Honors · Mechanical Engineering</p>
          <h1>
            <span class="line-mask"><span class="line-inner">Kishan</span></span>
            <span class="line-mask"><span class="line-inner"><em>Eshwar</em></span></span>
          </h1>
          <p class="hero-lead">Sophomore researcher building furnace motion systems, fiberglass L1 rockets, and 3D-printed prosthetics. Phoenix, Arizona.</p>
          <div class="hero-actions">
            <a class="btn btn-signal" href="#works" data-magnetic>View builds</a>
            <a class="btn" href="mailto:${identity.email}" data-magnetic>Email</a>
          </div>
        </div>
        <aside class="title-block" aria-label="Drawing title block">
          <header><span>TITLE BLOCK</span><span>KE-2026</span></header>
          <dl>
            <div><dt>NAME</dt><dd>${identity.name}</dd></div>
            <div><dt>LOCATION</dt><dd>${identity.location}</dd></div>
            <div><dt>PROGRAM</dt><dd>B.S. ME · GCSP</dd></div>
            <div><dt>GPA</dt><dd>${education.gpa}</dd></div>
            <div><dt>COLLEGE</dt><dd>Barrett Honors</dd></div>
            <div><dt>EXPECTED</dt><dd>${education.expected}</dd></div>
          </dl>
        </aside>
      </section>

      <section class="works" id="works">
        <div class="section-head">
          <div>
            <p class="kicker">Project index</p>
            <h2>Five builds</h2>
          </div>
          <div class="section-index">DIAL / APERTURE</div>
        </div>
        <div class="works-pin" id="worksPin">
          <div class="dial-stage">
            <div class="dial" id="dial" aria-label="Radial project selector">
              <svg class="dial-ring" viewBox="0 0 520 520" aria-hidden="true">
                <circle cx="260" cy="260" r="246" fill="none" stroke="rgba(239,230,214,0.28)" />
                <circle cx="260" cy="260" r="198" fill="none" stroke="rgba(239,230,214,0.16)" />
                <g id="dialTicks"></g>
              </svg>
              <div class="dial-rotor" id="dialRotor"></div>
              <div class="dial-hub">
                <div>
                  <small>INDEX</small>
                  <strong id="dialIndex">01</strong>
                  <small id="dialName">LIGHTWORKS</small>
                </div>
              </div>
            </div>
          </div>
          <div class="aperture" id="aperture">
            <div class="aperture-blades" id="apertureBlades" aria-hidden="true"></div>
            <div class="aperture-ring" aria-hidden="true"></div>
            <div id="coverMount">${coverMarkup(projects[0])}</div>
          </div>
          <div class="works-copy">
            <p id="worksSummary">${projects[0].summary}</p>
            <button class="btn cover-open" id="openCase" type="button" data-magnetic>Open case study</button>
          </div>
        </div>
        <div class="mobile-index" id="mobileIndex"></div>
        <ul class="sr-only">
          ${projects.map((project) => `<li>${project.title}. ${project.role}. ${project.dates}. ${project.bullets.join(" ")}</li>`).join("")}
        </ul>
      </section>

      <section class="section" id="practice">
        <div class="section-head">
          <div>
            <p class="kicker">Practice</p>
            <h2>Shop, CAD, code</h2>
          </div>
          <div class="section-index">03 SPEC</div>
        </div>
        <div class="spec-grid">
          ${skills
            .map(
              (group) => `
            <article class="spec-card">
              <h3>${group.label}</h3>
              <ul>${group.items.map((item) => `<li>${item}</li>`).join("")}</ul>
            </article>`
            )
            .join("")}
        </div>
      </section>

      <section class="section" id="record">
        <div class="section-head">
          <div>
            <p class="kicker">Record</p>
            <h2>School & campus</h2>
          </div>
          <div class="section-index">04 LEDGER</div>
        </div>
        <div class="record-grid">
          <article class="record-card">
            <h3>${education.school}</h3>
            <p>${education.degree} · ${education.program}</p>
            <p>${education.place} · GPA ${education.gpa} · Expected ${education.expected}</p>
            <div class="course-row">
              ${education.coursework.map((course) => `<span class="chip">${course}</span>`).join("")}
            </div>
          </article>
          <article class="record-card">
            <h3>${campus.org}</h3>
            <p>${campus.role} · ${campus.dates}</p>
            <ul>${campus.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}</ul>
          </article>
        </div>
      </section>

      <section class="section contact" id="contact">
        <div>
          <p class="kicker">Contact</p>
          <h2>Let’s talk builds.</h2>
          <p>Phoenix, AZ. Email and LinkedIn are the public channels for this site.</p>
        </div>
        <div class="contact-links">
          <a class="btn btn-signal" href="mailto:${identity.email}" data-magnetic>${identity.email}</a>
          <a class="btn" href="${identity.linkedin}" target="_blank" rel="noreferrer" data-magnetic>LinkedIn</a>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <span>Kishan Eshwar</span>
      <span>Mechanical Engineering · ASU</span>
    </footer>

    <article class="case" id="caseStudy" hidden>
      <div class="case-shell">
        <div class="case-bar">
          <button class="btn" id="closeCase" type="button">Close · Esc</button>
          <span class="section-index" id="caseIndex">01 / 05</span>
        </div>
        <div class="case-hero">
          <div class="case-visual" id="caseVisual"></div>
          <div class="case-intro" id="caseIntro"></div>
        </div>
        <div class="case-body" id="caseBody"></div>
      </div>
    </article>
  `;
}

function drawTicks() {
  const ticks = document.querySelector("#dialTicks");
  ticks.innerHTML = Array.from({ length: 60 }, (_, i) => {
    const angle = (i / 60) * Math.PI * 2 - Math.PI / 2;
    const inner = i % 5 === 0 ? 228 : 238;
    const x1 = 260 + Math.cos(angle) * inner;
    const y1 = 260 + Math.sin(angle) * inner;
    const x2 = 260 + Math.cos(angle) * 246;
    const y2 = 260 + Math.sin(angle) * 246;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${i % 5 === 0 ? "#e24a12" : "rgba(239,230,214,0.45)"}" />`;
  }).join("");
}

function placeDialNodes() {
  const rotor = document.querySelector("#dialRotor");
  rotor.innerHTML = projects
    .map((project, i) => {
      const angle = (i / projects.length) * 360;
      return `<button class="dial-node" type="button" data-index="${i}" style="transform: rotate(${angle}deg) translateY(-168px) rotate(${-angle}deg)"><span>${project.index}</span>${project.short}</button>`;
    })
    .join("");
}

function buildAperture() {
  const blades = document.querySelector("#apertureBlades");
  blades.innerHTML = Array.from({ length: 6 }, (_, i) => `<div class="blade" data-blade="${i}"></div>`).join("");
  setAperture(0.72);
}

function setAperture(amount) {
  const blades = [...document.querySelectorAll(".blade")];
  const hole = 18 + amount * 46;
  blades.forEach((blade, i) => {
    const rot = i * 60 + amount * 22;
    const a1 = (rot * Math.PI) / 180;
    const a2 = ((rot + 60) * Math.PI) / 180;
    const outer = 78;
    blade.style.clipPath = `polygon(
      ${50 + Math.cos(a1) * hole}% ${50 + Math.sin(a1) * hole}%,
      ${50 + Math.cos(a1) * outer}% ${50 + Math.sin(a1) * outer}%,
      ${50 + Math.cos(a2) * outer}% ${50 + Math.sin(a2) * outer}%,
      ${50 + Math.cos(a2) * hole}% ${50 + Math.sin(a2) * hole}%
    )`;
    blade.style.opacity = String(0.28 - amount * 0.16);
  });
  const ring = document.querySelector(".aperture-ring");
  if (ring) ring.style.transform = `scale(${0.72 + amount * 0.28}) rotate(${amount * 18}deg)`;
}

function setActiveProject(index, { animate = true } = {}) {
  const next = (index + projects.length) % projects.length;
  state.active = next;
  const project = projects[next];
  document.querySelector("#dialIndex").textContent = project.index;
  document.querySelector("#dialName").textContent = project.short.toUpperCase();
  document.querySelector("#worksSummary").textContent = project.summary;
  const rotorTurn = -next * (360 / projects.length);
  document.querySelectorAll(".dial-node").forEach((node) => {
    const i = Number(node.dataset.index);
    const angle = (i / projects.length) * 360;
    node.style.transform = `rotate(${angle}deg) translateY(-168px) rotate(${-angle - rotorTurn}deg)`;
    node.classList.toggle("is-active", i === next);
  });
  document.querySelectorAll("#mobileIndex button").forEach((node) => {
    node.classList.toggle("is-active", Number(node.dataset.index) === next);
  });

  const mount = document.querySelector("#coverMount");
  if (!state.caseOpen) {
    mount.innerHTML = coverMarkup(project);
  }

  const rotor = document.querySelector("#dialRotor");
  const rotation = -next * (360 / projects.length);
  if (animate && !reduced) {
    gsap.to(rotor, { rotate: rotation, duration: 0.7, ease: "settleOut" });
    gsap.fromTo("#coverMount", { opacity: 0.35 }, { opacity: 1, duration: 0.35, ease: "expoOut" });
  } else {
    gsap.set(rotor, { rotate: rotation });
  }
}

function renderMobileIndex() {
  const root = document.querySelector("#mobileIndex");
  root.innerHTML = projects
    .map(
      (project, i) => `
      <button type="button" data-index="${i}">
        <span>${project.index}</span>
        <span>${project.title}</span>
        <span>${project.dates}</span>
      </button>`
    )
    .join("");
}

function fillCase(project) {
  document.querySelector("#caseIndex").textContent = `${project.index} / 05`;
  document.querySelector("#caseIntro").innerHTML = `
    <p class="kicker">${project.role}</p>
    <h2>
      <span class="line-mask"><span class="line-inner">${project.title}</span></span>
    </h2>
    <p>${project.summary}</p>
    <dl class="metric-row">
      ${project.metrics.map((metric) => `<div><dt>${metric.label}</dt><dd>${metric.value}</dd></div>`).join("")}
    </dl>
    <div class="course-row">${project.tools.map((tool) => `<span class="chip">${tool}</span>`).join("")}</div>
  `;
  document.querySelector("#caseBody").innerHTML = `
    <div>
      <h3>Work</h3>
      <ul class="case-list">${project.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}</ul>
    </div>
    <aside>
      <h3>Sheet</h3>
      <p>${project.dates}</p>
      <p>${identity.name}<br>${identity.location}</p>
    </aside>
  `;
}

function layoutPixels() {
  const wave = document.querySelector("#pixelWave");
  const portrait = window.innerHeight > window.innerWidth;
  const cols = 12;
  const size = Math.ceil(window.innerWidth / cols);
  const rows = Math.ceil(window.innerHeight / size) + 1;
  wave.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
  wave.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
  wave.dataset.cols = String(cols);
  wave.dataset.rows = String(rows);
  wave.dataset.portrait = portrait ? "1" : "0";
  const total = cols * rows;
  wave.innerHTML = Array.from({ length: total }, (_, i) => `<div class="pixel${i % 7 === 0 ? " is-hot" : ""}"></div>`).join("");
}

function pixelWave() {
  if (reduced) return Promise.resolve();
  const wave = document.querySelector("#pixelWave");
  layoutPixels();
  wave.classList.add("is-on");
  const cols = Number(wave.dataset.cols);
  const rows = Number(wave.dataset.rows);
  const portrait = wave.dataset.portrait === "1";
  const pixels = [...wave.querySelectorAll(".pixel")];
  const tl = gsap.timeline();

  const groups = portrait ? rows : cols;
  for (let g = 0; g < groups; g += 1) {
    const slice = pixels.filter((_, i) => (portrait ? Math.floor(i / cols) === g : i % cols === g));
    tl.to(
      slice,
      {
        opacity: 1,
        duration: 0.2,
        stagger: { each: 0.012, from: portrait ? "start" : "start" },
        ease: "none",
      },
      g * 0.05
    );
    tl.to(
      slice,
      {
        opacity: 0,
        duration: 0.22,
        stagger: { each: 0.012, from: "start" },
        ease: "none",
      },
      g * 0.05 + 0.3
    );
  }

  return new Promise((resolve) => {
    tl.eventCallback("onComplete", () => {
      wave.classList.remove("is-on");
      resolve();
    });
  });
}

function revealCaseType() {
  if (reduced) return;
  gsap.fromTo(
    "#caseStudy .line-inner",
    { yPercent: 110 },
    { yPercent: 0, duration: 0.85, ease: "expoOut", stagger: 0.08 }
  );
}

async function openCase(id) {
  if (state.transitioning || state.caseOpen) return;
  const project = projectById(id);
  const index = projects.findIndex((item) => item.id === project.id);
  setActiveProject(index, { animate: false });
  state.transitioning = true;

  const caseEl = document.querySelector("#caseStudy");
  const cover = document.querySelector(`[data-cover="${project.id}"]`);
  const visual = document.querySelector("#caseVisual");
  fillCase(project);

  const wavePromise = pixelWave();
  await wait(reduced ? 0 : 420);

  caseEl.hidden = false;
  caseEl.classList.add("is-open", "is-revealing");
  caseEl.scrollTop = 0;
  document.body.classList.add("is-locked");
  if (!reduced) {
    const portrait = window.innerHeight > window.innerWidth;
    gsap.fromTo(
      caseEl,
      { clipPath: portrait ? "inset(0 0 100% 0)" : "inset(0 100% 0 0)" },
      {
        clipPath: "inset(0 0% 0 0)",
        duration: 1,
        ease: "steps(12)",
        onComplete: () => caseEl.classList.remove("is-revealing"),
      }
    );
  } else {
    caseEl.classList.remove("is-revealing");
  }
  state.caseOpen = true;
  state.coverHome = document.querySelector("#coverMount");

  if (cover && !reduced) {
    const snapshot = Flip.getState(cover);
    visual.appendChild(cover);
    Flip.from(snapshot, {
      duration: 0.9,
      ease: "expoOut",
      absolute: true,
      scale: true,
    });
  } else if (cover) {
    visual.appendChild(cover);
  } else {
    visual.innerHTML = coverMarkup(project);
  }

  revealCaseType();
  history.replaceState(null, "", `#works/${project.id}`);
  await wavePromise;
  state.transitioning = false;
  document.querySelector("#closeCase").focus();
}

async function closeCase() {
  if (!state.caseOpen || state.transitioning) return;
  state.transitioning = true;
  const project = projects[state.active];
  const cover = document.querySelector(`[data-cover="${project.id}"]`);
  const wavePromise = pixelWave();
  await wait(reduced ? 0 : 420);

  if (cover && state.coverHome) {
    if (!reduced) {
      const snapshot = Flip.getState(cover);
      state.coverHome.appendChild(cover);
      Flip.from(snapshot, { duration: 0.75, ease: "expoOut", absolute: true, scale: true });
    } else {
      state.coverHome.appendChild(cover);
    }
  }

  const caseEl = document.querySelector("#caseStudy");
  caseEl.classList.remove("is-open");
  caseEl.hidden = true;
  document.body.classList.remove("is-locked");
  state.caseOpen = false;
  history.replaceState(null, "", "#works");
  await wavePromise;
  state.transitioning = false;
  document.querySelector("#openCase").focus();
}

function runPreloader() {
  const preloader = document.querySelector("#preloader");
  const monogram = document.querySelector("#keMonogram");
  const skip = document.querySelector("#preloaderSkip");
  let finished = false;

  const finish = () => {
    if (finished) return;
    finished = true;
    preloader.classList.add("is-done");
    document.body.classList.remove("is-locked");
    if (!reduced) {
      gsap.from(".hero .line-inner", { yPercent: 110, duration: 0.9, stagger: 0.08, ease: "expoOut" });
    }
  };

  document.body.classList.add("is-locked");
  skip.addEventListener("click", finish);
  window.addEventListener("keydown", (event) => {
    if (!finished && (event.key === "Escape" || event.key === "Enter" || event.key === " ")) finish();
  });

  if (reduced) {
    finish();
    return;
  }

  gsap
    .timeline({ onComplete: finish })
    .fromTo(monogram, { attr: { "font-size": 132 } }, { attr: { "font-size": 196 }, duration: 0.34, ease: "settleOut" })
    .to(monogram, { attr: { "font-size": 3400 }, duration: 0.68, ease: "expoOut" })
    .to(preloader, { autoAlpha: 0, duration: 0.1 }, "-=0.08");
}

function setupCursor() {
  if (!finePointer) return;
  document.body.classList.add("has-fine-pointer");
  const cursor = document.querySelector("#cursor");
  const readout = document.querySelector("#cursorReadout");
  const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  const target = { ...pos };

  window.addEventListener("pointermove", (event) => {
    target.x = event.clientX;
    target.y = event.clientY;
    readout.textContent = `X ${String(Math.round(event.clientX)).padStart(4, "0")}  Y ${String(Math.round(event.clientY)).padStart(4, "0")}`;
  });

  gsap.ticker.add(() => {
    pos.x += (target.x - pos.x) * 0.22;
    pos.y += (target.y - pos.y) * 0.22;
    cursor.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
  });

  document.querySelectorAll("[data-magnetic]").forEach((el) => {
    el.addEventListener("pointermove", (event) => {
      const rect = el.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      gsap.to(el, { x: dx * 0.18, y: dy * 0.18, duration: 0.25, ease: "expoOut" });
    });
    el.addEventListener("pointerleave", () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.45, ease: "settleOut" });
    });
  });
}

let worksTrigger = null;

function setupWorksScroll() {
  worksTrigger?.kill();
  worksTrigger = null;
  if (reduced || window.innerWidth < 981) return;
  worksTrigger = ScrollTrigger.create({
    trigger: "#works",
    start: "top top",
    end: "+=280%",
    pin: "#worksPin",
    scrub: 0.45,
    onUpdate: (self) => {
      if (self.direction !== 0 && Math.abs(self.getVelocity()) > 40) state.manualLock = false;
      const index = Math.min(projects.length - 1, Math.floor(self.progress * projects.length));
      if (index !== state.active && !state.caseOpen && !state.manualLock) setActiveProject(index);
      const local = (self.progress * projects.length) % 1;
      setAperture(0.58 + local * 0.32);
    },
  });
}

function bindEvents() {
  document.querySelector("#dialRotor").addEventListener("click", (event) => {
    const node = event.target.closest(".dial-node");
    if (!node) return;
    state.manualLock = true;
    setActiveProject(Number(node.dataset.index));
  });
  document.querySelector("#mobileIndex").addEventListener("click", (event) => {
    const node = event.target.closest("button");
    if (!node) return;
    state.manualLock = true;
    setActiveProject(Number(node.dataset.index));
    if (window.innerWidth < 981) {
      document.querySelector("#aperture")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
    }
  });
  document.querySelector("#openCase").addEventListener("click", () => openCase(projects[state.active].id));
  document.querySelector("#coverMount").addEventListener("click", () => openCase(projects[state.active].id));
  document.querySelectorAll('.nav a, .brand, .hero-actions a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href?.startsWith("#") || href.startsWith("#works/")) return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      const header = document.querySelector(".site-header")?.getBoundingClientRect().height ?? 72;
      const top = target.getBoundingClientRect().top + window.scrollY - header - 12;
      window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
      history.replaceState(null, "", href);
    });
  });
  document.querySelector("#closeCase").addEventListener("click", closeCase);
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && state.caseOpen) closeCase();
    if (!state.caseOpen && (event.key === "ArrowRight" || event.key === "ArrowDown")) {
      setActiveProject(state.active + 1);
    }
    if (!state.caseOpen && (event.key === "ArrowLeft" || event.key === "ArrowUp")) {
      setActiveProject(state.active - 1);
    }
  });
}

function bootFromHash() {
  const match = location.hash.match(/^#works\/([a-z0-9-]+)/);
  if (match) openCase(match[1]);
}

function currentTheme() {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function syncThemeToggle() {
  const toggle = document.querySelector("#themeToggle");
  const label = document.querySelector("#themeToggleLabel");
  if (!toggle || !label) return;
  const dark = currentTheme() === "dark";
  toggle.setAttribute("aria-checked", dark ? "true" : "false");
  label.textContent = dark ? "Night" : "Day";
}

function applyTheme(theme, { persist = true } = {}) {
  const next = theme === "dark" ? "dark" : "light";
  if (next === "dark") document.documentElement.setAttribute("data-theme", "dark");
  else document.documentElement.removeAttribute("data-theme");
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.setAttribute("content", next === "dark" ? "#171410" : "#efe6d6");
  if (persist) {
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (e) {}
  }
  syncThemeToggle();
}

function setupTheme() {
  applyTheme(currentTheme(), { persist: false });
  document.querySelector("#themeToggle")?.addEventListener("click", () => {
    applyTheme(currentTheme() === "dark" ? "light" : "dark");
  });
  window.addEventListener("storage", (event) => {
    if (event.key !== THEME_KEY) return;
    applyTheme(event.newValue === "dark" ? "dark" : "light", { persist: false });
  });
}

render();
setupTheme();
document.querySelector("#boot-preloader")?.remove();
drawTicks();
placeDialNodes();
buildAperture();
renderMobileIndex();
setActiveProject(0, { animate: false });
bindEvents();
setupCursor();
setupWorksScroll();
window.addEventListener("resize", () => {
  setupWorksScroll();
  ScrollTrigger.refresh();
});
runPreloader();
bootFromHash();
