const SESSION_AUTH_KEY = "tharanga_studio_admin_session_v1";
let stateConfig = typeof deepClone === "function" ? deepClone(DEFAULT_SITE_CONFIG) : {};

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.readAsDataURL(file);
  });
}

function setFirebaseStatus(text, isError = false) {
  const el = document.getElementById("firebase-status");
  if (!el) return;
  el.textContent = text;
  el.style.color = isError ? "#f87171" : "#4ade80";
}

function setInputVal(id, value) {
  const el = document.getElementById(id);
  if (el && value !== undefined && value !== null) {
    el.value = value;
  }
}

function getInputVal(id) {
  const el = document.getElementById(id);
  return el ? el.value : "";
}

function renderServicesEditor() {
  const container = document.getElementById("services-editor-list");
  if (!container) return;

  const services = Array.isArray(stateConfig.services) ? stateConfig.services : [];
  if (!services.length) {
    container.innerHTML = `<p style="color:#52525b;">තවම Service Tab එකක් නැත. ඉහළින් + Add Service Tab ඔබන්න.</p>`;
    return;
  }

  container.innerHTML = services
    .map((srv, idx) => {
      const mediaItems = typeof toArray === "function" ? toArray(srv.media) : srv.media || [];
      const mediaCardsHtml = mediaItems
        .map((m, mIdx) => {
          const isVid =
            m.type === "video" ||
            (m.src && m.src.startsWith("data:video/")) ||
            /\.(mp4|webm|ogg)(\?|$)/i.test(m.src || "");

          const previewEl = isVid
            ? `<video src="${escapeText(m.src)}" muted controls playsinline></video>`
            : `<img src="${escapeText(m.src)}" alt="${escapeText(m.caption || srv.name)}" />`;

          return `
            <div class="media-thumb-box">
              ${previewEl}
              <div class="media-thumb-cap">${escapeText(m.caption || (isVid ? "Video" : "Image"))}</div>
              <button type="button" class="btn btn-red btn-sm del-media-btn" data-srv-idx="${idx}" data-med-idx="${mIdx}" style="width:100%;">Remove</button>
            </div>
          `;
        })
        .join("");

      return `
        <div class="srv-manager-card" data-srv-index="${idx}">
          <div class="srv-manager-head">
            <strong>Tab #${idx + 1}: ${escapeText(srv.name)}</strong>
            <button type="button" class="btn btn-red btn-sm remove-service-tab-btn" data-srv-idx="${idx}">Remove Tab</button>
          </div>

          <div class="form-grid-2">
            <div class="f-group">
              <label>Service Tab Name</label>
              <input type="text" class="inp srv-name-inp" data-srv-idx="${idx}" value="${escapeText(srv.name)}" />
            </div>
            <div class="f-group">
              <label>Order Button Text</label>
              <input type="text" class="inp srv-order-inp" data-srv-idx="${idx}" value="${escapeText(srv.orderText || "Tap Your Order")}" />
            </div>
          </div>

          <div class="f-group">
            <label>Service විස්තරය (Description)</label>
            <textarea rows="2" class="inp srv-desc-inp" data-srv-idx="${idx}">${escapeText(srv.description || "")}</textarea>
          </div>

          <div class="form-grid-2">
            <div class="f-group">
              <label>Add Image(s) or Video File(s)</label>
              <input type="file" accept="image/*,video/*" multiple class="inp srv-file-inp" data-srv-idx="${idx}" />
            </div>
            <div class="f-group">
              <label>Or Add Image / Video / YouTube URL</label>
              <div style="display:flex; gap:8px;">
                <input type="text" class="inp srv-url-inp" data-srv-idx="${idx}" placeholder="https://..." />
                <input type="text" class="inp srv-cap-inp" data-srv-idx="${idx}" placeholder="Caption (optional)" />
              </div>
            </div>
          </div>

          <button type="button" class="btn btn-black btn-sm add-srv-media-btn" data-srv-idx="${idx}">+ Add Image / Video</button>

          <div class="media-preview-grid">
            ${mediaCardsHtml}
          </div>
        </div>
      `;
    })
    .join("");

  container.querySelectorAll(".srv-name-inp").forEach((inp) => {
    inp.addEventListener("input", () => {
      const i = Number(inp.getAttribute("data-srv-idx"));
      if (stateConfig.services[i]) {
        stateConfig.services[i].name = inp.value;
        scheduleAutoSave();
      }
    });
  });

  container.querySelectorAll(".srv-order-inp").forEach((inp) => {
    inp.addEventListener("input", () => {
      const i = Number(inp.getAttribute("data-srv-idx"));
      if (stateConfig.services[i]) {
        stateConfig.services[i].orderText = inp.value;
        scheduleAutoSave();
      }
    });
  });

  container.querySelectorAll(".srv-desc-inp").forEach((ta) => {
    ta.addEventListener("input", () => {
      const i = Number(ta.getAttribute("data-srv-idx"));
      if (stateConfig.services[i]) {
        stateConfig.services[i].description = ta.value;
        scheduleAutoSave();
      }
    });
  });

  container.querySelectorAll(".remove-service-tab-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const i = Number(btn.getAttribute("data-srv-idx"));
      stateConfig.services.splice(i, 1);
      renderServicesEditor();
      await commitToFirebase(false);
    });
  });

  container.querySelectorAll(".add-srv-media-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const i = Number(btn.getAttribute("data-srv-idx"));
      const srv = stateConfig.services[i];
      if (!srv) return;

      const card = btn.closest(".srv-manager-card");
      const fileInput = card?.querySelector(".srv-file-inp");
      const urlInput = card?.querySelector(".srv-url-inp");
      const capInput = card?.querySelector(".srv-cap-inp");

      const files = Array.from(fileInput?.files || []);
      const urlStr = (urlInput?.value || "").trim();
      const caption = (capInput?.value || "").trim();

      if (!files.length && !urlStr) {
        return setFirebaseStatus("Image/Video file එකක් තෝරන්න හෝ URL එකක් දාන්න.", true);
      }

      try {
        setFirebaseStatus("Saving media...");
        srv.media = Array.isArray(srv.media) ? srv.media : [];

        for (let fIdx = 0; fIdx < files.length; fIdx++) {
          const f = files[fIdx];
          const dataUrl = await fileToDataUrl(f);
          srv.media.push({
            id: `med-${Date.now()}-${fIdx}`,
            type: f.type.startsWith("video/") ? "video" : "image",
            caption: caption || f.name,
            src: dataUrl
          });
        }

        if (urlStr) {
          const isVidUrl = /\.(mp4|webm|ogg)(\?|$)|youtube\.com|youtu\.be/i.test(urlStr);
          srv.media.push({
            id: `med-${Date.now()}-url`,
            type: isVidUrl ? "video" : "image",
            caption: caption || (isVidUrl ? "Video" : "Image"),
            src: urlStr
          });
        }

        if (fileInput) fileInput.value = "";
        if (urlInput) urlInput.value = "";
        if (capInput) capInput.value = "";

        renderServicesEditor();
        await commitToFirebase(false);
      } catch {
        setFirebaseStatus("Media save failed (large files සඳහා URL දාන්න).", true);
      }
    });
  });

  container.querySelectorAll(".del-media-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const sIdx = Number(btn.getAttribute("data-srv-idx"));
      const mIdx = Number(btn.getAttribute("data-med-idx"));
      const srv = stateConfig.services[sIdx];
      if (srv && Array.isArray(srv.media)) {
        srv.media.splice(mIdx, 1);
        renderServicesEditor();
        await commitToFirebase(false);
      }
    });
  });
}

function populateAdminFields(cfg) {
  stateConfig = typeof normalizeSiteConfig === "function" ? normalizeSiteConfig(cfg) : cfg;

  setInputVal("cfg-hero-bg-url", stateConfig.heroBackground);
  setInputVal("cfg-hero-overlay", stateConfig.heroOverlayOpacity);
  setInputVal("cfg-effect-mode", stateConfig.effectMode);

  const prevImg = document.getElementById("cfg-hero-preview");
  if (prevImg && stateConfig.heroBackground) {
    prevImg.src = stateConfig.heroBackground;
    prevImg.style.display = "block";
  }

  const t = stateConfig.typography || {};
  setInputVal("sz-hero-title", t.heroSize);
  setInputVal("col-hero-title", t.heroColor);
  setInputVal("sz-hero-sub", t.heroSubSize);
  setInputVal("col-hero-sub", t.heroSubColor);
  setInputVal("sz-brand", t.brandSize);
  setInputVal("col-brand", t.brandColor);
  setInputVal("sz-section", t.sectionTitleSize);
  setInputVal("col-section", t.sectionTitleColor);
  setInputVal("sz-srv-title", t.serviceTitleSize);
  setInputVal("col-srv-title", t.serviceTitleColor);
  setInputVal("sz-srv-desc", t.serviceDescSize);
  setInputVal("col-srv-desc", t.serviceDescColor);

  const c = stateConfig.colors || {};
  setInputVal("col-bg", c.bgColor);
  setInputVal("col-surface", c.surfaceColor);
  setInputVal("col-primary-red", c.primaryRed);
  setInputVal("col-accent-red", c.accentRed);
  setInputVal("col-card-light-bg", c.cardLightBg);
  setInputVal("col-card-light-text", c.cardLightText);

  setInputVal("cfg-body-font", t.bodyFont);
  setInputVal("cfg-heading-font", t.headingFont);
  setInputVal("cfg-studio-name", stateConfig.studioName);
  setInputVal("cfg-hero-title", stateConfig.heroTitle);
  setInputVal("cfg-hero-sub", stateConfig.heroSubtitle);
  setInputVal("cfg-hero-pill", stateConfig.heroPill);
  setInputVal("cfg-hero-cta", stateConfig.heroCtaText);
  setInputVal("cfg-hero-wa", stateConfig.heroWaText);
  setInputVal("cfg-services-heading", stateConfig.servicesHeading);
  setInputVal("cfg-services-desc", stateConfig.servicesDesc);
  setInputVal("cfg-footer-copy", stateConfig.footerCopyright);

  setInputVal("cfg-whatsapp-num", stateConfig.whatsappNumber);
  setInputVal("cfg-phone-display", stateConfig.phoneDisplay);
  setInputVal("cfg-phone-call", stateConfig.phoneCall);
  setInputVal("cfg-info-title", stateConfig.infoCardTitle);
  setInputVal("cfg-info-text", stateConfig.infoCardText);

  const auth = stateConfig.adminAuth || {};
  setInputVal("cfg-panel-title", auth.panelTitle);
  setInputVal("cfg-admin-user", auth.username);

  const titleEl = document.getElementById("panel-main-title");
  if (titleEl) {
    titleEl.textContent = auth.panelTitle || "THARANGA STUDIO CONTROL PANEL";
  }

  renderServicesEditor();
}

function collectConfigFromAdmin() {
  const next = typeof normalizeSiteConfig === "function" ? normalizeSiteConfig(stateConfig) : stateConfig;

  next.heroBackground = getInputVal("cfg-hero-bg-url").trim();
  next.heroOverlayOpacity = Number(getInputVal("cfg-hero-overlay")) || 0.72;
  next.effectMode = getInputVal("cfg-effect-mode") || "smooth";

  next.colors = {
    bgColor: getInputVal("col-bg") || "#0b0b0d",
    surfaceColor: getInputVal("col-surface") || "#141418",
    primaryRed: getInputVal("col-primary-red") || "#dc2626",
    accentRed: getInputVal("col-accent-red") || "#ef4444",
    cardLightBg: getInputVal("col-card-light-bg") || "#ffffff",
    cardLightText: getInputVal("col-card-light-text") || "#111114"
  };

  next.typography = {
    bodyFont: getInputVal("cfg-body-font") || "noto_sinhala",
    headingFont: getInputVal("cfg-heading-font") || "noto_sinhala",
    brandSize: Number(getInputVal("sz-brand")) || 18,
    brandColor: getInputVal("col-brand") || "#ffffff",
    heroSize: Number(getInputVal("sz-hero-title")) || 42,
    heroColor: getInputVal("col-hero-title") || "#ffffff",
    heroSubSize: Number(getInputVal("sz-hero-sub")) || 17,
    heroSubColor: getInputVal("col-hero-sub") || "#f4f4f5",
    sectionTitleSize: Number(getInputVal("sz-section")) || 30,
    sectionTitleColor: getInputVal("col-section") || "#ffffff",
    serviceTitleSize: Number(getInputVal("sz-srv-title")) || 26,
    serviceTitleColor: getInputVal("col-srv-title") || "#111114",
    serviceDescSize: Number(getInputVal("sz-srv-desc")) || 16,
    serviceDescColor: getInputVal("col-srv-desc") || "#3f3f46"
  };

  next.studioName = getInputVal("cfg-studio-name") || "Tharanga Studio And Digital Color Lab";
  next.pageTitle = next.studioName;
  next.heroTitle = getInputVal("cfg-hero-title");
  next.heroSubtitle = getInputVal("cfg-hero-sub");
  next.heroPill = getInputVal("cfg-hero-pill");
  next.heroCtaText = getInputVal("cfg-hero-cta");
  next.heroWaText = getInputVal("cfg-hero-wa");
  next.servicesHeading = getInputVal("cfg-services-heading");
  next.servicesDesc = getInputVal("cfg-services-desc");
  next.footerCopyright = getInputVal("cfg-footer-copy");

  next.whatsappNumber = getInputVal("cfg-whatsapp-num").trim() || "94705537057";
  next.phoneDisplay = getInputVal("cfg-phone-display").trim() || "+94705537057";
  next.phoneCall = getInputVal("cfg-phone-call").trim() || "+94705537057";
  next.infoCardTitle = getInputVal("cfg-info-title");
  next.infoCardText = getInputVal("cfg-info-text");

  next.adminAuth = {
    ...(next.adminAuth || {}),
    panelTitle: getInputVal("cfg-panel-title") || "THARANGA STUDIO CONTROL PANEL",
    username: getInputVal("cfg-admin-user").trim() || "tharanga"
  };

  return next;
}

async function commitToFirebase(isAuto = false) {
  try {
    setFirebaseStatus(isAuto ? "Auto Saving..." : "Saving...");
    const updated = collectConfigFromAdmin();

    const newPass = getInputVal("cfg-admin-new-pass").trim();
    if (newPass.length > 0 && typeof hashPassword === "function") {
      updated.adminAuth.passwordHash = await hashPassword(newPass);
      updated.adminAuth.defaultPass = null;
      if (!isAuto) setInputVal("cfg-admin-new-pass", "");
    }

    if (typeof saveConfigToFirebase === "function") {
      stateConfig = await saveConfigToFirebase(updated);
      setFirebaseStatus(isAuto ? "Auto Saved to Firebase" : "Saved to Firebase");
    } else if (typeof setCachedConfig === "function") {
      stateConfig = updated;
      setCachedConfig(updated);
      setFirebaseStatus("Saved locally");
    }
  } catch (err) {
    console.error(err);
    setFirebaseStatus("Firebase Save Error (check Firestore Rules)", true);
  }
}

let autoSaveTimer = null;
function scheduleAutoSave() {
  const cb = document.getElementById("autosave-checkbox");
  if (!cb || !cb.checked) return;
  clearTimeout(autoSaveTimer);
  autoSaveTimer = setTimeout(() => commitToFirebase(true), 450);
}

function switchControlTab(tabKey) {
  document.querySelectorAll(".ctrl-tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-pane") === tabKey);
  });
  document.querySelectorAll(".ctrl-pane").forEach((pane) => {
    pane.classList.toggle("hidden", pane.getAttribute("data-pane") !== tabKey);
  });
}

async function verifyAdminCredentials(userInput, passInput) {
  const auth = stateConfig.adminAuth || {};
  const expectedUser = (auth.username || "tharanga").trim();
  if (userInput.trim() !== expectedUser) return false;
  if (auth.passwordHash && typeof hashPassword === "function") {
    return (await hashPassword(passInput)) === auth.passwordHash;
  }
  return passInput === (auth.defaultPass || "2026");
}

document.addEventListener("DOMContentLoaded", async () => {
  const loginScreen = document.getElementById("login-screen");
  const dashboard = document.getElementById("control-dashboard");

  if (typeof getCachedConfig === "function") {
    stateConfig = getCachedConfig();
  }

  const openDashboard = () => {
    loginScreen?.classList.add("hidden");
    dashboard?.classList.remove("hidden");
    populateAdminFields(stateConfig);
    switchControlTab("hero-style");
  };

  if (sessionStorage.getItem(SESSION_AUTH_KEY) === "1") {
    openDashboard();
  }

  document.getElementById("admin-login-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const u = getInputVal("login-username");
    const p = getInputVal("login-password");
    if (await verifyAdminCredentials(u, p)) {
      sessionStorage.setItem(SESSION_AUTH_KEY, "1");
      openDashboard();
    } else {
      const errEl = document.getElementById("login-error-msg");
      if (errEl) errEl.textContent = "Username හෝ Password වැරදියි (Default: tharanga / 2026).";
    }
  });

  document.getElementById("logout-btn")?.addEventListener("click", () => {
    sessionStorage.removeItem(SESSION_AUTH_KEY);
    location.reload();
  });

  document.querySelectorAll(".ctrl-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchControlTab(btn.getAttribute("data-pane")));
  });

  document.getElementById("manual-save-btn")?.addEventListener("click", () => commitToFirebase(false));

  dashboard?.addEventListener("input", (e) => {
    if (e.target.closest("#services-editor-list")) return;
    scheduleAutoSave();
  });

  dashboard?.addEventListener("change", (e) => {
    if (e.target.id === "cfg-hero-bg-file") return;
    if (e.target.closest("#services-editor-list")) return;
    scheduleAutoSave();
  });

  document.getElementById("cfg-hero-bg-file")?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await fileToDataUrl(file);
      setInputVal("cfg-hero-bg-url", dataUrl);
      const prev = document.getElementById("cfg-hero-preview");
      if (prev) {
        prev.src = dataUrl;
        prev.style.display = "block";
      }
      await commitToFirebase(true);
    } catch {
      setFirebaseStatus("Hero image upload failed.", true);
    }
  });

  document.getElementById("add-new-service-btn")?.addEventListener("click", async () => {
    const nameInput = document.getElementById("new-service-name");
    const tabName = (nameInput?.value || "").trim();
    if (!tabName) {
      return setFirebaseStatus("නව Service Tab නමක් ඇතුළත් කරන්න.", true);
    }

    const slug = `${tabName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString().slice(-4)}`;
    stateConfig.services = Array.isArray(stateConfig.services) ? stateConfig.services : [];
    stateConfig.services.push({
      id: slug,
      name: tabName,
      description: `${tabName} සේවාව පිළිබඳ විස්තරය මෙහි සඳහන් වේ.`,
      orderText: "Tap Your Order",
      media: []
    });

    if (nameInput) nameInput.value = "";
    renderServicesEditor();
    await commitToFirebase(false);
  });

  if (typeof loadConfigFromFirebase === "function") {
    try {
      stateConfig = await loadConfigFromFirebase();
      setFirebaseStatus("Connected to Firestore");
      if (sessionStorage.getItem(SESSION_AUTH_KEY) === "1") {
        populateAdminFields(stateConfig);
      }
    } catch {
      setFirebaseStatus("Using local/default config", true);
    }
  }
});