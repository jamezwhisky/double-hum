(function () {
  const cfg = window.DOUBLE_HUM_CONFIG || {};
  let lang = "th";

  const EN = {
    nav_features: "Features",
    nav_gallery: "Screenshots",
    nav_install: "Install & Keys",
    nav_donate: "Donate",
    btn_soda: "Support / Donate",
    btn_soda_lg: "Support Developer",
    btn_gumroad: "Support Worldwide via Gumroad (Card / PayPal)",
    btn_download_short: "Download Free",
    btn_download_main: `Download Double Hum ${cfg.version || "v1.0.1"} (${cfg.fileSize || "15.3 MB"})`,
    btn_android_apk: "Android Remote App (.apk)",
    btn_mirror: "Mirror Download",
    btn_bug: "Report Bug / Feedback",
    btn_close: "Close",
    hero_eyebrow: `${(cfg.version || "v1.0.1").toUpperCase()} RELEASE • WINDOWS 64-BIT • FREE / DONATIONWARE`,
    hero_title: "Double Hum — Free Guitar & Bass Multi-FX Workstation",
    hero_sub: "Standalone (.exe) + VST3 plugin for Windows 64-bit. Extract and play immediately — zero runtime dependencies, zero nag screens, 100% free donationware.",
    st_amps: "Guitar & Bass Amps",
    st_drives: "4x OS Drive Pedals",
    st_scenes: "Ready Tones (40×10)",
    st_irs: "Custom IR Bank Slots",
    st_wah: "Wahs + MIDI CC 11",
    st_free: "Forever Free",
    feat_heading: "Built for Practice, Studio Recording & Live Gigs",
    feat_sub: "100% original clean-room DSP with model-specific amp knobs, dynamic pick response, and parallel stereo routing.",
    f1_t: "53 Amps & 27 4x-OS Drives",
    f1_d: "From glassy cleans and classic Brit 800 '81 crunch to modern high-gain, djent, and 10 dedicated bass heads, paired with 27 drives/fuzzes including Golden Horseman & PG-Fourteen FET Drive.",
    f2_t: "40 Presets × 10 Song Scenes (400 Tones)",
    f2_d: "20 International + 20 Thai rock & pop presets. Every preset includes 10 tailored Scenes (S1–S10) covering rhythm, clean intro, lead solo, wah, and ambient parts.",
    f3_t: "Parallel Split A/B & 100 Custom IRs",
    f3_d: "12 free-routing slots with parallel Path A/B splitting for dual cabs or dual amps, 24 built-in cabs + 14 studio mics (dual-mic blend & phase invert), plus a 100-slot .wav IR loader.",
    f4_t: "3 Wah Models + MIDI Expression Pedal",
    f4_d: "Cry-Vintage 95, Clyde McCoy 67, and Bad-Horsie Modern wahs with continuous MIDI Expression Pedal (CC 0–127), Auto-Engage, heel/toe invert, and Auto-Rock sweep.",
    f5_t: "6 Boutique EQs, 3 Gates & Stereo Mod",
    f5_d: "7-Band Graphic EQ + 5 modular amp/pedal tone stacks, Dual Envelope DI-Sidechain Gate, 3-mode JFET Clamp Gate, and cubic-interpolated Chorus / Through-Zero Flanger / 3D Rotary.",
    f6_t: "FFT-YIN Tuner • 3 Themes • TH/EN UI",
    f6_d: "4096-pt FFT-YIN tuner accurate to +/-0.07 cents with live harmonic spectrum and Drop tuning presets. Switch between Ivory, Obsidian, and Forest & Brass themes anytime.",
    gal_heading: "Real In-App Screenshots",
    gal_sub: "Click any screenshot to inspect full-screen details.",
    g1: "Wireless Mobile Remote • Wi-Fi QR & Android Bluetooth App with Real Icons",
    g2: "Portrait Vertical & Landscape Modes • Full Thai / English Interface",
    g3: "Wah & 10-Scene Control • Keyboard, MIDI CC/Note/PC & Expression Pedal",
    g4: "Obsidian Dark Theme • 27 4x-OS Drives, 6 Tone Stack EQs & 3 Noise Gates",
    g5: "Precision FFT-YIN Tuner with Live Spectrum & Drop Tuning Modes",
    g6: "Forest & Brass Theme • Parallel Split A/B Dual Cab & 100 Custom IR Bank",
    inst_heading: "Installation & Default Hotkeys",
    inst_sub: "Statically linked runtime — works out of the box with no extra VC++ Redistributable required.",
    inst_title: "3-Step Quick Setup",
    step1: "<strong>Standalone:</strong> Extract <span class='code-pill'>DoubleHum_v1.0.1_Win64.zip</span> and launch <span class='code-pill'>Double Hum.exe</span>.",
    step2: "<strong>VST3 Plugin:</strong> Copy the entire <span class='code-pill'>Double Hum.vst3</span> folder into <span class='code-pill'>C:\\Program Files\\Common Files\\VST3\\</span> and rescan plugins in your DAW.",
    step3: "<strong>Audio Setup:</strong> Click <span class='code-pill'>AUDIO / ASIO</span> at the top-right to choose your ASIO interface or Windows Audio (WASAPI).",
    smartscreen_note: "<strong>Windows SmartScreen Notice:</strong> As an independent unsigned freeware release, Windows may show 'Windows protected your PC'. Click <strong>More info → Run anyway</strong> and verify the SHA-256 checksum above.",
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

  function applyLang(nextLang) {
    lang = nextLang;
    document.documentElement.lang = lang;
    const dict = lang === "en" ? EN : TH;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.innerHTML = dict[k];
    });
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

  // Start website in English by default (visitors can switch to Thai anytime!)
  applyLang("en");
})();
