(function () {
  const CACHE_KEY = "tharanga_studio_lab_cache_v1";
  const FS_COL = "tharangaStudioLab";
  const FS_DOC = "mainConfig";

  const FIREBASE_CFG = {
    apiKey: "AIzaSyA4dKN0SFiEUqm_e0EufbdQCgokdgy9Uwk",
    authDomain: "tharanga-studio-f0cfe.firebaseapp.com",
    projectId: "tharanga-studio-f0cfe",
    storageBucket: "tharanga-studio-f0cfe.firebasestorage.app",
    messagingSenderId: "593825200564",
    appId: "1:593825200564:web:637237eed566e5c2339ae1",
    measurementId: "G-61RJ1V68PB"
  };

  const FONTS = {
    noto_sinhala: '"Noto Sans Sinhala", "Poppins", "Inter", system-ui, sans-serif',
    gemunu_sinhala: '"Gemunu Libre", "Noto Sans Sinhala", system-ui, sans-serif',
    poppins: '"Poppins", "Noto Sans Sinhala", system-ui, sans-serif',
    inter: '"Inter", "Noto Sans Sinhala", system-ui, sans-serif'
  };

  const DEFAULT_SERVICES = [
    { id: "online-id-card", name: "Online ID card", description: "නිවැරදි ප්‍රමාණ සහ පසුබිම් නියමයන්ට අනුව Online ID Card සඳහා ඡායාරූප සැකසීම සහ මුද්‍රණය.", orderText: "Tap Your Order", media: [] },
    { id: "online-passpot", name: "Online Passpot", description: "විදේශ ගමන් බලපත්‍ර (Passport) සහ වීසා අයදුම්පත් සඳහා නිවැරදි මිනුම් සහිත ඡායාරූප සේවාව.", orderText: "Tap Your Order", media: [] },
    { id: "government-service", name: "government service", description: "රජයේ ලියකියවිලි, අයදුම්පත් සහ අනෙකුත් රාජ්‍ය සේවා සඳහා අවශ්‍ය ඡායාරූප සහ මුද්‍රණ සහාය.", orderText: "Tap Your Order", media: [] },
    { id: "photo-frame", name: "Photo Frame", description: "විවිධ ප්‍රමාණ සහ මෝස්තර වලින් යුත් කල්පවතින Photo Frames නිර්මාණය සහ සවි කිරීම.", orderText: "Tap Your Order", media: [] },
    { id: "photo-shoot", name: "Photo Shoot", description: "Studio, Outdoor, Family, Birthday සහ විශේෂ අවස්ථා සඳහා වෘත්තීය ඡායාරූපකරණය.", orderText: "Tap Your Order", media: [] },
    { id: "color-lab-digital-printing", name: "Color lab and Digital Printing", description: "නිවැරදි වර්ණ තාක්ෂණයෙන් යුත් Digital Color Lab ඡායාරූප මුද්‍රණය සහ විශාල ප්‍රමාණ Prints.", orderText: "Tap Your Order", media: [] },
    { id: "mug-print", name: "Mug Print", description: "ඔබ කැමති ඡායාරූපයක් හෝ නිර්මාණයක් සමඟ කල්පවතින Magic / White Mug Print සේවාව.", orderText: "Tap Your Order", media: [] },
    { id: "bottle-print", name: "Bottle Print", description: "දෛනික භාවිතයට ගැළපෙන උසස් නිමාවකින් යුත් Water / Sports Bottle Print.", orderText: "Tap Your Order", media: [] },
    { id: "cristal-print", name: "Cristal Print", description: "විශේෂ තෑගි සහ මතක සටහන් සඳහා දිදුලන Crystal Print නිර්මාණ.", orderText: "Tap Your Order", media: [] },
    { id: "madal-print", name: "madal print", description: "සම්මාන, උපහාර සහ විශේෂ අවස්ථා සඳහා පදක්කම් (Medal / Madal) මුද්‍රණය.", orderText: "Tap Your Order", media: [] },
    { id: "gold-cup-print", name: "Gold Cup Print", description: "තරඟාවලි සහ විශේෂ උත්සව සඳහා Gold Cup / Trophy Print සහ නාම පුවරු සැකසීම.", orderText: "Tap Your Order", media: [] },
    { id: "silva-and-gold-plate-print", name: "Silva and Gold Plate Print", description: "Silver සහ Gold Plate මත පැහැදිලි සහ කල්පවතින Engraved / Printed තෑගි තහඩු.", orderText: "Tap Your Order", media: [] },
    { id: "tile-print", name: "Tile print", description: "නිවසේ හෝ කාර්යාලයේ අලංකරණයට ගැළපෙන Ceramic Tile Print නිර්මාණ.", orderText: "Tap Your Order", media: [] },
    { id: "key-tag-print", name: "key tag print", description: "තනිව හෝ තොග වශයෙන් ලබාගත හැකි හැඩකාර Key Tag Print.", orderText: "Tap Your Order", media: [] },
    { id: "phone-back-covers-print", name: "Phone back covers print", description: "විවිධ දුරකථන මාදිලි සඳහා කල්පවතින Custom Phone Back Cover Print.", orderText: "Tap Your Order", media: [] },
    { id: "light-frames", name: "Light frames", description: "LED ආලෝකයෙන් දිදුලන නවීන Light Frames නිර්මාණය.", orderText: "Tap Your Order", media: [] },
    { id: "wood-print", name: "Wood Print", description: "ස්වභාවික ලී පෘෂ්ඨ මත කලාත්මක පෙනුමකින් යුත් Wood Print නිර්මාණ.", orderText: "Tap Your Order", media: [] }
  ];

  const DEFAULT_CFG = {
    studioName: "Tharanga Studio And Digital Color Lab",
    pageTitle: "Tharanga Studio And Digital Color Lab",
    whatsappNumber: "94705537057",
    phoneDisplay: "+94705537057",
    phoneCall: "+94705537057",
    heroPill: "DIGITAL COLOR LAB & CUSTOM PRINTING",
    heroTitle: "කලාත්මක උසස් නිමාවකින් යුත් කල්පවතින චායාරූප සදහා",
    heroSubtitle: "උසස් තත්ත්වයේ ඡායාරූපකරණය, ඩිජිටල් මුද්‍රණ සහ විශේෂිත තෑගි නිර්මාණ එකම තැනකින්.",
    heroCtaText: "Explore Services",
    heroWaText: "WhatsApp Order",
    heroBackground: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1600&q=80",
    heroOverlayOpacity: 0.72,
    servicesTag: "OUR SERVICES",
    servicesHeading: "අපගේ සේවාවන්",
    servicesDesc: "පහත Tab එකක් තෝරා එම සේවාවේ විස්තර, ඡායාරූප / වීඩියෝ බලා Tap Your Order මඟින් WhatsApp හරහා ඇණවුම යොමු කරන්න.",
    contactHeading: "සම්බන්ධ වන්න",
    contactDesc: "ඇණවුම් සහ විමසීම් සඳහා +94705537057 අංකයට WhatsApp පණිවිඩයක් යවන්න, Call කරන්න හෝ Copy කරගන්න.",
    infoCardTitle: "Tharanga Studio And Digital Color Lab",
    infoCardText: "කලාත්මක උසස් නිමාවකින් යුත් කල්පවතින ඡායාරූප, ID / Passport සේවා, Framing සහ සියලුම Digital & Gift Printing සේවාවන් විශ්වාසනීයව ඉටු කර දෙනු ලැබේ.",
    footerCopyright: "© 2026 Tharanga Studio And Digital Color Lab. All Rights Reserved.",
    colors: { bgColor: "#0b0b0d", surfaceColor: "#141418", primaryRed: "#dc2626", accentRed: "#ef4444", cardLightBg: "#ffffff", cardLightText: "#111114" },
    typography: {
      bodyFont: "noto_sinhala", headingFont: "noto_sinhala",
      brandSize: 18, brandColor: "#ffffff",
      heroSize: 42, heroColor: "#ffffff",
      heroSubSize: 17, heroSubColor: "#f4f4f5",
      sectionTitleSize: 30, sectionTitleColor: "#ffffff",
      serviceTitleSize: 26, serviceTitleColor: "#111114",
      serviceDescSize: 16, serviceDescColor: "#3f3f46"
    },
    effectMode: "smooth",
    services: DEFAULT_SERVICES
  };

  const clone = (o) => JSON.parse(JSON.stringify(o));
  const toArr = (v) => (!v ? [] : Array.isArray(v) ? v.filter(Boolean) : typeof v === "object" ? Object.values(v).filter(Boolean) : []);
  const esc = (s) => String(s ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");

  function norm(raw) {
    const b = clone(DEFAULT_CFG);
    if (!raw || typeof raw !== "object") return b;
    return {
      ...b,
      ...raw,
      colors: { ...b.colors, ...(raw.colors || {}) },
      typography: { ...b.typography, ...(raw.typography || {}) },
      services: "services" in raw && raw.services !== null
        ? toArr(raw.services).map((s, i) => ({
            id: s.id || `srv-${i + 1}`,
            name: s.name || `Service ${i + 1}`,
            description: s.description || "",
            orderText: s.orderText || "Tap Your Order",
            media: toArr(s.media).map((m, mi) => ({ id: m.id || `m-${i}-${mi}`, type: m.type || "image", caption: m.caption || "", src: m.src || "" }))
          }))
        : b.services
    };
  }

  function loadLocal() {
    try {
      const s = localStorage.getItem(CACHE_KEY);
      return s ? norm(JSON.parse(s)) : clone(DEFAULT_CFG);
    } catch {
      return clone(DEFAULT_CFG);
    }
  }

  function waUrl(num, serviceName) {
    const d = String(num || "94705537057").replace(/\D/g, "");
    const txt = serviceName
      ? `ආයුබෝවන් Tharanga Studio And Digital Color Lab! මට "${serviceName}" සේවාව සඳහා ඇණවුමක් (Order) ලබා ගැනීමට අවශ්‍යයි.`
      : `ආයුබෝවන් Tharanga Studio And Digital Color Lab! මට සේවාවන් පිළිබඳව විමසීමට / ඇණවුමක් කිරීමට අවශ්‍යයි.`;
    return `https://wa.me/${d}?text=${encodeURIComponent(txt)}`;
  }

  function ytEmbed(url) {
    if (!url) return null;
    const m1 = url.match(/[?&]v=([a-zA-Z0-9_-]{6,})/);
    if (m1) return `https://www.youtube.com/embed/${m1[1]}`;
    const m2 = url.match(/youtu\.be\/([a-zA-Z0-9_-]{6,})/);
    if (m2) return `https://www.youtube.com/embed/${m2[1]}`;
    return null;
  }

  function renderMedia(item) {
    const src = item.src || "";
    const cap = esc(item.caption || "");
    const isVid = item.type === "video" || src.startsWith("data:video/") || /\.(mp4|webm|ogg)(\?|$)/i.test(src) || /youtube\.com|youtu\.be/i.test(src);
    let mediaTag = "";
    if (isVid) {
      const emb = ytEmbed(src);
      mediaTag = emb
        ? `<iframe src="${esc(emb)}" title="${cap || "Video"}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`
        : `<video src="${esc(src)}" controls playsinline preload="metadata"></video>`;
    } else {
      mediaTag = `<img src="${esc(src)}" alt="${cap || "Image"}" loading="lazy" />`;
    }
    return `<article class="media-card">${mediaTag}${cap ? `<div class="media-card-caption">${cap}</div>` : ""}</article>`;
  }

  let activeTabId = null;
  let currentCfg = loadLocal();

  function renderTabs(cfg) {
    const bar = document.getElementById("service-tabs-bar");
    const box = document.getElementById("service-detail-box");
    if (!bar || !box) return;

    const list = cfg.services || [];
    if (!list.length) {
      bar.innerHTML = "";
      box.innerHTML = `<p class="empty-media-note">දැනට Services නැත.</p>`;
      return;
    }

    if (!activeTabId || !list.some((s) => s.id === activeTabId)) {
      activeTabId = list[0].id;
    }

    bar.innerHTML = list.map((s) => `
      <button type="button" role="tab" aria-selected="${s.id === activeTabId ? "true" : "false"}"
        class="service-tab-btn ${s.id === activeTabId ? "active" : ""}" data-id="${esc(s.id)}">
        ${esc(s.name)}
      </button>
    `).join("");

    bar.querySelectorAll(".service-tab-btn").forEach((b) => {
      b.addEventListener("click", () => {
        activeTabId = b.dataset.id;
        renderTabs(cfg);
      });
    });

    const cur = list.find((s) => s.id === activeTabId) || list[0];
    const mediaArr = toArr(cur.media);

    box.innerHTML = `
      <div class="service-detail-top">
        <div>
          <h3 class="service-detail-title">${esc(cur.name)}</h3>
          <p class="service-detail-desc">${esc(cur.description || "")}</p>
        </div>
        <a href="${esc(waUrl(cfg.whatsappNumber, cur.name))}" target="_blank" rel="noopener" class="btn tap-order-btn">
          ${esc(cur.orderText || "Tap Your Order")}
        </a>
      </div>
      <div class="service-media-grid">
        ${mediaArr.length ? mediaArr.map(renderMedia).join("") : `<p class="empty-media-note">මෙම සේවාව සඳහා Photos / Videos Control Panel එකෙන් Add කළ හැක.</p>`}
      </div>
    `;
  }

  function applyCfg(raw) {
    const cfg = norm(raw);
    currentCfg = cfg;
    const root = document.documentElement;
    const c = cfg.colors;
    const t = cfg.typography;

    root.setAttribute("data-effect", cfg.effectMode || "smooth");
    root.style.setProperty("--bg-color", c.bgColor);
    root.style.setProperty("--surface-color", c.surfaceColor);
    root.style.setProperty("--primary-red", c.primaryRed);
    root.style.setProperty("--accent-red", c.accentRed);
    root.style.setProperty("--card-light-bg", c.cardLightBg);
    root.style.setProperty("--card-light-text", c.cardLightText);

    root.style.setProperty("--font-body", FONTS[t.bodyFont] || FONTS.noto_sinhala);
    root.style.setProperty("--font-heading", FONTS[t.headingFont] || FONTS.noto_sinhala);

    root.style.setProperty("--brand-size", `${Number(t.brandSize) || 18}px`);
    root.style.setProperty("--brand-color", t.brandColor || "#ffffff");
    root.style.setProperty("--hero-size", `${Number(t.heroSize) || 42}px`);
    root.style.setProperty("--hero-color", t.heroColor || "#ffffff");
    root.style.setProperty("--hero-sub-size", `${Number(t.heroSubSize) || 17}px`);
    root.style.setProperty("--hero-sub-color", t.heroSubColor || "#f4f4f5");

    const alpha = Math.min(0.95, Math.max(0.05, Number(cfg.heroOverlayOpacity ?? 0.72)));
    root.style.setProperty("--hero-overlay", `rgba(11, 11, 13, ${alpha})`);
    root.style.setProperty("--hero-bg-image", cfg.heroBackground ? `url("${cfg.heroBackground.replaceAll('"', "%22")}")` : "none");

    root.style.setProperty("--section-title-size", `${Number(t.sectionTitleSize) || 30}px`);
    root.style.setProperty("--section-title-color", t.sectionTitleColor || "#ffffff");
    root.style.setProperty("--service-title-size", `${Number(t.serviceTitleSize) || 26}px`);
    root.style.setProperty("--service-title-color", t.serviceTitleColor || "#111114");
    root.style.setProperty("--service-desc-size", `${Number(t.serviceDescSize) || 16}px`);
    root.style.setProperty("--service-desc-color", t.serviceDescColor || "#3f3f46");

    document.title = cfg.pageTitle || cfg.studioName || "Tharanga Studio And Digital Color Lab";

    const setT = (id, v) => {
      const el = document.getElementById(id);
      if (el && v !== undefined && v !== null) el.textContent = v;
    };

    setT("site-brand-name", cfg.studioName);
    setT("hero-pill", cfg.heroPill);
    setT("hero-title", cfg.heroTitle);
    setT("hero-sub", cfg.heroSubtitle);
    setT("hero-cta-btn", cfg.heroCtaText);
    setT("hero-wa-btn", cfg.heroWaText);
    setT("services-tag", cfg.servicesTag);
    setT("services-heading", cfg.servicesHeading);
    setT("services-desc", cfg.servicesDesc);
    setT("contact-heading", cfg.contactHeading);
    setT("contact-desc", cfg.contactDesc);
    setT("contact-phone-display", cfg.phoneDisplay || "+94705537057");
    setT("info-card-title", cfg.infoCardTitle);
    setT("info-card-text", cfg.infoCardText);
    setT("footer-copy", cfg.footerCopyright);

    const generalWa = waUrl(cfg.whatsappNumber, "");
    const hWa = document.getElementById("hero-wa-btn");
    if (hWa) hWa.href = generalWa;
    const cWa = document.getElementById("contact-wa-btn");
    if (cWa) cWa.href = generalWa;
    const cCall = document.getElementById("contact-call-btn");
    if (cCall) cCall.href = `tel:${(cfg.phoneCall || cfg.phoneDisplay || "+94705537057").replace(/[^\d+]/g, "")}`;

    renderTabs(cfg);
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyCfg(currentCfg);

    const copyBtn = document.getElementById("copy-phone-btn");
    const copyFb = document.getElementById("copy-status");
    copyBtn?.addEventListener("click", async () => {
      const num = (currentCfg.phoneDisplay || "+94705537057").trim();
      try {
        await navigator.clipboard.writeText(num);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = num;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      if (copyFb) copyFb.textContent = `Copied: ${num}`;
      setTimeout(() => { if (copyFb) copyFb.textContent = ""; }, 3000);
    });

    window.addEventListener("storage", (e) => {
      if (e.key === CACHE_KEY && e.newValue) {
        try { applyCfg(JSON.parse(e.newValue)); } catch {}
      }
    });

    try {
      if (window.firebase && window.firebase.firestore) {
        if (!window.firebase.apps.length) window.firebase.initializeApp(FIREBASE_CFG);
        window.firebase.firestore().collection(FS_COL).doc(FS_DOC).onSnapshot((snap) => {
          if (snap.exists) {
            const d = snap.data();
            try { localStorage.setItem(CACHE_KEY, JSON.stringify(d)); } catch {}
            applyCfg(d);
          }
        });
      }
    } catch {}
  });
})();