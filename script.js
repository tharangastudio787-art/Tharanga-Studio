import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getFirestore, doc, onSnapshot } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const STORAGE_KEY = "tharangaStudioData";

// ඔයාගේ Firebase Config එක (ඇත්නම් මෙතන දාන්න)
const firebaseConfig = {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
};

const DEFAULT_DATA = {
    brandMain: "THARANGA",
    brandAccent: "STUDIO",
    pageTitle: "Tharanga Studio | Creative Printing & Framing",
    heroTitle: "කලාත්මක උසස් නිමාවකින් යුත් කල්පවතින ඡායාරූප සඳහා",
    heroSubtitle: "UV DT Print • Sublimation Print • Photo Frames • Light Frames",
    primaryBtnText: "අපගේ සේවාවන්",
    whatsappNumber: "94705537057",
    phoneDisplay: "070 553 7057",
    phoneRaw: "0705537057",
    footerTagline: "ඔබේ ඕනෑම ඇණවුමක් සඳහා අපව සම්බන්ධ කරගන්න",
    copyright: "© 2026 Tharanga Studio. All Rights Reserved.",
    developerCredit: "Developed by Savindu lakshan",
    services: {
        uvdt: [],
        sublimation: [],
        photoframe: [],
        lightframe: []
    },
    gallery: [],
    payment: {
        bankName: "",
        accName: "",
        accNumber: "",
        branch: "",
        note: ""
    }
};

function removeBadgeNodes() {
    document.querySelectorAll(
        '[class*="netlify"], [id*="netlify"], a[href*="netlify.com"], [data-netlify-badge], .netlify-badge, .powered-by-netlify'
    ).forEach((el) => {
        if (el && el.parentNode) el.remove();
    });

    document.querySelectorAll("*").forEach((el) => {
        if (el.shadowRoot) {
            el.shadowRoot
                .querySelectorAll('[class*="netlify"], [id*="netlify"], a[href*="netlify.com"]')
                .forEach((node) => node.remove());
        }
    });
}

removeBadgeNodes();
new MutationObserver(removeBadgeNodes).observe(document.documentElement, { childList: true, subtree: true });

function setText(id, val) {
    const el = document.getElementById(id);
    if (el && val !== undefined && val !== null) {
        el.textContent = val;
    }
}

function renderServiceGrid(containerId, items, waNum) {
    const grid = document.getElementById(containerId);
    if (!grid) return;
    grid.innerHTML = "";

    (items || []).forEach(item => {
        const card = document.createElement("div");
        card.className = "card";
        const msg = encodeURIComponent(`Hello Tharanga Studio, I want to order: ${item.title}`);
        card.innerHTML = `
            ${item.img ? `<img src="${item.img}" alt="${item.title}" class="service-img">` : ""}
            <div class="card-body">
                <h3>${item.title}</h3>
                <p>${item.desc || ""}</p>
                <a href="https://wa.me/${waNum}?text=${msg}" target="_blank" class="order-link">WhatsApp Order</a>
            </div>
        `;
        grid.appendChild(card);
    });
}

function renderGallery(items) {
    const container = document.getElementById("galleryContainer");
    if (!container) return;
    container.innerHTML = "";

    (items || []).forEach(media => {
        const box = document.createElement("div");
        box.className = "gallery-item";
        box.innerHTML = media.type === "video"
            ? `<video src="${media.src}" controls></video><div class="gallery-caption">${media.title || ""}</div>`
            : `<img src="${media.src}" alt="${media.title || ""}"><div class="gallery-caption">${media.title || ""}</div>`;
        container.appendChild(box);
    });
}

function renderPayment(payment) {
    const container = document.getElementById("paymentContainer");
    if (!container || !payment) return;
    container.innerHTML = `
        <div class="payment-details">
            ${payment.bankName ? `<p><strong>Bank:</strong> ${payment.bankName}</p>` : ""}
            ${payment.accName ? `<p><strong>Account Name:</strong> ${payment.accName}</p>` : ""}
            ${payment.accNumber ? `<p><strong>Account Number:</strong> ${payment.accNumber}</p>` : ""}
            ${payment.branch ? `<p><strong>Branch:</strong> ${payment.branch}</p>` : ""}
            ${payment.note ? `<p class="payment-note">${payment.note}</p>` : ""}
        </div>
    `;
}

function renderWebsite(incoming = {}) {
    const data = {
        ...DEFAULT_DATA,
        ...incoming,
        services: { ...DEFAULT_DATA.services, ...(incoming.services || {}) },
        payment: { ...DEFAULT_DATA.payment, ...(incoming.payment || {}) }
    };

    document.title = data.pageTitle || `${data.brandMain} ${data.brandAccent}`;
    setText("logoMain", data.brandMain);
    setText("logoAccent", data.brandAccent);
    setText("heroTitle", data.heroTitle);
    setText("heroSubtitle", data.heroSubtitle);
    setText("heroPrimaryBtn", data.primaryBtnText);

    const waUrl = `https://wa.me/${data.whatsappNumber}`;
    const heroWa = document.getElementById("heroWhatsappBtn");
    if (heroWa) heroWa.href = waUrl;

    const footerWa = document.getElementById("footerWhatsappLink");
    if (footerWa) footerWa.href = waUrl;
    setText("footerWhatsappText", `WhatsApp: ${data.phoneDisplay}`);

    const phoneLink = document.getElementById("footerPhoneLink");
    if (phoneLink) phoneLink.href = `tel:${data.phoneRaw}`;
    setText("footerPhoneText", data.phoneDisplay);

    setText("footerLogoMain", data.brandMain);
    setText("footerLogoAccent", data.brandAccent);
    setText("footerTagline", data.footerTagline);
    setText("footerCopyright", data.copyright);
    setText("developerCredit", data.developerCredit);

    renderServiceGrid("uvdtGrid", data.services.uvdt, data.whatsappNumber);
    renderServiceGrid("sublimationGrid", data.services.sublimation, data.whatsappNumber);
    renderServiceGrid("photoframeGrid", data.services.photoframe, data.whatsappNumber);
    renderServiceGrid("lightframeGrid", data.services.lightframe, data.whatsappNumber);
    renderGallery(data.gallery);
    renderPayment(data.payment);
}

window.filterServiceTab = function (category, btnEl) {
    document.querySelectorAll(".cat-tab").forEach(b => b.classList.remove("active"));
    if (btnEl) btnEl.classList.add("active");

    document.querySelectorAll(".service-group").forEach(group => {
        group.style.display = (category === "all" || group.dataset.group === category) ? "block" : "none";
    });
};

const initialLocal = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
renderWebsite(initialLocal);

window.addEventListener("storage", e => {
    if (e.key === STORAGE_KEY && e.newValue) {
        renderWebsite(JSON.parse(e.newValue));
    }
});

if (firebaseConfig.apiKey && firebaseConfig.projectId) {
    const app = initializeApp(firebaseConfig);
    const db = getFirestore(app);
    const docRef = doc(db, "studio", "websiteData");
    onSnapshot(docRef, snap => {
        if (snap.exists()) {
            const cloud = snap.data();
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cloud));
            renderWebsite(cloud);
        }
    });
}