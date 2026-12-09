const STORAGE_KEY = "tharanga_studio_site_config_v1";

const DEFAULT_CONFIG = {
  site: {
    brandName: "Tharanga Studio",
    tagline: "Professional Photography & Creative Studio",
    heroBadge: "Studio Showcase",
    heroTitle: "Capture Every Moment With Timeless Quality",
    heroSubtitle:
      "Portraits, studio sessions, events, and creative visuals crafted with care.",
    heroCtaText: "Explore Work",
    heroCtaSecondary: "Contact Us",
    heroImage:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1600&q=80",
    overlayOpacity: 0.68,
    aboutTitle: "About Tharanga Studio",
    aboutText:
      "We deliver clean, expressive photography and studio creative work tailored to every client.",
    phone: "",
    whatsapp: "",
    email: "",
    location: "Sri Lanka",
    footerText: "© 2026 Tharanga Studio. All rights reserved.",
    developerCredit: "Developed by Savindu lakshan",
    sections: {
      hero: true,
      gallery: true,
      about: true,
      contact: true,
      footer: true
    }
  },
  theme: {
    bg: "#0b0f17",
    surface: "#131a26",
    text: "#f3f6fb",
    muted: "#9aa6bc",
    primary: "#3b82f6",
    accent: "#f59e0b",
    buttonBg: "#2563eb",
    buttonText: "#ffffff",
    footerBg: "#070a10"
  },
  admin: {
    username: "tharanga",
    passwordHash: null, // hashed on first use if default "2026" is used
    plainFallback: "2026",
    panelTitle: "Tharanga Studio — Master Control Panel",
    panelSubtitle: "Control colors, hero photo, gallery & introductions, sections, and admin settings",
    accentColor: "#3b82f6",
    bgColor: "#0b0f17",
    cardColor: "#131a26"
  },
  photos: [
    {
      id: "photo-1",
      title: "Studio Portrait Session",
      description: "Clean lighting and natural tones captured in our studio setup.",
      image:
        "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: "photo-2",
      title: "Creative Editorial Frame",
      description: "Thoughtful composition and color balance for memorable visuals.",
      image:
        "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1000&q=80"
    }
  ]
};

async function hashText(str) {
  const data = new TextEncoder().encode(String(str));
  const buf = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function deepMerge(target, source) {
  const out = Array.isArray(target) ? [...target] : { ...target };
  if (!source || typeof source !== "object") return out;

  for (const key of Object.keys(source)) {
    const val = source[key];
    if (Array.isArray(val)) {
      out[key] = val.map((item) =>
        item && typeof item === "object" ? { ...item } : item
      );
    } else if (val && typeof val === "object") {
      out[key] = deepMerge(target[key] || {}, val);
    } else if (val !== undefined) {
      out[key] = val;
    }
  }
  return out;
}

function loadConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return deepMerge({}, DEFAULT_CONFIG);
    const parsed = JSON.parse(raw);
    return deepMerge(DEFAULT_CONFIG, parsed);
  } catch (err) {
    console.error("Failed to load config:", err);
    return deepMerge({}, DEFAULT_CONFIG);
  }
}

function saveConfig(cfg) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
  window.dispatchEvent(new CustomEvent("studioConfigUpdated", { detail: cfg }));
}

function applyThemeToDocument(theme, heroOverlayOpacity = 0.68) {
  const root = document.documentElement;
  if (!theme) return;
  root.style.setProperty("--bg", theme.bg || "#0b0f17");
  root.style.setProperty("--surface", theme.surface || "#131a26");
  root.style.setProperty("--text", theme.text || "#f3f6fb");
  root.style.setProperty("--muted", theme.muted || "#9aa6bc");
  root.style.setProperty("--primary", theme.primary || "#3b82f6");
  root.style.setProperty("--accent", theme.accent || "#f59e0b");
  root.style.setProperty("--button-bg", theme.buttonBg || "#2563eb");
  root.style.setProperty("--button-text", theme.buttonText || "#ffffff");
  root.style.setProperty("--footer-bg", theme.footerBg || "#070a10");
  const alpha = Math.min(0.95, Math.max(0.05, Number(heroOverlayOpacity) || 0.68));
  root.style.setProperty("--hero-overlay", `rgba(7, 10, 16, ${alpha})`);
}

function escapeHtml(text) {
  return String(text ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderPublicSite(cfg) {
  const data = cfg || loadConfig();
  applyThemeToDocument(data.theme, data.site.overlayOpacity);

  document.title = `${data.site.brandName} — ${data.site.tagline}`;

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value ?? "";
  };

  setText("brand-name", data.site.brandName);
  setText("hero-badge", data.site.heroBadge);
  setText("hero-title", data.site.heroTitle);
  setText("hero-subtitle", data.site.heroSubtitle);
  setText("hero-cta-primary", data.site.heroCtaText);
  setText("hero-cta-secondary", data.site.heroCtaSecondary);
  setText("about-title", data.site.aboutTitle);
  setText("about-text", data.site.aboutText);
  setText("footer-text", data.site.footerText);
  setText("footer-credit", data.site.developerCredit);

  const heroEl = document.getElementById("hero-section");
  if (heroEl) {
    heroEl.style.backgroundImage = data.site.heroImage
      ? `url("${data.site.heroImage.replaceAll('"', "%22")}")`
      : "none";
  }

  // Contact details (only show populated fields)
  const contactGrid = document.getElementById("contact-grid");
  if (contactGrid) {
    const items = [];
    if (data.site.phone) items.push({ label: "Phone", value: data.site.phone });
    if (data.site.whatsapp) items.push({ label: "WhatsApp", value: data.site.whatsapp });
    if (data.site.email) items.push({ label: "Email", value: data.site.email });
    if (data.site.location) items.push({ label: "Location", value: data.site.location });

    contactGrid.innerHTML = items
      .map(
        (it) => `
      <div class="contact-item">
        <small>${escapeHtml(it.label)}</small>
        <strong>${escapeHtml(it.value)}</strong>
      </div>`
      )
      .join("");
  }

  // Gallery photos + introductions
  const galleryGrid = document.getElementById("gallery-grid");
  if (galleryGrid) {
    const photos = Array.isArray(data.photos) ? data.photos : [];
    if (!photos.length) {
      galleryGrid.innerHTML = `<p class="card-desc">No photos added yet.</p>`;
    } else {
      galleryGrid.innerHTML = photos
        .map(
          (p) => `
        <article class="card">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title || "Photo")}" loading="lazy" />
          <div class="card-body">
            <h3 class="card-title">${escapeHtml(p.title || "Untitled")}</h3>
            <p class="card-desc">${escapeHtml(p.description || "")}</p>
          </div>
        </article>`
        )
        .join("");
    }
  }

  // Section visibility controls
  const secMap = {
    "hero-section": data.site.sections?.hero !== false,
    "gallery-section": data.site.sections?.gallery !== false,
    "about-section": data.site.sections?.about !== false,
    "contact-section": data.site.sections?.contact !== false,
    "site-footer": data.site.sections?.footer !== false
  };

  Object.entries(secMap).forEach(([id, visible]) => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle("hidden-section", !visible);
  });
}

// Auto-render when loaded on index.html
if (document.getElementById("hero-section") || document.getElementById("gallery-grid")) {
  document.addEventListener("DOMContentLoaded", () => {
    renderPublicSite(loadConfig());
  });
  window.addEventListener("storage", () => renderPublicSite(loadConfig()));
  window.addEventListener("studioConfigUpdated", (e) => renderPublicSite(e.detail));
}           