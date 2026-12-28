// =========================================================================
// EDIT YOUR PROJECTS HERE
// Categories: "embedded", "pcb", or "academic"
// Leave image: "" to use the built-in circuit graphic, or set "assets/my-board.jpg"
// =========================================================================
const projectsData = [
  {
    title: "3-Phase Smart Energy & Power Quality Meter",
    category: "pcb",
    specs: "ESP32-S3 • ATM90E36 • 4-Layer KiCad PCB",
    description: "Designed an isolated 4-layer energy monitoring PCB with real-time RMS voltage/current logging, harmonic analysis, and MQTT cloud telemetry.",
    tags: ["KiCad", "ESP32", "SPI", "MQTT", "Power Electronics"],
    image: "",
    link: "" // Optional: add GitHub repo or YouTube demo link here
  },
  {
    title: "Autonomous Obstacle-Avoiding AMR Robot",
    category: "embedded",
    specs: "STM32F4 • FreeRTOS • PID Motor Control",
    description: "Developed multi-tasking FreeRTOS firmware integrating wheel encoders, IMU sensor fusion, ultrasonic/ToF arrays, and closed-loop PID speed control.",
    tags: ["STM32", "Embedded C", "FreeRTOS", "I2C / PWM"],
    image: "",
    link: ""
  },
  {
    title: "MPPT Solar Charge Controller Simulation & Prototype",
    category: "academic",
    specs: "MATLAB/Simulink • Proteus • Buck Converter",
    description: "Modeled a Perturb-and-Observe MPPT algorithm in Simulink, verified MOSFET gate-drive stages in Proteus, and built a 12V/10A bench prototype with documentation.",
    tags: ["MATLAB", "Simulink", "Proteus", "ATmega328P"],
    image: "",
    link: ""
  },
  {
    title: "Ultra-Low-Power LoRaWAN Soil & Weather Node",
    category: "embedded",
    specs: "STM32L0 • SX1276 LoRa • 18 µA Deep Sleep",
    description: "Battery-powered agricultural telemetry node reading RS485 soil probes and transmitting packets over 4 km to a gateway with multi-year battery life.",
    tags: ["LoRaWAN", "Low Power", "RS485 Modbus", "Altium"],
    image: "",
    link: ""
  },
  {
    title: "CAN-Bus EV Battery Telemetry Display Unit",
    category: "pcb",
    specs: "STM32G0 • TJA1051 CAN • 2-Layer Automotive PCB",
    description: "Compact dashboard module that decodes BMS CAN frames (state-of-charge, cell temperatures, pack current) onto an industrial OLED interface.",
    tags: ["CAN Bus", "Altium Designer", "STM32", "Automotive"],
    image: "",
    link: ""
  },
  {
    title: "FPGA Traffic & Elevator State-Machine Controller",
    category: "academic",
    specs: "Verilog HDL • ModelSim • Xilinx Artix-7",
    description: "Implemented synchronous finite-state machines in Verilog with full testbench timing waveforms, synthesis constraints, and lab report schematics.",
    tags: ["Verilog", "FPGA", "ModelSim", "Digital Design"],
    image: "",
    link: ""
  }
];

// Fallback SVG circuit thumbnail when no photo path is provided
function getCircuitPlaceholder(category) {
  const accent = category === "academic" ? "#38bdf8" : "#10b981";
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

function renderProjects(filter = "all") {
  const filtered = filter === "all"
    ? projectsData
    : projectsData.filter(item => item.category === filter);

  document.getElementById("projectCount").textContent = `${filtered.length} ${filtered.length === 1 ? "project" : "projects"} shown`;

  projectsGrid.innerHTML = filtered.map(project => {
    const media = project.image
      ? `<img src="${project.image}" alt="${project.title}" loading="lazy" />`
      : getCircuitPlaceholder(project.category);

    const linkHtml = project.link
      ? `<a href="${project.link}" class="project-link" target="_blank" rel="noopener">View Demo / Repo →</a>`
      : "";

    const tagsHtml = project.tags.map(t => `<span>${t}</span>`).join("");

    return `
      <article class="card project-card">
        <div class="project-thumb">${media}</div>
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
