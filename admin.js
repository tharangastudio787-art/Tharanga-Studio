const AUTH_KEY = "tharanga_admin_auth_fb_v1";
let currentConfigState = cloneData(DEFAULT_CONFIG);

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("File read failed"));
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
  shell.style.setProperty("--adm-bg", adminCfg.bgColor || "#09090b");
  shell.style.setProperty("--adm-card", adminCfg.cardColor || "#141417");
  shell.style.setProperty("--adm-accent", adminCfg.accentColor || "#dc2626");
  shell.style.setProperty("--adm-text", adminCfg.textColor || "#f4f4f6");

  const titleEl = document.getElementById("adm-header-title");
  if (titleEl) titleEl.textContent = adminCfg.title || "THARANGA STUDIO ADMIN PANEL";
}

function populateForm(cfg) {
  currentConfigState = normalizeConfig(cfg);
  const val = (id, v) => {
    const el = document.getElementById(id);
    if (el && v !== undefined && v !== null) el.value = v;
  };

  val("c-bg", currentConfigState.colors.bg);
  val("c-surface", currentConfigState.colors.surface);
  val("c-text", currentConfigState.colors.text);
  val("c-muted", currentConfigState.colors.muted);
  val("c-primary", currentConfigState.colors.primary);
  val("c-accent", currentConfigState.colors.accent);
  val("c-button-bg", currentConfigState.colors.buttonBg);
  val("c-button-text", currentConfigState.colors.buttonText);
  val("c-footer-bg", currentConfigState.colors.footerBg);

  const tf = currentConfigState.textFont;
  val("t-page-title", tf.pageTitle);
  val("t-logo-main", tf.logoMain);
  val("t-logo-accent", tf.logoAccent);
  val("t-hero-line-1", tf.heroLine1);
  val("t-hero-line-2", tf.heroLine2);
  val("t-hero-subtitle", tf.heroSubtitle);
  val("t-hero-btn", tf.heroButtonText);
  val("t-whatsapp", tf.whatsapp);
  val("t-phone-display", tf.phoneDisplay);
  val("t-phone-raw", tf.phoneRaw);
  val("t-copyright", tf.copyright);
  val("t-footer-tagline", tf.footerTagline);
  val("t-developer-credit", tf.developerCredit);

  val("f-body-font", tf.bodyFont);
  val("f-heading-font", tf.headingFont);

  val("sz-logo", tf.logoSize);
  val("col-logo", tf.logoColor);
  val("col-logo-accent", tf.logoAccentColor);

  val("sz-hero-title", tf.heroTitleSize);
  val("col-hero-title", tf.heroTitleColor);

  val("sz-hero-sub", tf.heroSubSize);
  val("col-hero-sub", tf.heroSubColor);

  val("sz-section-title", tf.sectionTitleSize);
  val("col-section-title", tf.sectionTitleColor);

  val("sz-card-title", tf.cardTitleSize);
  val("col-card-title", tf.cardTitleColor);

  val("sz-card-desc", tf.cardDescSize);
  val("col-card-desc", tf.cardDescColor);

  val("sz-footer", tf.footerSize);
  val("col-footer", tf.footerColor);

  val("img-bg-url", currentConfigState.images.backgroundPhoto);
  val("img-overlay", currentConfigState.images.overlayOpacity ?? 0.72);
  const bgPrev = document.getElementById("img-bg-preview");
  if (bgPrev) {
    bgPrev.src = currentConfigState.images.backgroundPhoto || "";
    bgPrev.style.display = currentConfigState.images.backgroundPhoto ? "block" : "none";
  }

  renderServiceManager(currentConfigState.images.serviceItems);
  renderGalleryManager(currentConfigState.images.galleryItems);

  val("adm-title-input", currentConfigState.adminPanel.title);
  val("adm-user-input", currentConfigState.adminPanel.username);
  val("adm-bg-color", currentConfigState.adminPanel.bgColor);
  val("adm-card-color", currentConfigState.adminPanel.cardColor);
  val("adm-accent-color", currentConfigState.adminPanel.accentColor);
  val("adm-text-color", currentConfigState.adminPanel.textColor);

  applyAdminTheme(currentConfigState.adminPanel);
}

function gatherForm(baseCfg) {
  const next = normalizeConfig(baseCfg);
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
    heroLine1: g("t-hero-line-1"),
    heroLine2: g("t-hero-line-2"),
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

    logoSize: Number(g("sz-logo")) || 20,
    logoColor: g("col-logo"),
    logoAccentColor: g("col-logo-accent"),

    heroTitleSize: Number(g("sz-hero-title")) || 44,
    heroTitleColor: g("col-hero-title"),

    heroSubSize: Number(g("sz-hero-sub")) || 17,
    heroSubColor: g("col-hero-sub"),

    sectionTitleSize: Number(g("sz-section-title")) || 30,
    sectionTitleColor: g("col-section-title"),

    cardTitleSize: Number(g("sz-card-title")) || 18,
    cardTitleColor: g("col-card-title"),

    cardDescSize: Number(g("sz-card-desc")) || 15,
    cardDescColor: g("col-card-desc"),

    footerSize: Number(g("sz-footer")) || 14,
    footerColor: g("col-footer")
  };

  next.images = {
    backgroundPhoto: g("img-bg-url"),
    overlayOpacity: Number(g("img-overlay")) || 0.72,
    serviceItems: normalizeList(baseCfg.images?.serviceItems),
    galleryItems: normalizeList(baseCfg.images?.galleryItems)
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
  try {
    setStatus(auto ? "Auto Saving to Firebase..." : "Saving to Firebase...");
    const updated = gatherForm(currentConfigState);

    const newPass = document.getElementById("adm-new-password")?.value || "";
    if (newPass.trim().length > 0) {
      updated.adminPanel.passwordHash = await sha256(newPass.trim());
      updated.adminPanel.plainFallback = null;
      if (!auto) document.getElementById("adm-new-password").value = "";
    }

    currentConfigState = await saveConfigToFirebase(updated);
    applyAdminTheme(currentConfigState.adminPanel);
    setStatus(auto ? "Auto Saved to Firebase" : "Saved to Firebase");
  } catch (err) {
    console.error(err);
    setStatus("Firebase save error (check Realtime Database & rules)", true);
  }
}

function renderServiceManager(services) {
  const container = document.getElementById("service-items-list");
  if (!container) return;

  if (!services.length) {
    container.innerHTML = `<p class="hint">තවම Service එකක් එකතු කර නැත.</p>`;
    return;
  }

  container.innerHTML = services
    .map(
      (srv) => `
    <div class="item-card" data-id="${escapeHtml(srv.id)}">
      <img src="${escapeHtml(srv.image || "")}" alt="${escapeHtml(srv.title || "")}" class="item-thumb" />
      <div class="item-inputs">
        <input type="text" class="ctrl srv-edit-title" value="${escapeHtml(srv.title || "")}" placeholder="Service නම" />
        <textarea rows="2" class="ctrl srv-edit-desc" placeholder="මේ Service එක ගැන හඳුන්වාදීම">${escapeHtml(srv.description || "")}</textarea>
        <input type="file" accept="image/*" class="ctrl srv-edit-file" />
      </div>
      <div class="item-btns">
        <button type="button" class="btn btn-sm srv-save-btn">Save Service</button>
        <button type="button" class="btn btn-sm btn-danger srv-del-btn">Remove</button>
      </div>
    </div>`
    )
    .join("");

  container.querySelectorAll(".item-card").forEach((card) => {
    const id = card.getAttribute("data-id");

    card.querySelector(".srv-save-btn")?.addEventListener("click", async () => {
      try {
        const title = card.querySelector(".srv-edit-title")?.value ?? "";
        const description = card.querySelector(".srv-edit-desc")?.value ?? "";
        const file = card.querySelector(".srv-edit-file")?.files?.[0];
        const newImg = file ? await readFileAsDataUrl(file) : null;

        currentConfigState.images.serviceItems = currentConfigState.images.serviceItems.map((item) =>
          item.id === id
            ? { ...item, title, description, image: newImg || item.image }
            : item
        );
        populateForm(currentConfigState);
        await persistAll(false);
      } catch {
        setStatus("Service update කරන්න නොහැකි විය.", true);
      }
    });

    card.querySelector(".srv-del-btn")?.addEventListener("click", async () => {
      currentConfigState.images.serviceItems = currentConfigState.images.serviceItems.filter(
        (item) => item.id !== id
      );
      populateForm(currentConfigState);
      await persistAll(false);
    });
  });
}

function renderGalleryManager(gallery) {
  const container = document.getElementById("gallery-items-list");
  if (!container) return;

  if (!gallery.length) {
    container.innerHTML = `<p class="hint">Gallery එකේ තවම Photos / Videos නැත.</p>`;
    return;
  }

  container.innerHTML = gallery
    .map((item) => {
      const src = item.src || item.image || "";
      const isVid =
        item.mediaType === "video" ||
        src.startsWith("data:video/") ||
        /\.(mp4|webm|ogg)(\?|$)/i.test(src) ||
        /youtube\.com|youtu\.be/i.test(src);

      const preview = isVid
        ? `<div class="item-thumb media-badge">VIDEO</div>`
        : `<img src="${escapeHtml(src)}" alt="${escapeHtml(item.title || "")}" class="item-thumb" />`;

      return `
      <div class="item-card" data-id="${escapeHtml(item.id)}">
        ${preview}
        <div class="item-inputs">
          <input type="text" class="ctrl gal-edit-title" value="${escapeHtml(item.title || "")}" placeholder="Title / Caption" />
          <textarea rows="2" class="ctrl gal-edit-desc" placeholder="හඳුන්වාදීම / Description">${escapeHtml(item.description || "")}</textarea>
        </div>
        <div class="item-btns">
          <button type="button" class="btn btn-sm gal-save-btn">Save</button>
          <button type="button" class="btn btn-sm btn-danger gal-del-btn">Remove</button>
        </div>
      </div>`;
    })
    .join("");

  container.querySelectorAll(".item-card").forEach((card) => {
    const id = card.getAttribute("data-id");

    card.querySelector(".gal-save-btn")?.addEventListener("click", async () => {
      const title = card.querySelector(".gal-edit-title")?.value ?? "";
      const description = card.querySelector(".gal-edit-desc")?.value ?? "";
      currentConfigState.images.galleryItems = currentConfigState.images.galleryItems.map((x) =>
        x.id === id ? { ...x, title, description } : x
      );
      await persistAll(false);
    });

    card.querySelector(".gal-del-btn")?.addEventListener("click", async () => {
      currentConfigState.images.galleryItems = currentConfigState.images.galleryItems.filter(
        (x) => x.id !== id
      );
      populateForm(currentConfigState);
      await persistAll(false);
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
  const cfg = currentConfigState;
  const validUser = (cfg.adminPanel.username || "tharanga").trim();
  if (u.trim() !== validUser) return false;
  if (cfg.adminPanel.passwordHash) {
    return (await sha256(p)) === cfg.adminPanel.passwordHash;
  }
  return p === (cfg.adminPanel.plainFallback || "2026");
}

document.addEventListener("DOMContentLoaded", async () => {
  const loginBox = document.getElementById("login-box");
  const shell = document.getElementById("admin-shell");

  currentConfigState = loadCachedConfig();
  try {
    currentConfigState = await fetchConfigFromFirebase();
  } catch {
    setStatus("Firebase connect වීමට උත්සාහ කරමින්...", true);
  }

  const showDashboard = () => {
    loginBox?.classList.add("hidden");
    shell?.classList.remove("hidden");
    populateForm(currentConfigState);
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

  shell?.addEventListener("input", (e) => {
    if (e.target.closest("#service-items-list, #gallery-items-list")) return;
    if (document.getElementById("auto-save-toggle")?.checked) {
      clearTimeout(persistAll._t);
      persistAll._t = setTimeout(() => persistAll(true), 450);
    }
  });

  document.getElementById("img-bg-file")?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const urlInput = document.getElementById("img-bg-url");
      if (urlInput) urlInput.value = dataUrl;
      const prev = document.getElementById("img-bg-preview");
      if (prev) {
        prev.src = dataUrl;
        prev.style.display = "block";
      }
      await persistAll(true);
    } catch {
      setStatus("Background photo upload කරන්න නොහැකි විය.", true);
    }
  });

  document.getElementById("add-service-btn")?.addEventListener("click", async () => {
    try {
      const fileInput = document.getElementById("srv-file");
      const urlInput = document.getElementById("srv-url");
      const titleInput = document.getElementById("srv-title");
      const descInput = document.getElementById("srv-desc");

      const file = fileInput?.files?.[0];
      const urlVal = (urlInput?.value || "").trim();
      const title = (titleInput?.value || "").trim();
      const description = (descInput?.value || "").trim();

      if (!title && !file && !urlVal) {
        return setStatus("Service නමක්, photo එකක් හෝ URL එකක් දාන්න.", true);
      }

      const image = file
        ? await readFileAsDataUrl(file)
        : urlVal ||
          "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=900&q=80";

      const updated = gatherForm(currentConfigState);
      updated.images.serviceItems = [
        ...updated.images.serviceItems,
        {
          id: `srv-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          title: title || "Service Item",
          description,
          image
        }
      ];

      currentConfigState = updated;
      populateForm(currentConfigState);

      if (fileInput) fileInput.value = "";
      if (urlInput) urlInput.value = "";
      if (titleInput) titleInput.value = "";
      if (descInput) descInput.value = "";

      await persistAll(false);
    } catch {
      setStatus("Service add කරන්න නොහැකි විය.", true);
    }
  });

  document.getElementById("add-gallery-btn")?.addEventListener("click", async () => {
    try {
      const fileInput = document.getElementById("gal-files");
      const urlInput = document.getElementById("gal-url");
      const typeSelect = document.getElementById("gal-media-type");
      const titleInput = document.getElementById("gal-title");
      const descInput = document.getElementById("gal-desc");

      const files = Array.from(fileInput?.files || []);
      const urlVal = (urlInput?.value || "").trim();
      const mediaType = typeSelect?.value || "auto";
      const title = (titleInput?.value || "").trim() || "Gallery Item";
      const description = (descInput?.value || "").trim();

      const newEntries = [];

      for (let i = 0; i < files.length; i++) {
        const f = files[i];
        const dataUrl = await readFileAsDataUrl(f);
        const detectedType =
          mediaType !== "auto" ? mediaType : f.type.startsWith("video/") ? "video" : "image";
        newEntries.push({
          id: `gal-${Date.now()}-${i}`,
          mediaType: detectedType,
          title: files.length > 1 ? `${title} (${i + 1})` : title,
          description,
          src: dataUrl
        });
      }

      if (urlVal) {
        const detectedType =
          mediaType !== "auto"
            ? mediaType
            : /\.(mp4|webm|ogg)(\?|$)|youtube\.com|youtu\.be/i.test(urlVal)
            ? "video"
            : "image";
        newEntries.push({
          id: `gal-${Date.now()}-url`,
          mediaType: detectedType,
          title,
          description,
          src: urlVal
        });
      }

      if (!newEntries.length) {
        return setStatus("Photo/Video file(s) තෝරන්න හෝ URL එකක් දාන්න.", true);
      }

      const updated = gatherForm(currentConfigState);
      updated.images.galleryItems = [...newEntries, ...updated.images.galleryItems];

      currentConfigState = updated;
      populateForm(currentConfigState);

      if (fileInput) fileInput.value = "";
      if (urlInput) urlInput.value = "";
      if (titleInput) titleInput.value = "";
      if (descInput) descInput.value = "";

      await persistAll(false);
    } catch {
      setStatus("Gallery item add කරන්න නොහැකි විය (large videos සඳහා URL දාන්න).", true);
    }
  });

  document.getElementById("export-json-btn")?.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(currentConfigState, null, 2)], {
      type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tharanga-studio-config.json";
    a.click();
    URL.revokeObjectURL(url);
    setStatus("Config JSON Exported");
  });

  document.getElementById("import-json-file")?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      currentConfigState = normalizeConfig(JSON.parse(text));
      populateForm(currentConfigState);
      await persistAll(false);
    } catch {
      setStatus("Invalid JSON file.", true);
    }
    e.target.value = "";
  });
});