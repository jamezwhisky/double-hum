(function () {
  const cfg = window.DOUBLE_HUM_CONFIG || {};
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
    btn_download_main: `Download Windows ${cfg.version || "v1.2.0"} (${cfg.fileSize || "18 MB"})`,
    btn_download_mac: `Download macOS Universal (${cfg.macFileSize || "AU / VST3 / App"})`,
    btn_android_apk: "Android Remote App (.apk)",
    btn_mirror: "Mirror Download",
    btn_share_preset: "+ Share Your Preset",
    btn_bug: "Report Bug / Feedback",
    btn_close: "Close",
    hero_eyebrow: `${(cfg.version || "v1.2.0").toUpperCase()} STUDIO TONE ENGINE • REAL CAB IRs + FDN REVERB + .NAM • FREE`,
    hero_title: "Double Hum — Free Guitar & Bass Multi-FX + .nam Loader",
    hero_sub: "Major v1.2.0 Studio Tone Overhaul for Windows 64-bit & macOS Universal! Real Measured Studio Cab IRs, 8-Line Modulated FDN Stereo Reverb, Passive Analog Tone Stacks + ADAA, Built-in DI Audition Player, Native .nam Loader, Dual-IR Blender, and Cloud Presets.",
    st_nam: "Neural Amp Modeler",
    st_amps: "Amps + Passive TS",
    st_dualir: "Real IRs + Dual-IR",
    st_cloud: "Cloud Presets",
    st_os: "AU / VST3 / App",
    st_free: "Forever Free",
    feat_heading: "Built for Practice, Studio Recording & Live Gigs",
    feat_sub: "v1.2.0 Studio Tone Overhaul — Real Measured Studio Cab IRs, 8-Line FDN Reverb, Passive Analog Tone Stacks + ADAA, Built-in DI Player, .nam Loader & macOS!",
    f1_t: "Real Measured Studio Cab IRs + Dual-IR Blender",
    f1_d: "All 24 built-in cabs are now powered by real 48 kHz studio microphone IR captures (Vintage 30, 1998 Greenback, Mesa 4x12, Celestion, Eminence, Ampeg Bass) instead of synthetic EQ, plus Dual-IR Blender with 0–2 ms phase delay.",
    f2_t: "8-Line FDN Studio Reverb & Passive Tone Stacks + ADAA",
    f2_d: "Brand-new 8-line Hadamard Modulated FDN Stereo Reverb (Room, Plate, Hall, Spring Drip, Cathedral, Shimmer Cloud) plus circuit-accurate Yeh/Smith Passive Tone Stacks (Fender, Tweed, Marshall, Mesa), 1st-order ADAA anti-aliasing, and 3-region Power Amp SIC.",
    f3_t: "Native .nam Loader + Built-in DI Audition Player",
    f3_d: "Load community .nam amp & pedal captures (WaveNet / A2 / LSTM / ConvNet) with -18 dB Auto-Normalize, and audition any preset instantly via the top-bar DI Test player (4 real recorded studio guitar/bass DI loops + custom .wav loader).",
    f4_t: "Single-File .dhpreset Bundles & Cloud Presets",
    f4_d: "Pack your entire rig, all 10 Scenes, custom IR A/B .wavs, and .nam models into one portable .dhpreset file. Browse, filter by Genre, and load community tones directly in the Cloud tab.",
    f5_t: "Windows & macOS Universal + 6 Languages + 3 Themes",
    f5_d: "Runs natively on Windows 64-bit (VST3/Standalone) and macOS Apple Silicon & Intel (AU/VST3/Standalone), with Wi-Fi QR Mobile Remote, 6 languages, Portrait mode, and 85%–200% Text Size.",
    f6_t: "40 Presets × 10 Shared-Board Scenes, 3 Wahs & Tuner",
    f6_d: "40 factory rigs with true Shared-Pedalboard 10-Scene switching (gear & knobs sync across scenes, bypass toggles per scene), 27 4x-OS drives, 3 MIDI Wahs, locked Master Volume, and FFT-YIN Tuner.",
    cloud_heading: "Cloud Presets — Community Tone Exchange by Genre",
    cloud_sub: "Download self-contained .dhpreset packs below or load them in 1 click directly inside Double Hum's Cloud tab! Each pack includes the full rig, 10 scenes, and any embedded IR/.nam files.",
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
    step1: "<strong>Windows (Standalone &amp; VST3):</strong> Extract <span class='code-pill'>DoubleHum_v1.2.0_Win64.zip</span> and launch <span class='code-pill'>Double Hum.exe</span>. For DAWs, copy <span class='code-pill'>Double Hum.vst3</span> into <span class='code-pill'>C:\\Program Files\\Common Files\\VST3\\</span>.",
    step2: "<strong>macOS Universal (AU / VST3 / App):</strong> Extract <span class='code-pill'>DoubleHum_v1.2.0_macOS_Universal.zip</span>, move <span class='code-pill'>Double Hum.app</span> to Applications, <span class='code-pill'>Double Hum.component</span> to <span class='code-pill'>~/Library/Audio/Plug-Ins/Components/</span>, and <span class='code-pill'>Double Hum.vst3</span> to <span class='code-pill'>~/Library/Audio/Plug-Ins/VST3/</span>.",
    step3: "<strong>Audio Setup &amp; Updates:</strong> Click <span class='code-pill'>AUDIO / ASIO</span> at the top-right to select your ASIO / CoreAudio interface, and use <span class='code-pill'>Options → Check for Updates</span> anytime.",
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

  // Capture initial Thai strings from DOM
  const TH = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    TH[el.getAttribute("data-i18n")] = el.innerHTML;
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

  // Cloud Presets state
  let cloudPresets = [];
  let cloudGenres = ["All Genres", "Rock", "Metal", "Clean", "Blues", "Thai Pop / Rock", "Indie", "Funk", "Jazz", "Worship", "Bass", "Ambient"];
  let activeGenre = "All Genres";
  let cloudQuery = "";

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
    const filtered = cloudPresets.filter((p) => {
      if (activeGenre !== "All Genres" && (p.genre || "").toLowerCase() !== activeGenre.toLowerCase()) return false;
      if (!q) return true;
      const hay = `${p.name || ""} ${p.author || ""} ${p.genre || ""} ${p.notes || ""}`.toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      const msg = lang === "en"
        ? "No presets match this filter yet. Be the first to share one!"
        : "ยังไม่มีพรีเซตในหมวดหมู่นี้ มาเป็นคนแรกที่แชร์โทนกันเถอะ!";
      grid.innerHTML = `<div class="panel" style="grid-column:1 / -1; text-align:center; color:var(--sand);">${msg}</div>`;
      return;
    }

    const dlLabel = lang === "en" ? "Download .dhpreset" : "โหลด .dhpreset";
    grid.innerHTML = filtered.map((p) => {
      const badges = [];
      if (p.hasNam) badges.push(`<span class="cloud-badge">.nam Included</span>`);
      if (p.hasIr) badges.push(`<span class="cloud-badge ir">Dual-IR Included</span>`);
      const sizeStr = p.sizeKb ? `${p.sizeKb} KB` : ".dhpreset";
      return `
        <article class="cloud-card">
          <div class="cloud-card-top">
            <span class="cloud-genre-tag">${escapeHtml(p.genre || "Rock")}</span>
            <div class="cloud-badges">${badges.join("")}</div>
          </div>
          <h4>${escapeHtml(p.name)}</h4>
          <div class="cloud-meta">by ${escapeHtml(p.author || "Community")}</div>
          <p class="cloud-notes">${escapeHtml(p.notes || "")}</p>
          <div class="cloud-card-foot">
            <span class="cloud-size">${escapeHtml(sizeStr)}</span>
            <a class="btn btn-ghost" style="padding:6px 14px; font-size:12.5px;" href="${escapeHtml(p.url)}" download>${dlLabel}</a>
          </div>
        </article>`;
    }).join("");
  }

  async function loadCloudCatalog() {
    renderCloudPills();
    try {
      const res = await fetch(`cloud_presets/index.json?t=${Date.now()}`);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      if (Array.isArray(data.genres) && data.genres.length) cloudGenres = data.genres;
      cloudPresets = Array.isArray(data.presets) ? data.presets : [];
      renderCloudPills();
      renderCloudCards();
    } catch (e) {
      const grid = document.getElementById("cloudGrid");
      if (grid) {
        grid.innerHTML = `<div class="panel" style="grid-column:1 / -1; text-align:center; color:var(--sand);">Cloud catalog will appear once hosted on GitHub Pages (or open the Cloud tab inside Double Hum v1.1.0).</div>`;
      }
    }
  }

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

  // Cloud search input
  document.getElementById("cloudSearchInput")?.addEventListener("input", (e) => {
    cloudQuery = e.target.value || "";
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
    }
  });

  // Start website in English by default + load live Cloud Presets catalog!
  applyLang("en");
  loadCloudCatalog();
})();
