if (typeof AOS !== "undefined") {
  AOS.init({
    duration: 900,
    once: true
  });
}

const profileFrame = document.querySelector(".profile-frame");
const scrollTrigger = document.getElementById("scrollTrigger");
const aboutSection = document.getElementById("about-me");
const heroSection = document.querySelector(".hero");

function scrollToAboutSection() {
  if (!heroSection) return;
  const heroBottom = heroSection.getBoundingClientRect().bottom + window.scrollY;
  const targetTop = Math.ceil(heroBottom + 48);
  window.scrollTo({ top: targetTop, behavior: "smooth" });
}

if (profileFrame && heroSection) {
  profileFrame.addEventListener("click", () => {
    scrollToAboutSection();
    setTimeout(animateAboutTitleDomino, 700);
  });
}

if (scrollTrigger && heroSection) {
  scrollTrigger.addEventListener("click", scrollToAboutSection);
}

const emailContactTrigger = document.getElementById("emailContactTrigger");
const contactModal = document.getElementById("contactModal");
const contactModalOverlay = document.getElementById("contactModalOverlay");
const contactModalClose = document.getElementById("contactModalClose");
const contactForm = document.getElementById("contactForm");

function openContactModal() {
  if (!contactModal) return;
  contactModal.classList.add("is-open");
  contactModal.setAttribute("aria-hidden", "false");
}

function closeContactModal() {
  if (!contactModal) return;
  contactModal.classList.remove("is-open");
  contactModal.setAttribute("aria-hidden", "true");
}

if (emailContactTrigger) {
  emailContactTrigger.addEventListener("click", (event) => {
    event.preventDefault();
    openContactModal();
  });
}

if (contactModalOverlay) {
  contactModalOverlay.addEventListener("click", closeContactModal);
}

if (contactModalClose) {
  contactModalClose.addEventListener("click", closeContactModal);
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && contactModal?.classList.contains("is-open")) {
    closeContactModal();
  }
});

if (contactForm) {
  contactForm.addEventListener("submit", () => {
    closeContactModal();
  });
}

const langPtBtn = document.getElementById("langPtBtn");
const langEnBtn = document.getElementById("langEnBtn");
const aboutPanelPt = document.getElementById("aboutPanelPt");
const aboutPanelEn = document.getElementById("aboutPanelEn");
const aboutContent = document.getElementById("aboutContent");
const aboutMobileToggle = document.getElementById("aboutMobileToggle");
const aboutMobileQuery = typeof window !== "undefined"
  ? window.matchMedia("(max-width: 820px)")
  : null;
const aboutMeTitle = document.querySelector(".about-me-title");

function getAboutLanguage() {
  return langEnBtn?.classList.contains("is-active") ? "en" : "pt";
}

function updateAboutMobileToggleLabel() {
  if (!aboutMobileToggle) return;

  const language = getAboutLanguage();
  const isExpanded = aboutMobileToggle.getAttribute("aria-expanded") === "true";
  const labelKey = isExpanded ? `labelHide${language === "en" ? "En" : "Pt"}` : `labelShow${language === "en" ? "En" : "Pt"}`;
  const label = aboutMobileToggle.dataset[labelKey] || "Ver texto";
  const labelNode = aboutMobileToggle.querySelector(".about-mobile-toggle__label");

  if (labelNode) {
    labelNode.textContent = label;
  } else {
    aboutMobileToggle.textContent = label;
  }
}

function setAboutMobileCollapsed(collapsed) {
  if (!aboutContent || !aboutMobileToggle) return;

  aboutContent.classList.toggle("is-collapsed", collapsed);
  aboutMobileToggle.classList.toggle("is-expanded", !collapsed);
  aboutMobileToggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
  updateAboutMobileToggleLabel();
}

function syncAboutMobileState() {
  if (!aboutContent || !aboutMobileToggle || !aboutMobileQuery) return;

  if (aboutMobileQuery.matches) {
    if (!aboutContent.dataset.mobileInit) {
      aboutContent.dataset.mobileInit = "true";
      setAboutMobileCollapsed(true);
      return;
    }

    updateAboutMobileToggleLabel();
    return;
  }

  delete aboutContent.dataset.mobileInit;
  aboutContent.classList.remove("is-collapsed");
  aboutMobileToggle.classList.remove("is-expanded");
  aboutMobileToggle.setAttribute("aria-expanded", "true");
  updateAboutMobileToggleLabel();
}

function splitTitleToLetters(titleElement) {
  if (!titleElement || typeof gsap === "undefined") return [];

  const titleText = titleElement.dataset.originalTitle || titleElement.textContent.trim();
  titleElement.dataset.originalTitle = titleText;
  titleElement.setAttribute("aria-label", titleText);

  const fragment = document.createDocumentFragment();
  Array.from(titleText).forEach((char) => {
    const span = document.createElement("span");
    span.className = char === " " ? "letter space" : "letter";
    span.setAttribute("aria-hidden", "true");
    span.textContent = char === " " ? "\u00A0" : char;
    fragment.appendChild(span);
  });

  titleElement.textContent = "";
  titleElement.appendChild(fragment);
  return titleElement.querySelectorAll(".letter:not(.space)");
}

function animateAboutTitleDomino() {
  if (!aboutMeTitle || typeof gsap === "undefined") return;

  const letters = splitTitleToLetters(aboutMeTitle);
  if (!letters.length) return;

  gsap.fromTo(
    letters,
    {
      opacity: 0,
      yPercent: -120,
      rotationX: -90,
      transformOrigin: "50% 0%"
    },
    {
      opacity: 1,
      yPercent: 0,
      rotationX: 0,
      duration: 0.68,
      ease: "power3.out",
      stagger: 0.04,
      clearProps: "transform,opacity"
    }
  );
}

function enableAboutTitleDominoOnView() {
  if (!aboutMeTitle) return;

  if (typeof IntersectionObserver === "undefined") {
    animateAboutTitleDomino();
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateAboutTitleDomino();
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
  );

  observer.observe(aboutMeTitle);
}

function setAboutLanguage(language) {
  if (!langPtBtn || !langEnBtn || !aboutPanelPt || !aboutPanelEn) return;

  const isPt = language === "pt";
  langPtBtn.classList.toggle("is-active", isPt);
  langEnBtn.classList.toggle("is-active", !isPt);
  langPtBtn.setAttribute("aria-selected", isPt ? "true" : "false");
  langEnBtn.setAttribute("aria-selected", isPt ? "false" : "true");
  aboutPanelPt.classList.toggle("is-hidden", !isPt);
  aboutPanelEn.classList.toggle("is-hidden", isPt);
  updateAboutMobileToggleLabel();
}

if (langPtBtn && langEnBtn) {
  langPtBtn.addEventListener("click", () => setAboutLanguage("pt"));
  langEnBtn.addEventListener("click", () => setAboutLanguage("en"));
}

if (aboutMobileToggle) {
  aboutMobileToggle.addEventListener("click", () => {
    const isExpanded = aboutMobileToggle.getAttribute("aria-expanded") === "true";
    setAboutMobileCollapsed(isExpanded);
  });
}

if (aboutMobileQuery) {
  if (typeof aboutMobileQuery.addEventListener === "function") {
    aboutMobileQuery.addEventListener("change", syncAboutMobileState);
  } else if (typeof aboutMobileQuery.addListener === "function") {
    aboutMobileQuery.addListener(syncAboutMobileState);
  }
}

syncAboutMobileState();

function initOrbitIcons() {
  if (typeof gsap === "undefined" || typeof MotionPathPlugin === "undefined") return;

  gsap.registerPlugin(MotionPathPlugin);

  const orbitIcons = document.querySelectorAll(".orbit-icon");
  if (!orbitIcons.length) return;

  const totalIcons = orbitIcons.length;
  const duration = 16;

  orbitIcons.forEach((icon, i) => {
    const startOffset = i / totalIcons;
    gsap.set(icon, { xPercent: -50, yPercent: -50 });
    gsap.to(icon, {
      motionPath: {
        path: "#framePath",
        align: "#framePath",
        alignOrigin: [0.5, 0.5],
        start: startOffset,
        end: startOffset + 1
      },
      duration,
      ease: "none",
      repeat: -1
    });
  });
}

initOrbitIcons();

enableAboutTitleDominoOnView();

const empresasBtn = document.getElementById("empresasBtn");
const empresasSection = document.getElementById("empresas");

if (empresasBtn && empresasSection) {
  empresasBtn.addEventListener("click", () => {
    const top = empresasSection.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top, behavior: "smooth" });
  });
}

const projetosBtn = document.getElementById("projetosBtn");
const projetosSection = document.getElementById("projetos");

if (projetosBtn && projetosSection) {
  projetosBtn.addEventListener("click", () => {
    const top = projetosSection.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top, behavior: "smooth" });
  });
}

const backToTop = document.getElementById("backToTop");
if (backToTop) {
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 400);
  }, { passive: true });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function getRoadmapColumns(width) {
  if (width <= 620) return 1;
  if (width <= 960) return 2;
  return 3;
}

function applyRoadmapSnakeLayout() {
  const roadmap = document.querySelector(".roadmap");
  if (!roadmap) return;

  const items = Array.from(roadmap.querySelectorAll(":scope > .roadmap__item, :scope > .roadmap__row > .roadmap__item"));
  if (!items.length) return;

  const columns = getRoadmapColumns(window.innerWidth);
  const halfColumnPercent = 100 / (columns * 2);
  roadmap.style.setProperty("--roadmap-columns", String(columns));
  roadmap.style.setProperty("--roadmap-turn-left", `${halfColumnPercent}%`);
  roadmap.style.setProperty("--roadmap-turn-right", `${100 - halfColumnPercent}%`);
  roadmap.innerHTML = "";

  for (let i = 0; i < items.length; i += columns) {
    const rowIndex = Math.floor(i / columns);
    const row = document.createElement("div");
    row.className = `roadmap__row${rowIndex % 2 === 1 ? " roadmap__row--reverse" : ""}`;

    const rowItems = items.slice(i, i + columns);
    rowItems.forEach((item) => {
      const itemOrder = Number.parseInt(item.dataset.roadmapOrder || "0", 10);
      item.style.setProperty("--roadmap-order", String(Number.isNaN(itemOrder) ? 0 : itemOrder));
      item.classList.toggle("roadmap__item--reverse", rowIndex % 2 === 1);
      row.appendChild(item);
    });

    roadmap.appendChild(row);
  }

  const rows = Array.from(roadmap.querySelectorAll(":scope > .roadmap__row"));
  rows.forEach((row, rowIndex) => {
    row.classList.remove("roadmap__row--turn-right", "roadmap__row--turn-left");
    if (rowIndex >= rows.length - 1) return;
    const turnOrder = Math.min((rowIndex + 1) * columns - 1, items.length - 1);
    row.style.setProperty("--roadmap-turn-order", String(turnOrder));
    row.classList.add(rowIndex % 2 === 0 ? "roadmap__row--turn-right" : "roadmap__row--turn-left");
  });

  items.forEach((item, index) => {
    item.dataset.roadmapOrder = String(index);
    item.style.setProperty("--roadmap-order", String(index));
    const trailingLine = item.querySelector(".roadmap__connector .roadmap__line:last-child");
    if (!trailingLine) return;
    trailingLine.classList.toggle("roadmap__line--dashed", index === items.length - 1);
  });

  // Double RAF: first frame applies DOM changes, second guarantees flex reflow is done.
  requestAnimationFrame(() => requestAnimationFrame(() => drawRoadmapFlowPath(roadmap, items, columns)));
}

function drawRoadmapFlowPath(roadmap, orderedItems, columns) {
  if (!roadmap || !orderedItems.length) return;

  const existing = roadmap.querySelector(":scope > .roadmap__flow-svg");
  if (existing) existing.remove();
  if (orderedItems.length < 2) return;

  // Use offsetLeft/offsetTop instead of getBoundingClientRect so that AOS
  // initial transforms (applied before elements animate in) do not shift the
  // measured positions and cause the path to change between page loads.
  function nodeLayoutPoint(node, ancestor) {
    let x = node.offsetWidth / 2;
    let y = node.offsetHeight / 2;
    let el = node;
    while (el && el !== ancestor) {
      x += el.offsetLeft;
      y += el.offsetTop;
      el = el.offsetParent;
    }
    return { x, y };
  }

  const w = Math.max(1, roadmap.offsetWidth);
  const h = Math.max(1, roadmap.offsetHeight);

  const points = orderedItems
    .map((item) => item.querySelector(".roadmap__node"))
    .filter(Boolean)
    .map((node) => nodeLayoutPoint(node, roadmap));

  if (points.length < 2) return;

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("class", "roadmap__flow-svg");
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.setAttribute("preserveAspectRatio", "none");

  // After double RAF the browser has already applied flex row-reverse, so the
  // measured x/y coordinates are the real visual positions. A direct line between
  // consecutive nodes naturally produces the correct snake path.
  let d = `M${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i = 1; i < points.length; i += 1) {
    d += ` L${points[i].x.toFixed(2)} ${points[i].y.toFixed(2)}`;
  }

  const trackPath = document.createElementNS(svgNS, "path");
  trackPath.setAttribute("class", "roadmap__flow-track");
  trackPath.setAttribute("d", d);

  const progressPath = document.createElementNS(svgNS, "path");
  progressPath.setAttribute("class", "roadmap__flow-progress");
  progressPath.setAttribute("d", d);

  svg.appendChild(trackPath);
  svg.appendChild(progressPath);
  roadmap.appendChild(svg);

  const totalLength = progressPath.getTotalLength();
  const segmentLength = Math.max(150, totalLength * 0.22);
  const durationSeconds = Math.max(5.5, Math.min(9.5, totalLength / 180));

  progressPath.style.strokeDasharray = `${segmentLength} ${totalLength}`;
  progressPath.style.strokeDashoffset = "0";
  progressPath.style.setProperty("--roadmap-flow-length", `${totalLength}px`);
  progressPath.style.setProperty("--roadmap-flow-duration", `${durationSeconds}s`);
}

let roadmapLayoutTimer;
window.addEventListener("resize", () => {
  clearTimeout(roadmapLayoutTimer);
  roadmapLayoutTimer = window.setTimeout(applyRoadmapSnakeLayout, 120);
});

applyRoadmapSnakeLayout();

// ── Modal Empresa ────────────────────────────────
const empresaModal = document.getElementById("empresaModal");
const empresaModalOverlay = document.getElementById("empresaModalOverlay");
const empresaModalClose = document.getElementById("empresaModalClose");
const empresaModalLogo = document.getElementById("empresaModalLogo");
const empresaModalTipo = document.getElementById("empresaModalTipo");
const empresaModalName = document.getElementById("empresaModalName");
const empresaModalPeriodo = document.getElementById("empresaModalPeriodo");
const empresaModalDesc = document.getElementById("empresaModalDesc");
const empresaModalTags = document.getElementById("empresaModalTags");

function openEmpresaModal(item) {
  if (!empresaModal) return;
  const { desc, tags, logo } = item.dataset;

  // Read visible text from DOM spans (single source of truth)
  const nome = item.querySelector(".roadmap__nome")?.textContent.trim() || "";
  const periodo = item.querySelector(".roadmap__periodo")?.textContent.trim() || "";
  const tipo = item.querySelector(".roadmap__tipo")?.textContent.trim() || "";

  empresaModalLogo.src = logo || "";
  empresaModalLogo.alt = nome;
  empresaModalLogo.style.display = logo ? "block" : "none";
  empresaModalTipo.textContent = tipo;
  empresaModalName.textContent = nome;
  empresaModalPeriodo.textContent = periodo;
  empresaModalDesc.textContent = desc || "";
  empresaModalTags.innerHTML = (tags || "")
    .split(",")
    .filter(Boolean)
    .map(t => `<li>${t.trim()}</li>`)
    .join("");

  empresaModal.classList.add("is-open");
  empresaModal.setAttribute("aria-hidden", "false");
  empresaModalClose.focus();
}

function closeEmpresaModal() {
  if (!empresaModal) return;
  empresaModal.classList.remove("is-open");
  empresaModal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".roadmap__item").forEach((item) => {
  item.style.cursor = "pointer";
  item.addEventListener("click", () => openEmpresaModal(item));
});

if (empresaModalOverlay) empresaModalOverlay.addEventListener("click", closeEmpresaModal);
if (empresaModalClose) empresaModalClose.addEventListener("click", closeEmpresaModal);


// ── Modal Projeto ────────────────────────────────
const projetoModal = document.getElementById("projetoModal");
const projetoModalOverlay = document.getElementById("projetoModalOverlay");
const projetoModalClose = document.getElementById("projetoModalClose");
const projetoModalImage = document.getElementById("projetoModalImage");
const projetoModalName = document.getElementById("projetoModalName");
const projetoModalDesc = document.getElementById("projetoModalDesc");

function openProjetoModal(card) {
  if (!projetoModal) return;
  const image = card.dataset.image || "";
  const name = card.querySelector(".projeto-card__name")?.textContent || "Projeto";
  const desc = card.dataset.desc || "Descrição do projeto";

  const wrapper = projetoModalImage.parentElement;
  if (image) {
    projetoModalImage.src = image;
    projetoModalImage.alt = name;
    projetoModalImage.onload = () => { wrapper.style.display = ""; };
    projetoModalImage.onerror = () => { wrapper.style.display = "none"; };
    wrapper.style.display = "";
  } else {
    projetoModalImage.src = "";
    wrapper.style.display = "none";
  }
  projetoModalName.textContent = name;
  projetoModalDesc.textContent = desc;

  projetoModal.classList.add("is-open");
  projetoModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProjetoModal() {
  if (!projetoModal) return;
  projetoModal.classList.remove("is-open");
  projetoModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

const projetoCards = document.querySelectorAll(".projeto-card");
projetoCards.forEach((card) => {
  card.style.cursor = "pointer";
  card.addEventListener("click", () => openProjetoModal(card));
});

if (projetoModalOverlay) projetoModalOverlay.addEventListener("click", closeProjetoModal);
if (projetoModalClose) projetoModalClose.addEventListener("click", closeProjetoModal);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && projetoModal?.classList.contains("is-open")) {
    closeProjetoModal();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && empresaModal?.classList.contains("is-open")) {
    closeEmpresaModal();
  }
});
