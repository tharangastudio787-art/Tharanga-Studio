const AUTH_KEY = "tharanga_admin_auth_v2";

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function setStatus(msg, isErr = false) {
  const el = document.getElementById("save-status");
  if (!el) return;
  el.textContent = msg;
  el.style.color = isErr ? "#f87171" : "#4ade80";
}

function applyAdminTheme(adminCfg) {
  const shell = document.getElementById("admin-shell");
  if (!shell || !adminCfg) return;
  shell.style.setProperty("--adm-bg", adminCfg.bgColor || "#0a0a0b");
  shell.style.setProperty("--adm-card", adminCfg.cardColor || "#141416");
  shell.style.setProperty("--adm-accent", adminCfg.accentColor || "#dc2626");
  shell.style.setProperty("--adm-text", adminCfg.textColor || "#f5f5f7");

  const titleEl = document.getElementById("adm-header-title");
  if (titleEl) titleEl.textContent = adminCfg.title || "THARANGA STUDIO ADMIN PANEL";
}

function populateForm(cfg) {
  const val = (id, v) => {
    const el = document.getElementById(id);
    if (el && v !== undefined && v !== null) el.value = v;
  };

  // Tab 1: Website Color
  val("c-bg", cfg.colors.bg);
  val("c-surface", cfg.colors.surface);
  val("c-text", cfg.colors.text);
  val("c-muted", cfg.colors.muted);
  val("c-primary", cfg.colors.primary);
  val("c-accent", cfg.colors.accent);
  val("c-button-bg", cfg.colors.buttonBg);
  val("c-button-text", cfg.colors.buttonText);
  val("c-footer-bg", cfg.colors.footerBg);

  // Tab 2: Website Text & Font
  val("t-page-title", cfg.textFont.pageTitle);
  val("t-logo-main", cfg.textFont.logoMain);
  val("t-logo-accent", cfg.textFont.logoAccent);
  val("t-hero-heading", cfg.textFont.heroHeading);
  val("t-hero-subtitle", cfg.textFont.heroSubtitle);
  val("t-hero-btn", cfg.textFont.heroButtonText);
  val("t-whatsapp", cfg.textFont.whatsapp);
  val("t-phone-display", cfg.textFont.phoneDisplay);
  val("t-phone-raw", cfg.textFont.phoneRaw);
  val("t-copyright", cfg.textFont.copyright);
  val("t-footer-tagline", cfg.textFont.footerTagline);
  val("t-developer-credit", cfg.textFont.developerCredit);
  val("f-body-font", cfg.textFont.bodyFont);
  val("f-heading-font", cfg.textFont.headingFont);
  val("f-base-size", cfg.textFont.baseFontSize);

  // Tab 3: Upload Image (Background photo + items)
  val("img-bg-url", cfg.images.backgroundPhoto);
  val("img-overlay", cfg.images.overlayOpacity ?? 0.65);
  const bgPrev = document.getElementById("img-bg-preview");
  if (bgPrev) {
    bgPrev.src = cfg.images.backgroundPhoto || "";
    bgPrev.style.display = cfg.images.backgroundPhoto ? "block" : "none";
  }

  renderUploadItems("service-items-list", cfg.images.serviceItems, "serviceItems");
  renderUploadItems("gallery-items-list", cfg.images.galleryItems, "galleryItems");

  // Tab 4: Admin Panel Settings
  val("adm-title-input", cfg.adminPanel.title);
  val("adm-user-input", cfg.adminPanel.username);
  val("adm-bg-color", cfg.adminPanel.bgColor);
  val("adm-card-color", cfg.adminPanel.cardColor);
  val("adm-accent-color", cfg.adminPanel.accentColor);
  val("adm-text-color", cfg.adminPanel.textColor);

  applyAdminTheme(cfg.adminPanel);
}

function gatherForm(baseCfg) {
  const next = deepMerge({}, baseCfg);
  const g = (id) => document.getElementById(id)?.value ?? "";

  next.colors = {
    bg: g("c-bg"),
    surface: g("c-surface"),
    text: g("c-text"),
    muted: g("c-muted"),
    primary: g("c-primary"),
    accent: g("c-accent"),
    buttonBg: g("c-button-bg"),
    buttonText: g("c-button-text"),
    footerBg: g("c-footer-bg")
  };

  next.textFont = {
    pageTitle: g("t-page-title"),
    logoMain: g("t-logo-main"),
    logoAccent: g("t-logo-accent"),
    heroHeading: g("t-hero-heading"),
    heroSubtitle: g("t-hero-subtitle"),
    heroButtonText: g("t-hero-btn"),
    whatsapp: g("t-whatsapp"),
    phoneDisplay: g("t-phone-display"),
    phoneRaw: g("t-phone-raw"),
    copyright: g("t-copyright"),
    footerTagline: g("t-footer-tagline"),
    developerCredit: g("t-developer-credit"),
    bodyFont: g("f-body-font"),
    headingFont: g("f-heading-font"),
    baseFontSize: Number(g("f-base-size")) || 16
  };

  next.images = {
    ...next.images,
    backgroundPhoto: g("img-bg-url"),
    overlayOpacity: Number(g("img-overlay")) || 0.65
  };

  next.adminPanel = {
    ...next.adminPanel,
    title: g("adm-title-input") || "THARANGA STUDIO ADMIN PANEL",
    username: g("adm-user-input").trim() || "tharanga",
    bgColor: g("adm-bg-color"),
    cardColor: g("adm-card-color"),
    accentColor: g("adm-accent-color"),
    textColor: g("adm-text-color")
  };

  return next;
}

async function persistAll(auto = false) {
  const current = loadConfig();
  const updated = gatherForm(current);

  const newPass = document.getElementById("adm-new-password")?.value || "";
  if (newPass.trim().length > 0) {
    updated.adminPanel.passwordHash = await sha256(newPass.trim());
    updated.adminPanel.plainFallback = null;
    if (!auto) document.getElementById("adm-new-password").value = "";
  }

  saveConfig(updated);
  applyAdminTheme(updated.adminPanel);
  setStatus(auto ? "Auto Saved" : "Saved Now");
}

function renderUploadItems(containerId, list, keyName) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const items = Array.isArray(list) ? list : [];

  if (!items.length) {
    container.innerHTML = `<p class="hint">තවම item එකක් එකතු කර නැත.</p>`;
    return;
  }

  container.innerHTML = items
    .map(
      (it) => `
    <div class="item-card" data-id="${escapeHtml(it.id)}">
      <img src="${escapeHtml(it.image)}" alt="${escapeHtml(it.title || "")}" class="item-thumb" />
      <div class="item-inputs">
        <input type="text" class="ctrl item-title" value="${escapeHtml(it.title || "")}" placeholder="නම / Title" />
        <textarea rows="2" class="ctrl item-desc" placeholder="හඳුන්වාදීම / Description">${escapeHtml(it.description || "")}</textarea>
      </div>
      <div class="item-btns">
        <button type="button" class="btn btn-sm item-save">Update</button>
        <button type="button" class="btn btn-sm btn-danger item-del">Delete</button>
      </div>
    </div>`
    )
    .join("");

  container.querySelectorAll(".item-card").forEach((card) => {
    const id = card.getAttribute("data-id");

    card.querySelector(".item-save")?.addEventListener("click", () => {
      const cfg = loadConfig();
      const title = card.querySelector(".item-title")?.value ?? "";
      const description = card.querySelector(".item-desc")?.value ?? "";
      cfg.images[keyName] = cfg.images[keyName].map((x) =>
        x.id === id ? { ...x, title, description } : x
      );
      saveConfig(cfg);
      setStatus("Item Updated");
    });

    card.querySelector(".item-del")?.addEventListener("click", () => {
      const cfg = loadConfig();
      cfg.images[keyName] = cfg.images[keyName].filter((x) => x.id !== id);
      saveConfig(cfg);
      populateForm(cfg);
      setStatus("Item Deleted");
    });
  });
}

function activateTab(tabName) {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === tabName);
  });
  document.querySelectorAll(".tab-pane").forEach((pane) => {
    pane.classList.toggle("hidden", pane.getAttribute("data-pane") !== tabName);
  });
}

async function checkLogin(u, p) {
  const cfg = loadConfig();
  const validUser = (cfg.adminPanel.username || "tharanga").trim();
  if (u.trim() !== validUser) return false;
  if (cfg.adminPanel.passwordHash) {
    return (await sha256(p)) === cfg.adminPanel.passwordHash;
  }
  return p === (cfg.adminPanel.plainFallback || "2026");
}

document.addEventListener("DOMContentLoaded", () => {
  const loginBox = document.getElementById("login-box");
  const shell = document.getElementById("admin-shell");

  const showDashboard = () => {
    loginBox?.classList.add("hidden");
    shell?.classList.remove("hidden");
    populateForm(loadConfig());
    activateTab("colors");
  };

  if (sessionStorage.getItem(AUTH_KEY) === "1") {
    showDashboard();
  }

  document.getElementById("login-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const u = document.getElementById("login-user")?.value || "";
    const p = document.getElementById("login-pass")?.value || "";
    if (await checkLogin(u, p)) {
      sessionStorage.setItem(AUTH_KEY, "1");
      showDashboard();
    } else {
      const err = document.getElementById("login-err");
      if (err) err.textContent = "Username හෝ Password වැරදියි.";
    }
  });

  document.getElementById("logout-btn")?.addEventListener("click", () => {
    sessionStorage.removeItem(AUTH_KEY);
    location.reload();
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => activateTab(btn.getAttribute("data-tab")));
  });

  document.getElementById("save-now-btn")?.addEventListener("click", () => persistAll(false));

  // Auto save when changing inputs
  shell?.addEventListener("input", () => {
    if (document.getElementById("auto-save-toggle")?.checked) {
      clearTimeout(persistAll._t);
      persistAll._t = setTimeout(() => persistAll(true), 250);
    }
  });

  // Upload Background / Hero photo
  document.getElementById("img-bg-file")?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataUrl(file);
    const urlInput = document.getElementById("img-bg-url");
    if (urlInput) urlInput.value = dataUrl;
    const prev = document.getElementById("img-bg-preview");
    if (prev) {
      prev.src = dataUrl;
      prev.style.display = "block";
    }
    await persistAll(true);
  });

  // Add Service Item Photo + Introduction
  document.getElementById("add-service-btn")?.addEventListener("click", async () => {
    const file = document.getElementById("srv-file")?.files?.[0];
    const urlVal = (document.getElementById("srv-url")?.value || "").trim();
    const title = (document.getElementById("srv-title")?.value || "").trim() || "Service Item";
    const description = (document.getElementById("srv-desc")?.value || "").trim();

    const image = file ? await readFileAsDataUrl(file) : urlVal;
    if (!image) return setStatus("Service photo එකක් තෝරන්න හෝ URL දාන්න.", true);

    const cfg = gatherForm(loadConfig());
    cfg.images.serviceItems = [
      { id: `srv-${Date.now()}`, title, description, image },
      ...(cfg.images.serviceItems || [])
    ];
    saveConfig(cfg);
    populateForm(cfg);
    document.getElementById("srv-file").value = "";
    document.getElementById("srv-url").value = "";
    document.getElementById("srv-title").value = "";
    document.getElementById("srv-desc").value = "";
    setStatus("Service Item Added");
  });

  // Add Gallery Photo + Introduction
  document.getElementById("add-gallery-btn")?.addEventListener("click", async () => {
    const file = document.getElementById("gal-file")?.files?.[0];
    const urlVal = (document.getElementById("gal-url")?.value || "").trim();
    const title = (document.getElementById("gal-title")?.value || "").trim() || "Gallery Photo";
    const description = (document.getElementById("gal-desc")?.value || "").trim();

    const image = file ? await readFileAsDataUrl(file) : urlVal;
    if (!image) return setStatus("Gallery photo එකක් තෝරන්න හෝ URL දාන්න.", true);

    const cfg = gatherForm(loadConfig());
    cfg.images.galleryItems = [
      { id: `gal-${Date.now()}`, title, description, image },
      ...(cfg.images.galleryItems || [])
    ];
    saveConfig(cfg);
    populateForm(cfg);
    document.getElementById("gal-file").value = "";
    document.getElementById("gal-url").value = "";
    document.getElementById("gal-title").value = "";
    document.getElementById("gal-desc").value = "";
    setStatus("Gallery Photo Added");
  });
});