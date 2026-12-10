const STORAGE_KEY = "tharanga_studio_firebase_cache_v1";
const DB_PATH = "tharangaStudioConfig/v1";

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyA4dKN0SFiEUqm_e0EufbdQCgokdgy9Uwk",
  authDomain: "tharanga-studio-f0cfe.firebaseapp.com",
  databaseURL: "https://tharanga-studio-f0cfe-default-rtdb.firebaseio.com",
  projectId: "tharanga-studio-f0cfe",
  storageBucket: "tharanga-studio-f0cfe.firebasestorage.app",
  messagingSenderId: "593825200564",
  appId: "1:593825200564:web:637237eed566e5c2339ae1",
  measurementId: "G-61RJ1V68PB"
};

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
    bg: "#09090b",
    surface: "#141417",
    text: "#f4f4f6",
    muted: "#a1a1aa",
    primary: "#dc2626",
    accent: "#ef4444",
    buttonBg: "#dc2626",
    buttonText: "#ffffff",
    footerBg: "#060608"
  },
  textFont: {
    pageTitle: "Tharanga Studio | Creative Printing & Framing",
    logoMain: "THARANGA",
    logoAccent: "STUDIO",
    heroLine1: "කලාත්මක උසස් නිමාවකින් යුත්",
    heroLine2: "කල්පවතින ඡායාරූප සහ මුද්‍රණ සේවාව",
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
    logoColor: "#f4f4f6",
    logoAccentColor: "#ef4444",

    heroTitleSize: 44,
    heroTitleColor: "#ffffff",

    heroSubSize: 17,
    heroSubColor: "#d4d4d8",

    sectionTitleSize: 30,
    sectionTitleColor: "#f4f4f6",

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
    overlayOpacity: 0.72,
    serviceItems: [
      {
        id: "srv-1",
        title: "UV DT Print",
        description: "ඕනෑම surface එකකට ගැළපෙන උසස් තත්ත්වයේ කල්පවතින UV DT මුද්‍රණ සේවාව.",
        image:
          "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=900&q=80"
      },
      {
        id: "srv-2",
        title: "Photo & Light Frames",
        description: "නවීන පෙනුමැති ඡායාරූප රාමු සහ ආලෝක රාමු නිර්මාණ එකතුව.",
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
    bgColor: "#09090b",
    cardColor: "#141417",
    accentColor: "#dc2626",
    textColor: "#f4f4f6"
  }
};

function cloneData(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function normalizeList(val) {
  if (!val) return [];
  if (Array.isArray(val)) return val.filter(Boolean);
  if (typeof val === "object") return Object.values(val).filter(Boolean);
  return [];
}

function normalizeConfig(parsed) {
  const base = cloneData(DEFAULT_CONFIG);
  if (!parsed || typeof parsed !== "object") return base;

  const merged = {
    colors: { ...base.colors, ...(parsed.colors || {}) },
    textFont: { ...base.textFont, ...(parsed.textFont || {}) },
    images: {
      ...base.images,
      ...(parsed.images || {}),
      serviceItems:
        parsed.images && "serviceItems" in parsed.images
          ? normalizeList(parsed.images.serviceItems)
          : base.images.serviceItems,
      galleryItems:
        parsed.images && "galleryItems" in parsed.images
          ? normalizeList(parsed.images.galleryItems)
          : base.images.galleryItems
    },
    adminPanel: { ...base.adminPanel, ...(parsed.adminPanel || {}) }
  };

  if (!parsed.textFont?.heroLine1 && parsed.textFont?.heroHeading) {
    merged.textFont.heroLine1 = parsed.textFont.heroHeading;
    merged.textFont.heroLine2 = "";
  }

  return merged;
}

function ensureFirebaseRef() {
  if (!window.firebase || !FIREBASE_CONFIG.databaseURL) return null;
  if (!window.firebase.apps.length) {
    window.firebase.initializeApp(FIREBASE_CONFIG);
  }
  return window.firebase.database().ref(DB_PATH);
}

async function sha256(str) {
  const bytes = new TextEncoder().encode(String(str));
  const buf = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function loadCachedConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? normalizeConfig(JSON.parse(raw)) : cloneData(DEFAULT_CONFIG);
  } catch {
    return cloneData(DEFAULT_CONFIG);
  }
}

function cacheLocalConfig(cfg) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
  } catch {
    // Ignore local quota limits when Firebase is used
  }
}

async function fetchConfigFromFirebase() {
  const ref = ensureFirebaseRef();
  if (!ref) return loadCachedConfig();
  const snap = await ref.once("value");
  const val = snap.val();
  if (!val) {
    const def = cloneData(DEFAULT_CONFIG);
    await ref.set(def);
    cacheLocalConfig(def);
    return def;
  }
  const normalized = normalizeConfig(val);
  cacheLocalConfig(normalized);
  return normalized;
}

async function saveConfigToFirebase(cfg) {
  const normalized = normalizeConfig(cfg);
  cacheLocalConfig(normalized);
  window.dispatchEvent(new CustomEvent("tharangaConfigUpdated", { detail: normalized }));

  const ref = ensureFirebaseRef();
  if (!ref) {
    throw new Error("Firebase SDK not loaded");
  }
  await ref.set(normalized);
  return normalized;
}

function subscribeConfigUpdates(onUpdate) {
  const ref = ensureFirebaseRef();
  if (!ref) return;
  ref.on("value", (snap) => {
    const val = snap.val();
    if (!val) return;
    const normalized = normalizeConfig(val);
    cacheLocalConfig(normalized);
    onUpdate(normalized);
  });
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
  const data = normalizeConfig(cfg);
  const root = document.documentElement;
  const c = data.colors;
  const tf = data.textFont;
  const img = data.images;

  root.style.setProperty("--bg", c.bg);
  root.style.setProperty("--surface", c.surface);
  root.style.setProperty("--text", c.text);
  root.style.setProperty("--muted", c.muted);
  root.style.setProperty("--primary", c.primary);
  root.style.setProperty("--accent", c.accent);
  root.style.setProperty("--button-bg", c.buttonBg);
  root.style.setProperty("--button-text", c.buttonText);
  root.style.setProperty("--footer-bg", c.footerBg);

  const alpha = Math.min(0.95, Math.max(0.05, Number(img.overlayOpacity ?? 0.72)));
  root.style.setProperty("--hero-overlay", `rgba(6, 6, 8, ${alpha})`);
  root.style.setProperty("--font-body", FONT_MAP[tf.bodyFont] || FONT_MAP.system);
  root.style.setProperty("--font-heading", FONT_MAP[tf.headingFont] || FONT_MAP.system);

  root.style.setProperty("--sz-logo", `${Number(tf.logoSize) || 20}px`);
  root.style.setProperty("--col-logo", tf.logoColor || "#f4f4f6");
  root.style.setProperty("--col-logo-accent", tf.logoAccentColor || "#ef4444");

  root.style.setProperty("--sz-hero-title", `${Number(tf.heroTitleSize) || 44}px`);
  root.style.setProperty("--col-hero-title", tf.heroTitleColor || "#ffffff");

  root.style.setProperty("--sz-hero-sub", `${Number(tf.heroSubSize) || 17}px`);
  root.style.setProperty("--col-hero-sub", tf.heroSubColor || "#d4d4d8");

  root.style.setProperty("--sz-section-title", `${Number(tf.sectionTitleSize) || 30}px`);
  root.style.setProperty("--col-section-title", tf.sectionTitleColor || "#f4f4f6");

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
  setText("hero-line-1", tf.heroLine1);
  setText("hero-line-2", tf.heroLine2);
  setText("hero-subtitle", tf.heroSubtitle);
  setText("hero-btn-text", tf.heroButtonText);
  setText("phone-display", tf.phoneDisplay);
  setText("whatsapp-display", tf.whatsapp);
  setText("copyright-text", tf.copyright);
  setText("footer-tagline", tf.footerTagline);
  setText("developer-credit", tf.developerCredit);

  const l2El = document.getElementById("hero-line-2");
  if (l2El) l2El.classList.toggle("hidden", !(tf.heroLine2 || "").trim());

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

  const srvGrid = document.getElementById("services-grid");
  if (srvGrid) {
    srvGrid.innerHTML = img.serviceItems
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

  const galGrid = document.getElementById("gallery-grid");
  if (galGrid) {
    galGrid.innerHTML = img.galleryItems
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
  document.addEventListener("DOMContentLoaded", async () => {
    applyWebsiteConfig(loadCachedConfig());
    try {
      const remote = await fetchConfigFromFirebase();
      applyWebsiteConfig(remote);
      subscribeConfigUpdates((updated) => applyWebsiteConfig(updated));
    } catch (err) {
      console.warn("Firebase sync error:", err);
    }
  });
  window.addEventListener("tharangaConfigUpdated", (e) => applyWebsiteConfig(e.detail));
}