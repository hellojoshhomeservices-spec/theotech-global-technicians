/* Theotech Global Technicians | Interactions */
const WHATSAPP_NUMBER = "27695506804";

const projectImages = [
  { src: "assets/images/hybrid-solar-installation-sunsynk-inverter-dual-batteries-pretoria-east-theotech-global-technicians.webp", title: "Sunsynk Hybrid Solar & Dual Battery Installation in Pretoria East" },
  { src: "assets/images/hybrid-solar-installation-inverter-dyness-lithium-batteries-midrand-theotech-global-technicians.webp", title: "Hybrid Solar & Dyness Lithium Battery Installation in Midrand" },
  { src: "assets/images/residential-hybrid-solar-system-sunsynk-inverter-black-batteries-irene-theotech-global-technicians.webp", title: "Home Sunsynk Hybrid Solar Installation in Irene" },
  { src: "assets/images/load-shedding-backup-solar-installation-dyness-batteries-olifantsfontein-theotech-global-technicians.webp", title: "Load-Shedding Backup Solar & Dyness Battery Installation in Olifantsfontein" },
  { src: "assets/images/solar-panel-supply-monocrystalline-pv-modules-centurion-theotech-global-technicians.webp", title: "Monocrystalline Solar Panel Supply in Centurion" },
  { src: "assets/images/commercial-solar-panel-supply-bulk-pv-modules-pretoria-theotech-global-technicians.webp", title: "Bulk Commercial Solar Panel Supply in Pretoria" },
  { src: "assets/images/rooftop-solar-panel-installation-tiled-roof-garsfontein-theotech-global-technicians.webp", title: "Tiled Roof Solar Panel Installation in Garsfontein" },
  { src: "assets/images/home-backup-power-installation-inverter-lifepo4-battery-eldoraigne-theotech-global-technicians.webp", title: "Home Backup Power & LiFePO4 Battery Installation in Eldoraigne" },
  { src: "assets/images/solar-panel-mounting-clamp-installation-tiled-roof-moreleta-park-theotech-global-technicians.webp", title: "Tiled Roof Solar Panel Mounting Installation in Moreleta Park" },
  { src: "assets/images/residential-backup-solar-installation-sunmagic-hoselect-battery-pretoria-theotech-global-technicians.webp", title: "Home Backup Solar & Sunmagic Inverter Installation in Pretoria" },
  { src: "assets/images/hybrid-solar-installation-solarhome-inverter-dual-lithium-batteries-faerie-glen-theotech-global-technicians.webp", title: "SolarHome Hybrid Inverter & Dual Battery Installation in Faerie Glen" },
  { src: "assets/images/inverter-battery-backup-installation-mecer-inverter-midrand-theotech-global-technicians.webp", title: "Mecer Inverter & Battery Backup Installation in Midrand" },
  { src: "assets/images/hybrid-solar-system-installation-sunsynk-inverter-lithium-bank-silver-lakes-theotech-global-technicians.webp", title: "Sunsynk Hybrid Solar & Lithium Battery Installation in Silver Lakes" },
  { src: "assets/images/solar-inverter-supply-ecco-3-5kw-mppt-inverter-centurion-theotech-global-technicians.webp", title: "Ecco 3.5kW Solar Inverter Supply in Centurion" },
  { src: "assets/images/solar-borehole-pump-installation-submersible-dc-pump-kit-olifantsfontein-theotech-global-technicians.webp", title: "Solar Borehole Pump Installation in Olifantsfontein" },
  { src: "assets/images/lithium-battery-storage-green-deer-lifepo4-battery-pretoria-theotech-global-technicians.webp", title: "Green Deer LiFePO4 Lithium Battery Storage in Pretoria" },
  { src: "assets/images/residential-commercial-solar-panels-pv-installation-highveld-theotech-global-technicians.webp", title: "Home & Business Solar Panel Installation in Highveld" },
  { src: "assets/images/canadian-solar-panels-supply-tier-1-pv-modules-centurion-theotech-global-technicians.webp", title: "Canadian Solar Panel Supply in Centurion" },
  { src: "assets/images/solar-inverter-supply-must-pro-hybrid-inverter-pretoria-east-theotech-global-technicians.webp", title: "MUST Pro Hybrid Solar Inverter Supply in Pretoria East" },
  { src: "assets/images/victron-hybrid-solar-installation-freedom-won-battery-irene-theotech-global-technicians.webp", title: "Victron Hybrid Solar & Freedom Won Battery Installation in Irene" },
  { src: "assets/images/portable-dc-solar-battery-backup-kit-12v-usb-midrand-theotech-global-technicians.webp", title: "Portable 12V Solar Battery Backup Kit in Midrand" },
  { src: "assets/images/portable-solar-power-bank-load-shedding-device-charging-olifantsfontein-theotech-global-technicians.webp", title: "Portable Load-Shedding Solar Power Bank in Olifantsfontein" },
  { src: "assets/images/hybrid-solar-installation-must-inverter-dyness-battery-garsfontein-theotech-global-technicians.webp", title: "MUST Hybrid Solar & Dyness Battery Installation in Garsfontein" },
  { src: "assets/images/home-backup-solar-installation-kingstar-inverter-esener-battery-rooihuiskraal-theotech-global-technicians.webp", title: "Kingstar Inverter & Esener Battery Backup Installation in Rooihuiskraal" },
  { src: "assets/images/rooftop-solar-panel-array-installation-terracotta-tiled-roof-kyalami-theotech-global-technicians.webp", title: "Tiled Roof Solar Panel Installation in Kyalami" },
  { src: "assets/images/residential-solar-panel-installation-tiled-roof-technician-eldoraigne-theotech-global-technicians.webp", title: "Home Rooftop Solar Panel Installation in Eldoraigne" },
  { src: "assets/images/corrugated-metal-roof-solar-installation-pv-array-waterfall-theotech-global-technicians.webp", title: "Corrugated Roof Solar Panel Installation in Waterfall" },
  { src: "assets/images/residential-rooftop-solar-installation-corrugated-roof-centurion-theotech-global-technicians.webp", title: "Home Solar Panel Installation on Corrugated Roof in Centurion" },
  { src: "assets/images/commercial-three-phase-hybrid-solar-deye-inverters-hubble-batteries-pretoria-east-theotech-global-technicians.webp", title: "Commercial Three-Phase Deye Solar & Hubble Battery Installation in Pretoria East" },
  { src: "assets/images/commercial-industrial-battery-storage-rack-deye-lithium-bank-midrand-theotech-global-technicians.webp", title: "Commercial Deye Lithium Battery Storage in Midrand" },
  { src: "assets/images/load-shedding-backup-solar-system-sunmagic-inverter-lifepo4-battery-pretoria-theotech-global-technicians.webp", title: "Load-Shedding Backup Sunmagic Inverter & LiFePO4 Battery System in Pretoria" },
  { src: "assets/images/hybrid-solar-installation-luxpower-inverter-volta-lithium-battery-olifantsfontein-theotech-global-technicians.webp", title: "Luxpower Hybrid Solar & Volta Lithium Battery Installation in Olifantsfontein" },
  { src: "assets/images/klip-lok-roof-solar-panel-installation-modern-home-irene-theotech-global-technicians.webp", title: "Klip-Lok Roof Solar Panel Installation in Irene" }
];

let activeGalleryColumns = 0;

function getVisibleColumnCount(columns) {
  return columns.filter((col) => window.getComputedStyle(col).display !== "none").length;
}

function buildGallery() {
  const columns = [...document.querySelectorAll(".gallery-column")];
  if (!columns.length) return;

  const visibleCount = getVisibleColumnCount(columns) || 3;
  if (visibleCount === activeGalleryColumns) return;
  activeGalleryColumns = visibleCount;

  const groups = Array.from({ length: visibleCount }, () => []);
  projectImages.forEach((project, index) => {
    groups[index % visibleCount].push(project);
  });

  columns.forEach((column, index) => {
    column.replaceChildren();
    if (index >= visibleCount) return;

    const makeCard = (project, isDuplicate) => {
      const card = document.createElement("figure");
      card.className = "gallery-item";
      if (isDuplicate) card.setAttribute("aria-hidden", "true");

      const img = document.createElement("img");
      img.src = project.src;
      img.alt = isDuplicate ? "" : project.title;
      img.loading = "lazy";
      img.decoding = "async";
      img.width = 720;
      img.height = 480;

      const caption = document.createElement("figcaption");
      caption.className = "gallery-caption";
      caption.textContent = project.title;

      card.append(img, caption);
      return card;
    };

    const firstRun = groups[index].map((project) => makeCard(project, false));
    const secondRun = groups[index].map((project) => makeCard(project, true));
    [...firstRun, ...secondRun].forEach((card) => column.appendChild(card));
  });
}

function setupNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  if (!toggle || !nav) return;

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    nav.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
    buildGallery();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

function setupServiceLinks() {
  const serviceSelect = document.getElementById("service-select");
  if (!serviceSelect) return;

  document.querySelectorAll(".service-card a[data-service]").forEach((link) => {
    link.addEventListener("click", () => {
      const targetService = link.getAttribute("data-service");
      if (!targetService) return;
      const hasOption = [...serviceSelect.options].some((opt) => opt.value === targetService || opt.text === targetService);
      if (hasOption) {
        serviceSelect.value = targetService;
      }
    });
  });
}

function setupEnquiryForm() {
  const form = document.getElementById("enquiry-form");
  const status = document.getElementById("form-status");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const values = new FormData(form);
    const message = [
      "Hello Theotech Global Technicians, I would like to make an enquiry.",
      "",
      `Name: ${values.get("name")}`,
      `Contact number: ${values.get("phone")}`,
      `Property type: ${values.get("property")}`,
      `Area or suburb: ${values.get("area")}`,
      `Service required: ${values.get("service")}`,
      "",
      "Project details:",
      values.get("details")
    ].join("\n");

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    const opened = window.open(whatsappUrl, "_blank");

    if (opened) {
      opened.opener = null;
      status.textContent = "WhatsApp has opened with your enquiry. Review the message and press Send to contact Theotech Global Technicians.";
    } else {
      status.textContent = "Your enquiry is ready. ";
      const fallbackLink = document.createElement("a");
      fallbackLink.href = whatsappUrl;
      fallbackLink.target = "_blank";
      fallbackLink.rel = "noopener noreferrer";
      fallbackLink.textContent = "Open your prepared WhatsApp message";
      status.appendChild(fallbackLink);
    }
  });
}

function setCurrentYear() {
  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();
}

function setupBackToTop() {
  document.querySelectorAll('a[href="#top"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  buildGallery();
  setupNavigation();
  setupServiceLinks();
  setupEnquiryForm();
  setupBackToTop();
  setCurrentYear();
});
