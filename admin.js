// ඔයාගේ Admin Login විස්තර (අවශ්‍ය නම් මෙතනින් වෙනස් කරගන්න)
const ADMIN_USER = "admin";
const ADMIN_PASS = "tharangqaa123";

function checkAuth() {
    if (sessionStorage.getItem("tharangqaa_auth") === "ok") {
        document.getElementById("loginBox").style.display = "none";
        document.getElementById("dashboard").style.display = "block";
        loadAllAdminData();
    }
}

function loginAdmin() {
    const u = document.getElementById("username").value.trim();
    const p = document.getElementById("password").value.trim();
    if (u === ADMIN_USER && p === ADMIN_PASS) {
        sessionStorage.setItem("tharangqaa_auth", "ok");
        checkAuth();
    } else {
        document.getElementById("loginErr").innerText = "Username හෝ Password වැරදියි!";
    }
}

function logoutAdmin() {
    sessionStorage.removeItem("tharangqaa_auth");
    location.reload();
}

function switchTab(id, btn) {
    document.querySelectorAll(".panel-card").forEach(c => c.classList.remove("active"));
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.getElementById(id).classList.add("active");
    btn.classList.add("active");
}

function loadAllAdminData() {
    // Design
    const s = JSON.parse(localStorage.getItem("tharangqaaSettings")) || {};
    document.getElementById("primaryColor").value = s.primaryColor || "#e60000";
    document.getElementById("bgColor").value = s.bgColor || "#0d0d0d";
    document.getElementById("textColor").value = s.textColor || "#ffffff";
    document.getElementById("fontFamily").value = s.fontFamily || "'Poppins', sans-serif";
    document.getElementById("fontSize").value = s.fontSize || 16;
    document.getElementById("fontSizeVal").innerText = s.fontSize || 16;
    document.getElementById("heroTitleInput").value = s.heroTitle || "ඔබේ මතකයන්ට නව ජීවයක්";
    document.getElementById("heroSubtitleInput").value = s.heroSubtitle || "UV Printing • Mug & Crystal Printing • Photo Frames • Light Frames • Banners & Stickers";

    // Payment
    const p = JSON.parse(localStorage.getItem("tharangqaaPayment")) || {
        bankName: "Commercial Bank / Bank of Ceylon",
        accName: "Tharangqaa Studio",
        accNumber: "0000 0000 0000",
        branch: "Galle",
        note: "ගෙවීම් කළ පසු රිසිට්පත (Slip) 070 553 7057 අංකයට WhatsApp කරන්න."
    };
    document.getElementById("bankName").value = p.bankName;
    document.getElementById("accName").value = p.accName;
    document.getElementById("accNumber").value = p.accNumber;
    document.getElementById("bankBranch").value = p.branch;
    document.getElementById("paymentNote").value = p.note;

    renderAdminMediaList();
}

function saveDesign() {
    const data = {
        primaryColor: document.getElementById("primaryColor").value,
        bgColor: document.getElementById("bgColor").value,
        textColor: document.getElementById("textColor").value,
        fontFamily: document.getElementById("fontFamily").value,
        fontSize: document.getElementById("fontSize").value,
        heroTitle: document.getElementById("heroTitleInput").value,
        heroSubtitle: document.getElementById("heroSubtitleInput").value
    };
    localStorage.setItem("tharangqaaSettings", JSON.stringify(data));
    document.getElementById("designMsg").innerText = "Save වුණා! 'View Website' ඔබලා වෙනස්කම් බලන්න.";
}

function resetDesign() {
    localStorage.removeItem("tharangqaaSettings");
    loadAllAdminData();
    document.getElementById("designMsg").innerText = "Default Red, White & Black Theme එකට Reset වුණා!";
}

function uploadMedia() {
    const title = document.getElementById("mediaTitle").value.trim() || "Tharangqaa Studio";
    const file = document.getElementById("mediaFile").files[0];
    if (!file) {
        alert("කරුණාකර Photo එකක් හෝ Video එකක් තෝරන්න!");
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        const list = JSON.parse(localStorage.getItem("tharangqaaMedia")) || [];
        list.unshift({
            id: Date.now(),
            title: title,
            type: file.type.startsWith("video/") ? "video" : "image",
            src: e.target.result
        });
        try {
            localStorage.setItem("tharangqaaMedia", JSON.stringify(list));
            document.getElementById("mediaTitle").value = "";
            document.getElementById("mediaFile").value = "";
            document.getElementById("mediaMsg").innerText = "Upload වුණා!";
            renderAdminMediaList();
        } catch (err) {
            alert("File size එක වැඩියි! පොඩි Image එකක් හෝ කෙටි Video එකක් තෝරන්න.");
        }
    };
    reader.readAsDataURL(file);
}

function renderAdminMediaList() {
    const list = JSON.parse(localStorage.getItem("tharangqaaMedia")) || [];
    const box = document.getElementById("mediaList");
    box.innerHTML = "";
    list.forEach(item => {
        const preview = item.type === "video" ? `<video src="${item.src}"></video>` : `<img src="${item.src}">`;
        box.innerHTML += `
            <div class="media-card">
                ${preview}
                <div style="font-size:0.8rem; margin-top:6px;">${item.title}</div>
                <button class="del-btn" onclick="removeMedia(${item.id})"><i class="fas fa-trash"></i> Delete</button>
            </div>
        `;
    });
}

function removeMedia(id) {
    let list = JSON.parse(localStorage.getItem("tharangqaaMedia")) || [];
    list = list.filter(i => i.id !== id);
    localStorage.setItem("tharangqaaMedia", JSON.stringify(list));
    renderAdminMediaList();
}

function savePayment() {
    const p = {
        bankName: document.getElementById("bankName").value,
        accName: document.getElementById("accName").value,
        accNumber: document.getElementById("accNumber").value,
        branch: document.getElementById("bankBranch").value,
        note: document.getElementById("paymentNote").value
    };
    localStorage.setItem("tharangqaaPayment", JSON.stringify(p));
    document.getElementById("paymentMsg").innerText = "Payment Details Save වුණා!";
}

checkAuth();