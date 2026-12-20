(function () {
  const cfg = window.DOUBLE_HUM_CONFIG || {};
  const CLOUD_API = cfg.cloudApiUrl || "https://double-hum-cloud.vercel.app/api/presets";
  let lang = "th";

  const EN = {
    nav_features: "Features",
    nav_cloud: "Cloud Presets",
    nav_gallery: "Screenshots",
    nav_install: "Install & Keys",
    nav_donate: "Donate",
    btn_soda: "Support / Donate",
    btn_soda_lg: "Support Developer",
    btn_gumroad: "Support Worldwide via Gumroad (Card / PayPal)",
    btn_download_short: "Download Free",
    btn_download_main: `Download Windows ${cfg.version || "v1.3.0"} (${cfg.fileSize || "21 MB"})`,
    btn_download_mac: `Download macOS Universal (${cfg.macFileSize || "AU / VST3 / App"})`,
    btn_android_apk: "Android Remote App (.apk)",
    btn_mirror: "Mirror Download",
    btn_share_preset: "+ Upload Preset",
    btn_bug: "Report Bug / Feedback",
    btn_close: "Close",
    hero_eyebrow: `${(cfg.version || "v1.3.0").toUpperCase()} CLOUD STUDIO • 1-CLICK CLOUD PRESETS + IN-APP AUTO-UPDATE + .NAM • FREE`,
    hero_title: "Double Hum — Free Guitar & Bass Multi-FX + Live Cloud Presets",
    hero_sub: "New in v1.3.0! Real 1-click Live Cloud Presets (no account required, live Likes/Downloads + offline cache), seamless In-App Auto-Updater on Windows & macOS, Real Measured Studio Cab IRs, 8-Line FDN Reverb, Native .nam Loader & Built-in DI Test Player.",
    st_nam: "Neural Amp Modeler",
    st_amps: "Amps + Passive TS",
    st_dualir: "Real IRs + Dual-IR",
    st_cloud: "Live Cloud Presets",
    st_os: "AU / VST3 / App",
    st_free: "Forever Free",
    feat_heading: "Built for Practice, Studio Recording & Live Gigs",
    feat_sub: "New in v1.3.0 — Real 1-Click Cloud Presets (no login), Seamless In-App Auto-Updater (Win & Mac), Real Measured Studio Cab IRs, 8-Line FDN Reverb, .nam Loader & Built-in DI Player!",
    f4_t: "1-Click Live Cloud Presets (No Login + Offline Cache)",
    f4_d: "Upload self-contained .dhpreset packs (10 Scenes + embedded IRs/.nam) directly from inside Double Hum or this website in 1 click with no account required. Filter by Genre, Pickup, or .nam, sort by Popular / Most Liked / Newest, Like tones live, and save favorites to your User Bank.",
    f5_t: "Seamless In-App Auto-Updater (Windows & macOS)",
    f5_d: "Double Hum checks for updates automatically and shows a clean top-bar Update pill. Click once to download, extract, update Standalone + VST3/AU, and relaunch right inside the app — zero manual browser downloads!",
    f1_t: "Real Measured Studio Cab IRs + Dual-IR Blender",
    f1_d: "All 24 built-in cabs are powered by real 48 kHz studio microphone IR captures (Vintage 30, 1998 Greenback, Mesa 4x12, Celestion, Eminence, Ampeg Bass) instead of synthetic EQ, plus Dual-IR Blender with 0–2 ms phase delay.",
    f2_t: "8-Line FDN Studio Reverb & Passive Tone Stacks + ADAA",
    f2_d: "8-line Hadamard Modulated FDN Stereo Reverb (Room, Plate, Hall, Spring Drip, Cathedral, Shimmer Cloud) plus circuit-accurate Yeh/Smith Passive Tone Stacks (Fender, Tweed, Marshall, Mesa), 1st-order ADAA anti-aliasing, and 3-region Power Amp SIC.",
    f3_t: "Native .nam Loader + Built-in DI Audition Player",
    f3_d: "Load community .nam amp & pedal captures (WaveNet / A2 / LSTM / ConvNet) with -18 dB Auto-Normalize, and audition any preset instantly via the top-bar DI Test player (4 real recorded studio guitar/bass DI loops + custom .wav loader).",
    f6_t: "40 Presets × 10 Shared-Board Scenes, 3 Wahs & Mobile Remote",
    f6_d: "40 factory rigs with Shared-Pedalboard 10-Scene switching, 27 4x-OS drives, 3 MIDI Wahs, locked Master Volume, FFT-YIN Tuner, Wi-Fi QR & Android Bluetooth Remote, 6 languages, Portrait mode, and 200% font scale.",
    cloud_heading: "Live Cloud Presets — Share & Load Tones Instantly",
    cloud_sub: "Upload .dhpreset packs directly with zero login, or browse, like, and load them in 1 click right here or inside Double Hum v1.3.0's Cloud tab!",
    up_title: "Upload .dhpreset to Double Hum Cloud",
    up_sub: "Publish instantly with no account required — visible live in Double Hum v1.3.0 & Website! (Tip: You can also click Upload directly inside Double Hum's Cloud tab.)",
    up_drop: "Click or drag &amp; drop a <strong>.dhpreset</strong> file here (max 3.8 MB)",
    up_lbl_name: "Preset Name",
    up_lbl_author: "Author / Alias",
    up_lbl_genre: "Genre",
    up_lbl_pickup: "Pickup",
    up_lbl_tuning: "Tuning",
    up_lbl_notes: "Short Notes",
    up_btn_submit: "Publish to Cloud",
    gal_heading: "Real In-App Screenshots",
    gal_sub: "Click any screenshot to inspect full-screen details.",
    g1: "Wireless Mobile Remote • Wi-Fi QR & Android Bluetooth App with Real Icons",
    g2: "Portrait Vertical & Landscape Modes • 6 Languages & 85%–200% Font Scale",
    g3: "Wah & 10-Scene Control • Keyboard, MIDI CC/Note/PC & Expression Pedal",
    g4: "Obsidian Dark Theme • 27 4x-OS Drives, 6 Tone Stack EQs & 3 Noise Gates",
    g5: "Precision FFT-YIN Tuner with Live Spectrum & Drop Tuning Modes",
    g6: "Forest & Brass Theme • Parallel Split A/B, Dual-IR Blender & 100 Custom IR Bank",
    inst_heading: "Installation & Default Hotkeys",
    inst_sub: "Windows builds use a statically linked runtime (no VC++ needed) • macOS builds are Universal Binaries for Apple Silicon (M1–M4) & Intel.",
    inst_title: "Quick Setup (Windows & macOS)",
    step1: "<strong>Windows (Standalone &amp; VST3):</strong> Extract <span class='code-pill'>DoubleHum_v1.3.0_Win64.zip</span> and launch <span class='code-pill'>Double Hum.exe</span>. For DAWs, copy <span class='code-pill'>Double Hum.vst3</span> into <span class='code-pill'>C:\\Program Files\\Common Files\\VST3\\</span>.",
    step2: "<strong>macOS Universal (AU / VST3 / App):</strong> Extract <span class='code-pill'>DoubleHum_v1.3.0_macOS_Universal.zip</span>, move <span class='code-pill'>Double Hum.app</span> to Applications, <span class='code-pill'>Double Hum.component</span> to <span class='code-pill'>~/Library/Audio/Plug-Ins/Components/</span>, and <span class='code-pill'>Double Hum.vst3</span> to <span class='code-pill'>~/Library/Audio/Plug-Ins/VST3/</span>.",
    step3: "<strong>Audio Setup &amp; In-App Updates:</strong> Click <span class='code-pill'>AUDIO / ASIO</span> at the top-right to select ASIO / CoreAudio — future updates download and install right inside Double Hum with 1 click!",
    smartscreen_note: "<strong>SmartScreen / macOS Gatekeeper Notice:</strong> As an independent unsigned freeware release, Windows may show SmartScreen (click <strong>More info → Run anyway</strong>). On macOS, Right-Click → <strong>Open</strong> (or run <span class='code-pill'>xattr -cr \"Double Hum.app\"</span> in Terminal).",
    keys_title: "Default Keyboard & MIDI",
    k_s1: "Recall Scene S1 – S9",
    k_s10: "Recall Scene S10",
    k_pn: "Previous / Next Scene",
    k_tap: "Tap Tempo (BPM)",
    k_expr: "Expression Pedal (Wah)",
    k_wt: "Toggle Wah ON / OFF",
    k_ws: "Step Wah Toe / Heel",
    k_wr: "Toggle Wah Auto-Rock",
    keys_hint: "Rebind any key or MIDI CC / Note / Program Change inside Options → Scenes & Wah Control.",
    don_eyebrow: "100% FREE • OPTIONAL DONATIONWARE",
    don_title: "Enjoying Double Hum? Support the Developer!",
    don_desc: "Double Hum is 100% free with zero locked features. If it helps your practice or recordings, optional support via Gumroad (Card / PayPal worldwide) or PromptPay QR (Thailand) is deeply appreciated!",
    qr_cap: "PromptPay QR (Thailand)",
    qr_modal_title: "Support Double Hum",
    qr_modal_sub: "Support worldwide via Gumroad (Card / PayPal) or scan PromptPay QR in Thailand — thank you for supporting indie audio software!",
    footer_disc: "Double Hum is an independent original work and is not affiliated with or endorsed by any third-party hardware manufacturer."
  };

  // Capture initial Thai strings from DOM (plus Thai labels for upload modal)
  const TH = {
    up_title: "อัปโหลดไฟล์ .dhpreset ขึ้น Double Hum Cloud",
    up_sub: "เผยแพร่ทันทีไม่ต้องสมัครสมาชิก — แสดงสดทั้งในโปรแกรม Double Hum v1.3.0 และหน้าเว็บ! (หรือกดปุ่มอัปโหลดในแท็บ Cloud ของโปรแกรมได้เลย)",
    up_drop: "คลิกหรือลากไฟล์ <strong>.dhpreset</strong> มาวางที่นี่ (ไม่เกิน 3.8 MB)",
    up_lbl_name: "ชื่อพรีเซ็ต",
    up_lbl_author: "ชื่อผู้สร้าง / นามแฝง",
    up_lbl_genre: "แนวเพลง (Genre)",
    up_lbl_pickup: "ปิ๊กอัพ (Pickup)",
    up_lbl_tuning: "การตั้งสาย (Tuning)",
    up_lbl_notes: "คำอธิบายสั้นๆ",
    up_btn_submit: "อัปโหลดขึ้น Cloud ทันที"
  };
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (!TH[k]) TH[k] = el.innerHTML;
  });

  const SHOT_MAP = [
    ["01_FB_HERO_3Themes_Showcase.png", "01_EN_HERO_3Themes_Showcase.png"],
    ["02_FB_Mobile_Remote_App_BT_WiFi.png", "02_EN_Mobile_Remote_App_BT_WiFi.png"],
    ["03_FB_Portrait_And_ThaiUI.png", "03_EN_Portrait_And_Landscape.png"],
    ["04_FB_Wah_And_Scene_Control.png", "04_EN_Wah_And_Scene_Control.png"],
    ["05_FB_Obsidian_Drives_EQ_Gate.png", "05_EN_Obsidian_Drives_EQ_Gate.png"],
    ["06_FB_Precision_Tuner.png", "06_EN_Precision_Tuner.png"],
    ["07_FB_ForestBrass_Split_IR.png", "07_EN_ForestBrass_Split_IR.png"]
  ];

  // Live Cloud Presets state
  let cloudPresets = [];
  let cloudGenres = ["All Genres", "Rock", "Metal", "Clean", "Blues", "Thai Pop / Rock", "Indie", "Funk", "Jazz", "Worship", "Bass", "Ambient"];
  let activeGenre = "All Genres";
  let activePickup = "All";
  let activeSort = "popular";
  let namOnly = false;
  let cloudQuery = "";
  let cloudUsingLiveApi = false;

  const LIKES_KEY = "doublehum_cloud_likes_v1";
  let likedSet = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(LIKES_KEY) || "[]");
    if (Array.isArray(saved)) likedSet = new Set(saved);
  } catch (_) {}

  function persistLikes() {
    try { localStorage.setItem(LIKES_KEY, JSON.stringify([...likedSet])); } catch (_) {}
  }

  function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function renderCloudPills() {
    const host = document.getElementById("cloudGenrePills");
    if (!host) return;
    host.innerHTML = cloudGenres.map((g) => {
      const cls = g === activeGenre ? "genre-pill active" : "genre-pill";
      return `<button type="button" class="${cls}" data-genre="${escapeHtml(g)}">${escapeHtml(g)}</button>`;
    }).join("");
    host.querySelectorAll(".genre-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeGenre = btn.getAttribute("data-genre") || "All Genres";
        renderCloudPills();
        renderCloudCards();
      });
    });
  }

  function renderCloudCards() {
    const grid = document.getElementById("cloudGrid");
    if (!grid) return;
    const q = cloudQuery.trim().toLowerCase();
    let filtered = cloudPresets.filter((p) => {
      if (activeGenre !== "All Genres" && (p.genre || "").toLowerCase() !== activeGenre.toLowerCase()) return false;
      if (activePickup !== "All" && (p.pickup || "Any").toLowerCase() !== activePickup.toLowerCase()) return false;
      if (namOnly && !p.hasNam) return false;
      if (!q) return true;
      const hay = `${p.name || ""} ${p.author || ""} ${p.genre || ""} ${p.pickup || ""} ${p.tuning || ""} ${p.notes || ""}`.toLowerCase();
      return hay.includes(q);
    });

    if (activeSort === "likes") {
      filtered.sort((a, b) => (b.likes || 0) - (a.likes || 0) || (b.downloads || 0) - (a.downloads || 0));
    } else if (activeSort === "newest") {
      filtered.sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
    } else {
      filtered.sort((a, b) => {
        const sa = (a.likes || 0) * 3 + (a.downloads || 0);
        const sb = (b.likes || 0) * 3 + (b.downloads || 0);
        return sb - sa || String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
      });
    }

    if (!filtered.length) {
      const msg = lang === "en"
        ? "No presets match this filter yet. Click '+ Upload Preset' to share the first one!"
        : "ยังไม่มีพรีเซ็ตในหมวดหมู่นี้ กด '+ อัปโหลดพรีเซ็ต' เพื่อแชร์โทนแรกได้เลย!";
      grid.innerHTML = `<div class="panel" style="grid-column:1 / -1; text-align:center; color:var(--sand);">${msg}</div>`;
      return;
    }

    const dlLabel = lang === "en" ? "Download" : "ดาวน์โหลด";
    grid.innerHTML = filtered.map((p) => {
      const badges = [];
      if (p.hasNam) badges.push(`<span class="cloud-badge">.nam</span>`);
      if (p.hasIr) badges.push(`<span class="cloud-badge ir">Dual-IR</span>`);
      const chips = [];
      if (p.pickup && p.pickup !== "Any") chips.push(`<span class="cloud-chip">${escapeHtml(p.pickup)}</span>`);
      if (p.tuning) chips.push(`<span class="cloud-chip">${escapeHtml(p.tuning)}</span>`);
      const sizeStr = p.sizeKb ? `${p.sizeKb} KB` : ".dhpreset";
      const isLiked = likedSet.has(p.id);
      const likes = Number(p.likes || 0);
      const dls = Number(p.downloads || 0);
      return `
        <article class="cloud-card" data-id="${escapeHtml(p.id)}">
          <div class="cloud-card-top">
            <span class="cloud-genre-tag">${escapeHtml(p.genre || "Rock")}</span>
            <div class="cloud-badges">${badges.join("")}</div>
          </div>
          <h4>${escapeHtml(p.name)}</h4>
          <div class="cloud-meta">by ${escapeHtml(p.author || "Community")} · ${escapeHtml(sizeStr)}</div>
          ${chips.length ? `<div class="cloud-chip-row">${chips.join("")}</div>` : ""}
          <p class="cloud-notes">${escapeHtml(p.notes || "")}</p>
          <div class="cloud-card-foot">
            <div class="cloud-stats">
              <button type="button" class="cloud-like-btn ${isLiked ? "liked" : ""}" data-like-id="${escapeHtml(p.id)}" title="Like preset">
                <span>${isLiked ? "♥" : "♡"}</span>
                <span class="like-num">${likes}</span>
              </button>
              <span class="cloud-dl-count" title="Downloads">↓ <span class="dl-num">${dls}</span></span>
            </div>
            <a class="btn btn-ghost cloud-dl-btn" data-dl-id="${escapeHtml(p.id)}" style="padding:6px 14px; font-size:12.5px;" href="${escapeHtml(p.url)}" download>${dlLabel}</a>
          </div>
        </article>`;
    }).join("");

    // Bind live Like buttons
    grid.querySelectorAll(".cloud-like-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-like-id");
        if (!id) return;
        const already = likedSet.has(id);
        const action = already ? "unlike" : "like";
        if (already) likedSet.delete(id);
        else likedSet.add(id);
        persistLikes();

        const target = cloudPresets.find((x) => x.id === id);
        if (target) target.likes = already ? Math.max(0, (target.likes || 0) - 1) : (target.likes || 0) + 1;
        renderCloudCards();

        if (cloudUsingLiveApi) {
          try {
            const res = await fetch(`${CLOUD_API}/${encodeURIComponent(id)}/like`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ action })
            });
            if (res.ok) {
              const data = await res.json();
              if (target && typeof data.likes === "number") {
                target.likes = data.likes;
                renderCloudCards();
              }
            }
          } catch (_) {}
        }
      });
    });

    // Bind live Download counter tracking
    grid.querySelectorAll(".cloud-dl-btn").forEach((a) => {
      a.addEventListener("click", () => {
        const id = a.getAttribute("data-dl-id");
        const target = cloudPresets.find((x) => x.id === id);
        if (target) {
          target.downloads = (target.downloads || 0) + 1;
          const card = a.closest(".cloud-card");
          const numEl = card?.querySelector(".dl-num");
          if (numEl) numEl.textContent = String(target.downloads);
        }
        if (cloudUsingLiveApi && id) {
          fetch(`${CLOUD_API}/${encodeURIComponent(id)}/download`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: "{}"
          }).catch(() => {});
        }
      });
    });
  }

  async function loadCloudCatalog(forceFresh = false) {
    renderCloudPills();
    // 1. Try Live Vercel Cloud API first
    try {
      const qs = forceFresh ? `?fresh=1&t=${Date.now()}` : `?t=${Date.now()}`;
      const res = await fetch(`${CLOUD_API}${qs}`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.genres) && data.genres.length) cloudGenres = data.genres;
        cloudPresets = Array.isArray(data.presets) ? data.presets : [];
        cloudUsingLiveApi = true;
        renderCloudPills();
        renderCloudCards();
        return;
      }
    } catch (_) {}

    // 2. Graceful fallback to static GitHub Pages catalog
    try {
      const res = await fetch(`cloud_presets/index.json?t=${Date.now()}`);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      if (Array.isArray(data.genres) && data.genres.length) cloudGenres = data.genres;
      cloudPresets = Array.isArray(data.presets) ? data.presets : [];
      cloudUsingLiveApi = false;
      renderCloudPills();
      renderCloudCards();
    } catch (_) {
      const grid = document.getElementById("cloudGrid");
      if (grid) {
        grid.innerHTML = `<div class="panel" style="grid-column:1 / -1; text-align:center; color:var(--sand);">Cloud catalog temporarily offline — open the Cloud tab inside Double Hum v1.3.0 to refresh.</div>`;
      }
    }
  }

  // Direct In-Browser .dhpreset Upload Modal (Zero Login!)
  let parsedUploadBundle = null;
  const uploadModal = document.getElementById("uploadModal");
  const uploadFileInput = document.getElementById("uploadFileInput");
  const uploadDropzone = document.getElementById("uploadDropzone");
  const uploadDropText = document.getElementById("uploadDropText");
  const uploadStatus = document.getElementById("uploadStatus");
  const uploadSubmitBtn = document.getElementById("uploadSubmitBtn");

  function setUploadStatus(msg, cls = "") {
    if (!uploadStatus) return;
    uploadStatus.className = "upload-status" + (cls ? " " + cls : "");
    uploadStatus.textContent = msg;
  }

  function handlePresetFile(file) {
    if (!file) return;
    if (file.size > 3_900_000) {
      parsedUploadBundle = null;
      setUploadStatus(lang === "en" ? "File exceeds 3.8 MB Cloud limit." : "ขนาดไฟล์เกินลิมิต 3.8 MB ของ Cloud", "err");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const obj = JSON.parse(String(reader.result || ""));
        if (obj.format !== "doublehum-bundle-v1" || !String(obj.rigXml || "").includes("<DOUBLE_HUM_STATE")) {
          throw new Error("Invalid .dhpreset format");
        }
        parsedUploadBundle = obj;
        const assets = Array.isArray(obj.assets) ? obj.assets : [];
        const hasNam = assets.some((a) => a && a.role === "nam");
        const hasIr = assets.some((a) => a && (a.role === "irA" || a.role === "irB"));
        const kb = Math.max(1, Math.round(file.size / 1024));
        const tags = [hasNam ? ".nam" : "", hasIr ? "IR" : ""].filter(Boolean).join(" + ");
        if (uploadDropText) {
          uploadDropText.innerHTML = `<strong>✓ ${escapeHtml(file.name)}</strong> (${kb} KB${tags ? " · " + tags : ""})`;
        }
        const setVal = (id, v) => { const el = document.getElementById(id); if (el && v) el.value = v; };
        setVal("upName", obj.name || file.name.replace(/\.dhpreset$/i, ""));
        setVal("upAuthor", obj.author || "Guitarist");
        if (obj.genre) setVal("upGenre", obj.genre);
        if (obj.pickup) setVal("upPickup", obj.pickup);
        if (obj.tuning) setVal("upTuning", obj.tuning);
        setVal("upNotes", obj.notes || "");
        setUploadStatus(lang === "en" ? "Ready to publish!" : "ตรวจสอบไฟล์ผ่านแล้ว พร้อมอัปโหลด!", "ok");
      } catch (_) {
        parsedUploadBundle = null;
        setUploadStatus(lang === "en" ? "Invalid .dhpreset file. Export a .dhpreset from Double Hum first." : "ไฟล์ .dhpreset ไม่ถูกต้อง กรุณากด Export จากโปรแกรม Double Hum", "err");
      }
    };
    reader.readAsText(file);
  }

  document.getElementById("cloudUploadBtn")?.addEventListener("click", () => {
    setUploadStatus("");
    uploadModal?.classList.add("open");
  });
  ["uploadClose", "uploadCancelBtn"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", () => uploadModal?.classList.remove("open"));
  });
  uploadModal?.addEventListener("click", (e) => { if (e.target === uploadModal) uploadModal.classList.remove("open"); });
  uploadFileInput?.addEventListener("change", (e) => handlePresetFile(e.target.files?.[0]));

  if (uploadDropzone) {
    ["dragenter", "dragover"].forEach((ev) => uploadDropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      uploadDropzone.classList.add("dragover");
    }));
    ["dragleave", "drop"].forEach((ev) => uploadDropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      uploadDropzone.classList.remove("dragover");
    }));
    uploadDropzone.addEventListener("drop", (e) => handlePresetFile(e.dataTransfer?.files?.[0]));
  }

  uploadSubmitBtn?.addEventListener("click", async () => {
    if (!parsedUploadBundle) {
      setUploadStatus(lang === "en" ? "Please choose a .dhpreset file first." : "กรุณาเลือกไฟล์ .dhpreset ก่อนครับ", "err");
      return;
    }
    const payload = {
      name: (document.getElementById("upName")?.value || "").trim() || "Untitled Tone",
      author: (document.getElementById("upAuthor")?.value || "").trim() || "Guitarist",
      genre: document.getElementById("upGenre")?.value || "Rock",
      pickup: document.getElementById("upPickup")?.value || "Any",
      tuning: document.getElementById("upTuning")?.value || "Standard",
      notes: (document.getElementById("upNotes")?.value || "").trim(),
      bundle: parsedUploadBundle
    };

    uploadSubmitBtn.disabled = true;
    setUploadStatus(lang === "en" ? "Uploading to Double Hum Cloud..." : "กำลังอัปโหลดขึ้น Double Hum Cloud...");

    try {
      const res = await fetch(CLOUD_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data.error || `HTTP ${res.status}`);
      }
      setUploadStatus(
        data.duplicate
          ? (lang === "en" ? "This exact preset is already live in Cloud!" : "พรีเซ็ตชุดนี้มีอยู่บน Cloud แล้ว!")
          : (lang === "en" ? "Published live to Double Hum Cloud! Refreshing..." : "อัปโหลดขึ้น Cloud สำเร็จแล้ว! กำลังรีเฟรชรายการ..."),
        "ok"
      );
      parsedUploadBundle = null;
      if (uploadFileInput) uploadFileInput.value = "";
      await loadCloudCatalog(true);
      setTimeout(() => uploadModal?.classList.remove("open"), 1100);
    } catch (err) {
      setUploadStatus((lang === "en" ? "Upload failed: " : "อัปโหลดไม่สำเร็จ: ") + (err?.message || "Network error"), "err");
    } finally {
      uploadSubmitBtn.disabled = false;
    }
  });

  function applyLang(nextLang) {
    lang = nextLang;
    document.documentElement.lang = lang;
    const dict = lang === "en" ? EN : TH;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.innerHTML = dict[k];
    });
    const searchEl = document.getElementById("cloudSearchInput");
    if (searchEl) {
      searchEl.placeholder = lang === "en" ? "Search tone, author, amp..." : "ค้นหาชื่อโทน, ผู้สร้าง, แอมป์...";
    }
    renderCloudCards();

    // Swap promo screenshots between English (shots_en) and Thai (shots)
    document.querySelectorAll("[data-lightbox]").forEach((el) => {
      const cur = el.getAttribute("data-lightbox") || "";
      for (const [thFn, enFn] of SHOT_MAP) {
        if (cur.endsWith(thFn) || cur.endsWith(enFn)) {
          const nextSrc = lang === "en" ? `assets/shots_en/${enFn}` : `assets/shots/${thFn}`;
          el.setAttribute("data-lightbox", nextSrc);
          const img = el.querySelector("img");
          if (img) img.src = nextSrc;
          break;
        }
      }
    });
    const langBtn = document.getElementById("langBtn");
    if (langBtn) langBtn.textContent = lang === "en" ? "ไทย" : "EN";
  }

  // Wire config values
  const dlUrl = cfg.downloadUrl || "#install";
  ["navDownloadBtn", "heroDownloadBtn", "bottomDownloadBtn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = dlUrl;
  });

  if (cfg.macDownloadUrl) {
    const mac = document.getElementById("macDownloadBtn");
    if (mac) { mac.href = cfg.macDownloadUrl; mac.style.display = "inline-flex"; }
  }
  if (cfg.gumroadUrl) {
    ["gumroadDonateBtn", "gumroadModalBtn"].forEach((id) => {
      const g = document.getElementById(id);
      if (g) g.href = cfg.gumroadUrl;
    });
  }
  if (cfg.androidApkUrl) {
    const apk = document.getElementById("androidApkBtn");
    if (apk) { apk.href = cfg.androidApkUrl; apk.style.display = "inline-flex"; }
  }
  if (cfg.mirrorUrl) {
    const m = document.getElementById("mirrorBtn");
    if (m) { m.href = cfg.mirrorUrl; m.style.display = "inline-flex"; }
  }
  if (cfg.facebookUrl) {
    const fb = document.getElementById("fbPageBtn");
    if (fb) { fb.href = cfg.facebookUrl; fb.style.display = "inline-flex"; }
  }
  if (cfg.bugReportUrl) {
    const bug = document.getElementById("bugBtn");
    if (bug) { bug.href = cfg.bugReportUrl; bug.style.display = "inline-flex"; }
  }

  const plat = document.getElementById("platformMeta");
  if (plat && cfg.platform) plat.textContent = cfg.platform;

  const sha = cfg.sha256 || "";
  const shaShort = document.getElementById("shaShort");
  if (shaShort && sha.length >= 16) {
    shaShort.textContent = sha.slice(0, 8) + "..." + sha.slice(-8);
  }

  const copyShaBtn = document.getElementById("copyShaBtn");
  if (copyShaBtn && sha) {
    copyShaBtn.addEventListener("click", () => {
      navigator.clipboard?.writeText(sha);
      const orig = shaShort.textContent;
      shaShort.textContent = lang === "en" ? "Copied!" : "คัดลอกแล้ว!";
      setTimeout(() => { shaShort.textContent = orig; }, 1600);
    });
  }

  // Cloud filters & sort
  document.getElementById("cloudSearchInput")?.addEventListener("input", (e) => {
    cloudQuery = e.target.value || "";
    renderCloudCards();
  });
  document.getElementById("cloudSortSelect")?.addEventListener("change", (e) => {
    activeSort = e.target.value || "popular";
    renderCloudCards();
  });
  document.getElementById("cloudPickupSelect")?.addEventListener("change", (e) => {
    activePickup = e.target.value || "All";
    renderCloudCards();
  });
  document.getElementById("cloudNamToggle")?.addEventListener("click", (e) => {
    namOnly = !namOnly;
    e.currentTarget.classList.toggle("active", namOnly);
    renderCloudCards();
  });

  // Language toggle
  document.getElementById("langBtn")?.addEventListener("click", () => {
    applyLang(lang === "th" ? "en" : "th");
  });

  // Lightbox modal
  const lbModal = document.getElementById("lightboxModal");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCap");
  document.querySelectorAll("[data-lightbox]").forEach((el) => {
    el.addEventListener("click", () => {
      lbImg.src = el.getAttribute("data-lightbox");
      lbCap.textContent = el.getAttribute("data-cap") || "";
      lbModal.classList.add("open");
    });
  });
  document.getElementById("lightboxClose")?.addEventListener("click", () => lbModal.classList.remove("open"));
  lbModal?.addEventListener("click", (e) => { if (e.target === lbModal) lbModal.classList.remove("open"); });

  // Donate QR modal
  const dnModal = document.getElementById("donateModal");
  ["navDonateBtn", "heroDonateBtn"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", () => dnModal.classList.add("open"));
  });
  document.getElementById("donateClose")?.addEventListener("click", () => dnModal.classList.remove("open"));
  dnModal?.addEventListener("click", (e) => { if (e.target === dnModal) dnModal.classList.remove("open"); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      lbModal?.classList.remove("open");
      dnModal?.classList.remove("open");
      uploadModal?.classList.remove("open");
    }
  });

  // Start website in English by default + load live Cloud Presets catalog!
  applyLang("en");
  loadCloudCatalog();
})();
