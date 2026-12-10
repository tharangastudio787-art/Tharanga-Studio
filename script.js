const STORAGE_KEY = "tharanga_studio_master_v3";

const FONT_MAP = {
  system: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  poppins: '"Poppins", system-ui, sans-serif',
  inter: '"Inter", system-ui, sans-serif',
  montserrat: '"Montserrat", system-ui, sans-serif',
  noto_sinhala: '"Noto Sans Sinhala", system-ui, sans-serif',
  gemunu_sinhala: '"Gemunu Libre", "Noto Sans Sinhala", sans-serif'
};

const DEFAULT_CONFIG = {
  colors: {
    bg: "#0b0b0c",
    surface: "#141416",
    text: "#f5f5f7",
    muted: "#a1a1aa",
    primary: "#dc2626",
    accent: "#ef4444",
    buttonBg: "#dc2626",
    buttonText: "#ffffff",
    footerBg: "#070708"
  },
  textFont: {
    pageTitle: "Tharanga Studio | Creative Printing & Framing",
    logoMain: "THARANGA",
    logoAccent: "STUDIO",
    heroHeading: "කලාත්මක උසස් නිමාවකින් යුත් කල්පවතින ඡායාරූප සඳහා",
    heroSubtitle: "UV DT Print • Sublimation Print • Photo Frames • Light Frames",
    heroButtonText: "අපගේ සේවාවන්",
    whatsapp: "94705537057",
    phoneDisplay: "070 553 7057",
    phoneRaw: "0705537057",
    copyright: "© 2026 Tharanga Studio. All Rights Reserved.",
    footerTagline: "ඔබේ ඕනෑම ඇණවුමක් සඳහා අපව සම්බන්ධ කරගන්න",
    developerCredit: "Developed by Savindu lakshan",

    bodyFont: "noto_sinhala",
    headingFont: "noto_sinhala",

    logoSize: 20,
    logoColor: "#f5f5f7",
    logoAccentColor: "#ef4444",

    heroTitleSize: 48,
    heroTitleColor: "#ffffff",

    heroSubSize: 18,
    heroSubColor: "#d4d4d8",

    sectionTitleSize: 32,
    sectionTitleColor: "#f5f5f7",

    cardTitleSize: 18,
    cardTitleColor: "#ef4444",

    cardDescSize: 15,
    cardDescColor: "#a1a1aa",

    footerSize: 14,
    footerColor: "#a1a1aa"
  },
  images: {
    backgroundPhoto:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1600&q=80",
    overlayOpacity: 0.65,
    serviceItems: [
      {
        id: "srv-1",
        title: "UV DT Print",
        description: "උසස් තත්ත්වයේ කල්පවතින UV DT මුද්‍රණ සේවාව.",
        image:
          "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=900&q=80"
      },
      {
        id: "srv-2",
        title: "Photo & Light Frames",
        description: "නවීන ඡායාරූප රාමු සහ ආලෝක රාමු නිර්මාණ.",
        image:
          "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=900&q=80"
      }
    ],
    galleryItems: [
      {
        id: "gal-1",
        mediaType: "image",
        title: "Studio Highlight Photo",
        description: "අපගේ ස්ටුඩියෝ ඡායාරූප එකතුව.",
        src:
          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80"
      }
    ]
  },
  adminPanel: {
    title: "THARANGA STUDIO ADMIN PANEL",
    username: "tharanga",
    passwordHash: null,
    plainFallback: "2026",
    bgColor: "#0a0a0b",
    cardColor: "#141416",
    accentColor: "#dc2626",
    textColor: "#f5f5f7"
  }
};

async function sha256(str) {
  const bytes = new TextEncoder().encode(String(str));
  const buf = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function deepMerge(target, source) {
  const out = Array.isArray(target) ? [...target] : { ...target };
  if (!source || typeof source !== "object") return out;
  for (const k of Object.keys(source)) {
    const v = source[k];
    if (Array.isArray(v)) {
      out[k] = v.map((item) => (item && typeof item === "object" ? { ...item } : item));
    } else if (v && typeof v === "object") {
      out[k] = deepMerge(target[k] || {}, v);
    } else if (v !== undefined) {
      out[k] = v;
    }
  }
  return out;
}

function loadConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return deepMerge({}, DEFAULT_CONFIG);
    return deepMerge(DEFAULT_CONFIG, JSON.parse(raw));
  } catch {
    return deepMerge({}, DEFAULT_CONFIG);
  }
}

function saveConfig(cfg) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
  window.dispatchEvent(new CustomEvent("tharangaConfigUpdated", { detail: cfg }));
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getYouTubeEmbedUrl(url) {
  if (!url) return null;
  const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]{6,})/);
  if (watchMatch) return `https://www.youtube.com/embed/${watchMatch[1]}`;
  const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]{6,})/);
  if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`;
  return null;
}

function renderMediaElement(item) {
  const src = item.src || item.image || "";
  const title = escapeHtml(item.title || "");
  const isVideo =
    item.mediaType === "video" ||
    src.startsWith("data:video/") ||
    /\.(mp4|webm|ogg)(\?|$)/i.test(src) ||
    /youtube\.com|youtu\.be/i.test(src);

  if (isVideo) {
    const yt = getYouTubeEmbedUrl(src);
    if (yt) {
      return `<iframe src="${escapeHtml(yt)}" title="${title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    }
    return `<video src="${escapeHtml(src)}" controls playsinline preload="metadata"></video>`;
  }

  return `<img src="${escapeHtml(src)}" alt="${title}" loading="lazy" />`;
}

function applyWebsiteConfig(cfg) {
  const data = cfg || loadConfig();
  const root = document.documentElement;
  const c = data.colors || DEFAULT_CONFIG.colors;
  const tf = data.textFont || DEFAULT_CONFIG.textFont;
  const img = data.images || DEFAULT_CONFIG.images;

  root.style.setProperty("--bg", c.bg);
  root.style.setProperty("--surface", c.surface);
  root.style.setProperty("--text", c.text);
  root.style.setProperty("--muted", c.muted);
  root.style.setProperty("--primary", c.primary);
  root.style.setProperty("--accent", c.accent);
  root.style.setProperty("--button-bg", c.buttonBg);
  root.style.setProperty("--button-text", c.buttonText);
  root.style.setProperty("--footer-bg", c.footerBg);

  const alpha = Math.min(0.95, Math.max(0.05, Number(img.overlayOpacity ?? 0.65)));
  root.style.setProperty("--hero-overlay", `rgba(7, 7, 9, ${alpha})`);
  root.style.setProperty("--font-body", FONT_MAP[tf.bodyFont] || FONT_MAP.system);
  root.style.setProperty("--font-heading", FONT_MAP[tf.headingFont] || FONT_MAP.system);

  // Per-element size & color
  root.style.setProperty("--sz-logo", `${Number(tf.logoSize) || 20}px`);
  root.style.setProperty("--col-logo", tf.logoColor || "#f5f5f7");
  root.style.setProperty("--col-logo-accent", tf.logoAccentColor || "#ef4444");

  root.style.setProperty("--sz-hero-title", `${Number(tf.heroTitleSize) || 48}px`);
  root.style.setProperty("--col-hero-title", tf.heroTitleColor || "#ffffff");

  root.style.setProperty("--sz-hero-sub", `${Number(tf.heroSubSize) || 18}px`);
  root.style.setProperty("--col-hero-sub", tf.heroSubColor || "#d4d4d8");

  root.style.setProperty("--sz-section-title", `${Number(tf.sectionTitleSize) || 32}px`);
  root.style.setProperty("--col-section-title", tf.sectionTitleColor || "#f5f5f7");

  root.style.setProperty("--sz-card-title", `${Number(tf.cardTitleSize) || 18}px`);
  root.style.setProperty("--col-card-title", tf.cardTitleColor || "#ef4444");

  root.style.setProperty("--sz-card-desc", `${Number(tf.cardDescSize) || 15}px`);
  root.style.setProperty("--col-card-desc", tf.cardDescColor || "#a1a1aa");

  root.style.setProperty("--sz-footer", `${Number(tf.footerSize) || 14}px`);
  root.style.setProperty("--col-footer", tf.footerColor || "#a1a1aa");

  document.title = tf.pageTitle || "Tharanga Studio";

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val ?? "";
  };

  setText("logo-main", tf.logoMain);
  setText("logo-accent", tf.logoAccent);
  setText("hero-heading", tf.heroHeading);
  setText("hero-subtitle", tf.heroSubtitle);
  setText("hero-btn-text", tf.heroButtonText);
  setText("phone-display", tf.phoneDisplay);
  setText("whatsapp-display", tf.whatsapp);
  setText("copyright-text", tf.copyright);
  setText("footer-tagline", tf.footerTagline);
  setText("developer-credit", tf.developerCredit);

  const telLink = document.getElementById("phone-link");
  if (telLink && tf.phoneRaw) telLink.href = `tel:${tf.phoneRaw}`;

  const waLink = document.getElementById("whatsapp-link");
  if (waLink && tf.whatsapp) waLink.href = `https://wa.me/${tf.whatsapp.replace(/\D/g, "")}`;

  const heroSec = document.getElementById("hero-section");
  if (heroSec) {
    heroSec.style.backgroundImage = img.backgroundPhoto
      ? `url("${img.backgroundPhoto.replaceAll('"', "%22")}")`
      : "none";
  }

  // Services with per-service photo & introduction
  const srvGrid = document.getElementById("services-grid");
  if (srvGrid) {
    const services = Array.isArray(img.serviceItems) ? img.serviceItems : [];
    srvGrid.innerHTML = services
      .map(
        (srv) => `
      <article class="card">
        <img src="${escapeHtml(srv.image || "")}" alt="${escapeHtml(srv.title || "")}" loading="lazy" />
        <div class="card-body">
          <h3 class="card-title">${escapeHtml(srv.title || "")}</h3>
          <p class="card-desc">${escapeHtml(srv.description || "")}</p>
        </div>
      </article>`
      )
      .join("");
  }

  // Gallery with unlimited photos & videos + introduction
  const galGrid = document.getElementById("gallery-grid");
  if (galGrid) {
    const gallery = Array.isArray(img.galleryItems) ? img.galleryItems : [];
    galGrid.innerHTML = gallery
      .map(
        (item) => `
      <article class="card">
        ${renderMediaElement(item)}
        <div class="card-body">
          <h3 class="card-title">${escapeHtml(item.title || "")}</h3>
          <p class="card-desc">${escapeHtml(item.description || "")}</p>
        </div>
      </article>`
      )
      .join("");
  }
}

if (document.getElementById("hero-section") || document.getElementById("services-grid")) {
  document.addEventListener("DOMContentLoaded", () => applyWebsiteConfig(loadConfig()));
  window.addEventListener("storage", () => applyWebsiteConfig(loadConfig()));
  window.addEventListener("tharangaConfigUpdated", (e) => applyWebsiteConfig(e.detail));
}