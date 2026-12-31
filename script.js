// =========================================================================
// EDIT YOUR PROJECTS HERE
// Categories: "embedded", "pcb", or "academic"
// Leave images: [] "" to use the built-in circuit graphic, or set "assets/my-board.jpg"
// =========================================================================
const projectsData = [
  {
    title: "Smart Energy & Power Quality Meter",
    category: "embedded",
    specs: "ESP32-S3 • ESP-IDF • 2-Layer PCB",
    description: "Designed an 2-layer energy monitoring PCB with real-time RMS voltage/current logging into a database in the backend and visualization through a mobile applicaiton.",
    tags: ["Altium Designer", "ESP32", "FireBase", "Power Electronics"],
    images: [
      { src: "assets/proj-smart-energy-meter/Top-view.jpeg", caption: "PoC device containing ESP32-S3 and Energy Meter" },
      { src: "assets/proj-smart-energy-meter/Perspective-view.jpeg", caption: "Perspective view" },
      { src: "assets/proj-smart-energy-meter/mobile-app.jpeg", caption: "Mobile App Dashboard" }
    ],
    link: "" // Optional: add GitHub repo or YouTube demo link here
  },
  {
    title: "Battery Management System (BMS) with SoC / SoH estimation, Cell balancing and Status monitoring",
    category: "embedded",
    specs: "ESP32 • FreeRTOS • Gaussian-Estimators",
    description: "Developed a 3-cell Li-ion BMS with EKF-based SoC/SoH estimation, passive cell balancing, and a live web dashboard for status, temperature, and fault monitoring.",
    tags: ["ESP32", "EKF", "FreeRTOS", "Power Electronics", "MATLAB / Simulink"],
    images: [
      { src: "assets/image1.jpg", caption: "Assembled 2-Layer PCB" }
    ],
    link: ""
  },
  {
    title: "GPS-Denied Autonomous Indoor Drone (LiDAR & Dead Reckoning)",
    category: ["robotics", "academic"],
    specs: "Pixhawk 2.4.8 • RPLIDAR A1 • Rasberry Pi 5",
    description: "Developed an Autonomous indoor UAV for GPS-denied navigation using Rasberry Pi 5, Pixhawk 2.4.8 and RPLIDAR A1 with full ROS2 and Gazebo simulation to validate dead reckoning and obstacle avoidance.",
    tags: ["PX4-AutoPilot", "ROS2", "SLAM", "Gazebo"],
    images: [
      { src: "assets/proj-autonomous-drone/physical-drone.jpeg", caption: "Drone Hardware with Lidar at the top of the drone." },
      { src: "assets/proj-autonomous-drone/gazebo.png", caption: "Gazebo simulation" },
      { src: "assets/proj-autonomous-drone/rviz.png", caption: "Rviz visualization of Lidar laser scan points" }
    ],
    link: ""
  },
  {
    title: "VBT Hardware PoC & IoT Platform",
    category: "embedded",
    specs: "ESP32-S3 • 9-axis IMU • BLE",
    description: "An end-to-end connected fitness solution combining a compact, wireless velocity-based training (VBT) sensor with an intuitive companion mobile app.",
    tags: ["ESP32", "Low Power", "3D Modeling", "Altium Designer"],
    images: [
      { src: "assets/proj-vbt-device/PoC-Hardware-Design.png", caption: "PoC Hardware design." }
    ],
    link: ""
  },
  {
    title: "Buck-Boost DC-DC Converter with SEPIC configuration",
    category: "pcb",
    specs: "TL494 • PWM Feedback Control • 2-Layer Power PCB",
    description: "Designed and simulated a non-inverting SEPIC buck-boost DC-DC converter on a 2-layer Altium PCB using TL494 PWM feedback control, validated across buck (13V to 9V) and boost (9V to 12V) modes.",
    tags: ["LTSpice", "Altium Designer", "Power Electronics"],
    images: [
      { src: "assets/proj-sepic-pcb/SEPIC-converter-top-view.png", caption: "Top View of the PCB" },
      { src: "assets/proj-sepic-pcb/buck-mode.png", caption: "Buck operation, 13V in 9V out" },
      { src: "assets/proj-sepic-pcb/boost-mode.png", caption: "Boost operation, 9V in 12V out" }
    ],
    link: ""
  },
  {
    title: "Smart Home Automation Unit PCB with 4 Channels",
    category: "pcb",
    specs: "ESP32 • 4-layer Impedence controlled PCB • SSR",
    description: "Designed a 4-channel Wi-Fi smart home automation PCB powered by an ESP32, featuring two relay channels for high-power AC loads and two triac channels for dimmable and solid-state switching with remote scheduling.",
    tags: ["Altium Designer", "Impedence matching"],
    images: [
      { src: "assets/proj-home-automation/top-view.png", caption: "Top view" }
    ],
    link: ""
  }
];

// Fallback SVG circuit thumbnail when no photo path is provided
function getCircuitPlaceholder(category) {
  const isAcademic = Array.isArray(category)
    ? category.includes("academic")
    : category === "academic";
  const accent = isAcademic ? "#38bdf8" : "#10b981";

  return `
    <svg width="100%" height="100%" viewBox="0 0 400 185" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="185" fill="#0d1526"/>
      <g stroke="${accent}" stroke-width="1.5" stroke-opacity="0.35" fill="none">
        <path d="M 20 40 H 110 L 140 70 H 260 L 290 40 H 380"/>
        <path d="M 20 145 H 95 L 125 115 H 275 L 305 145 H 380"/>
        <path d="M 60 92 H 165 M 235 92 H 340"/>
        <rect x="165" y="62" width="70" height="60" rx="6" stroke-opacity="0.7" fill="#141e33"/>
        <circle cx="110" cy="40" r="3.5" fill="${accent}"/>
        <circle cx="290" cy="40" r="3.5" fill="${accent}"/>
        <circle cx="125" cy="115" r="3.5" fill="${accent}"/>
        <circle cx="275" cy="115" r="3.5" fill="${accent}"/>
      </g>
      <text x="200" y="97" text-anchor="middle" fill="${accent}" font-family="monospace" font-size="12">MCU / PCB</text>
    </svg>
  `;
}
const projectsGrid = document.getElementById("projectsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

function normalizeImages(project) {
  if (Array.isArray(project.images) && project.images.length) {
    return project.images.map(item =>
      typeof item === "string" ? { src: item, caption: project.title } : item
    );
  }
  if (project.image) {
    return [{ src: project.image, caption: project.title }];
  }
  return [];
}

function renderProjects(filter = "all") {
  const filtered = filter === "all"
    ? projectsData
    : projectsData.filter(item =>
      Array.isArray(item.category)
        ? item.category.includes(filter)
        : item.category === filter
    );

  document.getElementById("projectCount").textContent =
    `${filtered.length} ${filtered.length === 1 ? "project" : "projects"} shown`;

  projectsGrid.innerHTML = filtered.map(project => {
    const projectIndex = projectsData.indexOf(project);
    const gallery = normalizeImages(project);
    const hasImages = gallery.length > 0;

    const media = hasImages
      ? `<img src="${gallery[0].src}" alt="${project.title}" loading="lazy" />`
      : getCircuitPlaceholder(project.category);

    const badgeHtml = gallery.length > 1
      ? `<span class="media-badge">${gallery.length} photos</span>`
      : "";

    const linkHtml = project.link
      ? `<a href="${project.link}" class="project-link" target="_blank" rel="noopener">View Demo / Repo →</a>`
      : "";

    const tagsHtml = project.tags.map(t => `<span>${t}</span>`).join("");

    return `
      <article class="card project-card">
        <div class="project-thumb ${hasImages ? "has-gallery" : ""}" ${hasImages ? `data-project-index="${projectIndex}"` : ""}>
          ${media}
          ${badgeHtml}
        </div>
        <div class="project-body">
          <div class="project-specs">${project.specs}</div>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="project-tags">${tagsHtml}</div>
          ${linkHtml}
        </div>
      </article>
    `;
  }).join("");
}

// Filter button click handling
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(button => {
      const selected = button === btn;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    renderProjects(btn.dataset.filter);
  });
});

// Mobile navigation toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function setMenuOpen(open) {
  navLinks.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}

// Only collapse navigation when JavaScript is available.
navLinks.classList.add("enhanced");
menuToggle.classList.add("enhanced");
menuToggle.addEventListener("click", () => {
  setMenuOpen(!navLinks.classList.contains("open"));
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navLinks.classList.contains("open")) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

document.addEventListener("click", event => {
  if (!event.target.closest(".nav-content")) setMenuOpen(false);
});

window.matchMedia("(max-width: 720px)").addEventListener("change", () => setMenuOpen(false));

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => setMenuOpen(false));
});

// Dynamic copyright year & initial render
document.getElementById("year").textContent = new Date().getFullYear();
renderProjects();


// Smooth staggered scroll-reveal for cards & section headers
const revealTargets = document.querySelectorAll(
  '.section-header, .project-card, #services .card, .skill-box, .team-card, .contact-info, .contact-form'
);

revealTargets.forEach((el, index) => {
  el.classList.add('reveal');
  // Slight stagger for sibling cards in the same row
  const delay = (index % 3) * 80;
  el.style.transitionDelay = `${delay}ms`;
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealTargets.forEach((el) => revealObserver.observe(el));



// Lightbox Gallery
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbCaption = document.getElementById("lb-caption");
const lbPrev = document.querySelector(".lb-prev");
const lbNext = document.querySelector(".lb-next");
let activeGallery = [];
let currentSlide = 0;

function showSlide(index) {
  currentSlide = (index + activeGallery.length) % activeGallery.length;
  const item = activeGallery[currentSlide];
  lbImg.src = item.src;
  lbImg.alt = item.caption || "";
  lbCaption.textContent = `${currentSlide + 1} / ${activeGallery.length}${item.caption ? " — " + item.caption : ""}`;

  const showArrows = activeGallery.length > 1;
  lbPrev.style.display = showArrows ? "grid" : "none";
  lbNext.style.display = showArrows ? "grid" : "none";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

// Event delegation so it keeps working after filtering projects
projectsGrid.addEventListener("click", (e) => {
  const thumb = e.target.closest(".project-thumb.has-gallery");
  if (!thumb) return;
  const project = projectsData[Number(thumb.dataset.projectIndex)];
  activeGallery = normalizeImages(project);
  if (!activeGallery.length) return;
  showSlide(0);
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
});

document.querySelector(".lb-close").addEventListener("click", closeLightbox);
lbPrev.addEventListener("click", () => showSlide(currentSlide - 1));
lbNext.addEventListener("click", () => showSlide(currentSlide + 1));
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft" && activeGallery.length > 1) showSlide(currentSlide - 1);
  if (e.key === "ArrowRight" && activeGallery.length > 1) showSlide(currentSlide + 1);
});