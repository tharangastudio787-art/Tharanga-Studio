const SESSION_KEY = "tharanga_admin_logged_in_v1";

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function applyAdminPanelTheme(adminCfg) {
  const panel = document.getElementById("admin-dashboard");
  if (!panel || !adminCfg) return;
  panel.style.setProperty("--admin-accent", adminCfg.accentColor || "#3b82f6");
  panel.style.setProperty("--admin-bg", adminCfg.bgColor || "#0b0f17");
  panel.style.setProperty("--admin-card", adminCfg.cardColor || "#131a26");

  const titleEl = document.getElementById("admin-panel-title");
  const subEl = document.getElementById("admin-panel-subtitle");
  if (titleEl) titleEl.textContent = adminCfg.panelTitle || "Admin Panel";
  if (subEl) subEl.textContent = adminCfg.panelSubtitle || "";
}

async function verifyCredentials(cfg, inputUser, inputPass) {
  const validUser = (cfg.admin?.username || "tharanga").trim();
  if (inputUser.trim() !== validUser) return false;

  const inputHash = await hashText(inputPass);
  if (cfg.admin?.passwordHash) {
    return inputHash === cfg.admin.passwordHash;
  }
  const fallbackPass = cfg.admin?.plainFallback || "2026";
  return inputPass === fallbackPass;
}

function populateInputsFromConfig(cfg) {
  // Colors
  const colorFields = [
    ["color-bg", cfg.theme.bg],
    ["color-surface", cfg.theme.surface],
    ["color-text", cfg.theme.text],
    ["color-muted", cfg.theme.muted],
    ["color-primary", cfg.theme.primary],
    ["color-accent", cfg.theme.accent],
    ["color-button-bg", cfg.theme.buttonBg],
    ["color-button-text", cfg.theme.buttonText],
    ["color-footer-bg", cfg.theme.footerBg]
  ];
  colorFields.forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el && val) el.value = val;
  });

  // Hero & Site content
  const mapVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val ?? "";
  };

  mapVal("site-brand-name", cfg.site.brandName);
  mapVal("site-tagline", cfg.site.tagline);
  mapVal("hero-badge-input", cfg.site.heroBadge);
  mapVal("hero-title-input", cfg.site.heroTitle);
  mapVal("hero-subtitle-input", cfg.site.heroSubtitle);
  mapVal("hero-cta-primary-input", cfg.site.heroCtaText);
  mapVal("hero-cta-secondary-input", cfg.site.heroCtaSecondary);
  mapVal("hero-image-url", cfg.site.heroImage);
  mapVal("hero-overlay-input", cfg.site.overlayOpacity ?? 0.68);
  mapVal("about-title-input", cfg.site.aboutTitle);
  mapVal("about-text-input", cfg.site.aboutText);
  mapVal("contact-phone-input", cfg.site.phone);
  mapVal("contact-whatsapp-input", cfg.site.whatsapp);
  mapVal("contact-email-input", cfg.site.email);
  mapVal("contact-location-input", cfg.site.location);
  mapVal("footer-text-input", cfg.site.footerText);
  mapVal("footer-credit-input", cfg.site.developerCredit);

  const heroPreview = document.getElementById("hero-preview-img");
  if (heroPreview) {
    heroPreview.src = cfg.site.heroImage || "";
    heroPreview.style.display = cfg.site.heroImage ? "block" : "none";
  }

  // Section checkboxes
  const secChecks = [
    ["sec-hero", cfg.site.sections?.hero !== false],
    ["sec-gallery", cfg.site.sections?.gallery !== false],
    ["sec-about", cfg.site.sections?.about !== false],
    ["sec-contact", cfg.site.sections?.contact !== false],
    ["sec-footer", cfg.site.sections?.footer !== false]
  ];
  secChecks.forEach(([id, checked]) => {
    const el = document.getElementById(id);
    if (el) el.checked = checked;
  });

  // Admin panel appearance & username
  mapVal("admin-username-input", cfg.admin.username || "tharanga");
  mapVal("admin-panel-title-input", cfg.admin.panelTitle || "");
  mapVal("admin-panel-subtitle-input", cfg.admin.panelSubtitle || "");
  mapVal("admin-accent-color", cfg.admin.accentColor || "#3b82f6");
  mapVal("admin-bg-color", cfg.admin.bgColor || "#0b0f17");
  mapVal("admin-card-color", cfg.admin.cardColor || "#131a26");

  applyAdminPanelTheme(cfg.admin);
  renderPhotoManagerList(cfg);
}

function collectConfigFromInputs(currentCfg) {
  const next = deepMerge({}, currentCfg);
  const val = (id) => document.getElementById(id)?.value ?? "";
  const checked = (id) => Boolean(document.getElementById(id)?.checked);

  next.theme = {
    bg: val("color-bg"),
    surface: val("color-surface"),
    text: val("color-text"),
    muted: val("color-muted"),
    primary: val("color-primary"),
    accent: val("color-accent"),
    buttonBg: val("color-button-bg"),
    buttonText: val("color-button-text"),
    footerBg: val("color-footer-bg")
  };

  next.site = {
    ...next.site,
    brandName: val("site-brand-name"),
    tagline: val("site-tagline"),
    heroBadge: val("hero-badge-input"),
    heroTitle: val("hero-title-input"),
    heroSubtitle: val("hero-subtitle-input"),
    heroCtaText: val("hero-cta-primary-input"),
    heroCtaSecondary: val("hero-cta-secondary-input"),
    heroImage: val("hero-image-url"),
    overlayOpacity: Number(val("hero-overlay-input")) || 0.68,
    aboutTitle: val("about-title-input"),
    aboutText: val("about-text-input"),
    phone: val("contact-phone-input"),
    whatsapp: val("contact-whatsapp-input"),
    email: val("contact-email-input"),
    location: val("contact-location-input"),
    footerText: val("footer-text-input"),
    developerCredit: val("footer-credit-input"),
    sections: {
      hero: checked("sec-hero"),
      gallery: checked("sec-gallery"),
      about: checked("sec-about"),
      contact: checked("sec-contact"),
      footer: checked("sec-footer")
    }
  };

  next.admin = {
    ...next.admin,
    username: val("admin-username-input").trim() || "tharanga",
    panelTitle: val("admin-panel-title-input"),
    panelSubtitle: val("admin-panel-subtitle-input"),
    accentColor: val("admin-accent-color"),
    bgColor: val("admin-bg-color"),
    cardColor: val("admin-card-color")
  };

  return next;
}

function showNotice(msg, isError = false) {
  const el = document.getElementById("admin-notice");
  if (!el) return;
  el.textContent = msg;
  el.style.color = isError ? "#f87171" : "#34d399";
  clearTimeout(showNotice._t);
  showNotice._t = setTimeout(() => {
    el.textContent = "";
  }, 4000);
}

function renderPhotoManagerList(cfg) {
  const list = document.getElementById("photo-manager-list");
  if (!list) return;

  const photos = Array.isArray(cfg.photos) ? cfg.photos : [];
  if (!photos.length) {
    list.innerHTML = `<p class="muted-text">No gallery photos yet. Upload one above.</p>`;
    return;
  }

  list.innerHTML = photos
    .map(
      (p, idx) => `
    <div class="photo-item" data-id="${escapeHtml(p.id)}">
      <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title || "Photo")}" class="thumb" />
      <div class="photo-fields">
        <input type="text" class="input photo-title-edit" value="${escapeHtml(p.title || "")}" placeholder="Photo title / heading" />
        <textarea rows="2" class="input photo-desc-edit" placeholder="හඳුන්වාදීම / Description">${escapeHtml(p.description || "")}</textarea>
      </div>
      <div class="photo-actions">
        <button type="button" class="btn btn-sm btn-outline move-up" ${idx === 0 ? "disabled" : ""}>↑</button>
        <button type="button" class="btn btn-sm btn-outline move-down" ${idx === photos.length - 1 ? "disabled" : ""}>↓</button>
        <button type="button" class="btn btn-sm save-photo-item">Save</button>
        <button type="button" class="btn btn-sm btn-danger delete-photo-item">Delete</button>
      </div>
    </div>`
    )
    .join("");

  list.querySelectorAll(".photo-item").forEach((row, idx) => {
    const id = row.getAttribute("data-id");

    row.querySelector(".save-photo-item")?.addEventListener("click", () => {
      const current = loadConfig();
      const titleVal = row.querySelector(".photo-title-edit")?.value ?? "";
      const descVal = row.querySelector(".photo-desc-edit")?.value ?? "";
      current.photos = current.photos.map((item) =>
        item.id === id ? { ...item, title: titleVal, description: descVal } : item
      );
      saveConfig(current);
      showNotice("Photo & introduction updated.");
    });

    row.querySelector(".delete-photo-item")?.addEventListener("click", () => {
      const current = loadConfig();
      current.photos = current.photos.filter((item) => item.id !== id);
      saveConfig(current);
      populateInputsFromConfig(current);
      showNotice("Photo removed.");
    });

    row.querySelector(".move-up")?.addEventListener("click", () => {
      if (idx <= 0) return;
      const current = loadConfig();
      const arr = [...current.photos];
      [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
      current.photos = arr;
      saveConfig(current);
      populateInputsFromConfig(current);
    });

    row.querySelector(".move-down")?.addEventListener("click", () => {
      const current = loadConfig();
      const arr = [...current.photos];
      if (idx >= arr.length - 1) return;
      [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];
      current.photos = arr;
      saveConfig(current);
      populateInputsFromConfig(current);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const loginScreen = document.getElementById("login-screen");
  const dashboard = document.getElementById("admin-dashboard");
  const loginForm = document.getElementById("login-form");
  const loginError = document.getElementById("login-error");

  const unlockPanel = () => {
    const cfg = loadConfig();
    loginScreen?.classList.add("hidden-section");
    dashboard?.classList.remove("hidden-section");
    populateInputsFromConfig(cfg);
  };

  if (sessionStorage.getItem(SESSION_KEY) === "1") {
    unlockPanel();
  }

  loginForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const u = document.getElementById("login-user")?.value || "";
    const p = document.getElementById("login-pass")?.value || "";
    const cfg = loadConfig();
    const ok = await verifyCredentials(cfg, u, p);
    if (ok) {
      sessionStorage.setItem(SESSION_KEY, "1");
      if (loginError) loginError.textContent = "";
      unlockPanel();
    } else if (loginError) {
      loginError.textContent = "Invalid username or password.";
    }
  });

  document.getElementById("logout-btn")?.addEventListener("click", () => {
    sessionStorage.removeItem(SESSION_KEY);
    location.reload();
  });

  // Save all main settings
  document.getElementById("save-all-btn")?.addEventListener("click", async () => {
    const current = loadConfig();
    const updated = collectConfigFromInputs(current);

    const newPass = document.getElementById("admin-new-password")?.value || "";
    if (newPass.trim().length > 0) {
      updated.admin.passwordHash = await hashText(newPass.trim());
      updated.admin.plainFallback = null;
      document.getElementById("admin-new-password").value = "";
    }

    saveConfig(updated);
    applyAdminPanelTheme(updated.admin);
    showNotice("All changes saved across the website & admin panel.");
  });

  // Hero file upload -> Data URL
  document.getElementById("hero-file-input")?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const urlInput = document.getElementById("hero-image-url");
      const preview = document.getElementById("hero-preview-img");
      if (urlInput) urlInput.value = dataUrl;
      if (preview) {
        preview.src = dataUrl;
        preview.style.display = "block";
      }
      const current = collectConfigFromInputs(loadConfig());
      current.site.heroImage = dataUrl;
      saveConfig(current);
      showNotice("Hero / background photo uploaded & saved.");
    } catch {
      showNotice("Failed to read image file.", true);
    }
  });

  // Add new gallery photo + introduction
  document.getElementById("add-photo-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fileInput = document.getElementById("new-photo-file");
    const urlInput = document.getElementById("new-photo-url");
    const titleInput = document.getElementById("new-photo-title");
    const descInput = document.getElementById("new-photo-desc");

    let imageSrc = (urlInput?.value || "").trim();
    const file = fileInput?.files?.[0];

    if (file) {
      imageSrc = await readFileAsDataUrl(file);
    }

    if (!imageSrc) {
      showNotice("Please choose a photo file or enter an image URL.", true);
      return;
    }

    const current = loadConfig();
    current.photos = [
      {
        id: `photo-${Date.now()}`,
        title: (titleInput?.value || "").trim() || "New Photo",
        description: (descInput?.value || "").trim(),
        image: imageSrc
      },
      ...(current.photos || [])
    ];

    saveConfig(current);
    populateInputsFromConfig(current);

    if (fileInput) fileInput.value = "";
    if (urlInput) urlInput.value = "";
    if (titleInput) titleInput.value = "";
    if (descInput) descInput.value = "";
    showNotice("Photo and introduction added.");
  });

  // Export JSON backup
  document.getElementById("export-json-btn")?.addEventListener("click", () => {
    const cfg = loadConfig();
    const blob = new Blob([JSON.stringify(cfg, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tharanga-studio-config.json";
    a.click();
    URL.revokeObjectURL(url);
    showNotice("Config JSON exported.");
  });

  // Import JSON backup
  document.getElementById("import-json-file")?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const merged = deepMerge(DEFAULT_CONFIG, parsed);
      saveConfig(merged);
      populateInputsFromConfig(merged);
      showNotice("Config JSON imported & applied.");
    } catch {
      showNotice("Invalid JSON file.", true);
    }
    e.target.value = "";
  });

  // Reset to defaults
  document.getElementById("reset-defaults-btn")?.addEventListener("click", () => {
    if (!confirm("Reset all website & admin settings to default?")) return;
    localStorage.removeItem(STORAGE_KEY);
    const fresh = loadConfig();
    populateInputsFromConfig(fresh);
    showNotice("Reset to default settings.");
  });
});