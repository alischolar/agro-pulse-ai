(() => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navLinks.classList.toggle("open", !isOpen);
  });
  navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }));

  const previewContent = document.querySelector("#preview-content");
  const previewCaption = document.querySelector("#preview-caption");
  const clipScreens = [
    previewContent.innerHTML,
    `<div class="clip-scene leaf-scene">
      <div class="leaf-camera"><img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="Close-up green crop leaves being checked by the AI camera" loading="lazy"><span class="camera-label">LIVE LEAF SCAN</span><span class="detection-ring"></span><span class="camera-focus">◉</span><span class="camera-corner corner-one"></span><span class="camera-corner corner-two"></span><div class="camera-foot">BLOCK 04 · LEAF 18 <span>● CAPTURED</span></div></div>
      <div class="clip-insight"><span class="scene-kicker">PULSE VISION · 2 SEC AGO</span><div class="disease-status"><span>!</span><b>Early stress<br>detected</b></div><div class="confidence-value">87<small>%</small><span>confidence</span></div><div class="insight-rule"></div><b class="insight-title">Possible early blight</b><p>Small spotted pattern on lower canopy. Scout Block 4 within 24 hours.</p><span class="insight-action">VIEW FIELD NOTE <i>↗</i></span></div>
    </div>`,
    `<div class="clip-scene translation-scene">
      <div class="translation-header"><span class="scene-kicker">FIELD TEAM · BLOCK 04</span><span class="translation-live"><i></i> LIVE TRANSLATION</span></div>
      <div class="language-switch"><span class="selected-language">UZ Ўзбекча</span><span>RU Русский</span><span>EN English</span></div>
      <div class="voice-message grower-message"><span class="speaker-avatar">A</span><div><span class="speaker-label">Aziz · FIELD SCOUT</span><p>Barglarning pastki qismida dog'lar bor.</p><small>There are spots on the underside of the leaves.</small></div><span class="message-time">09:42</span></div>
      <div class="voice-message translated-message"><span class="speaker-avatar ai-avatar">✳</span><div><span class="speaker-label">AGRO PULSE · ENGLISH</span><p>Check the lower canopy in Block 4.</p><small>Translated to English · Russian available</small></div><span class="message-check">✓</span></div>
      <div class="translation-footer"><span>◉ &nbsp; Tap to speak</span><span>UZ &nbsp; → &nbsp; EN <i>✳</i></span></div>
    </div>`,
    `<div class="clip-scene irrigation-scene">
      <div class="ndvi-panel"><div class="ndvi-top"><span class="scene-kicker">NORTH FARM · SATELLITE VIEW</span><span>NDVI <b>0.72</b> <i>●</i></span></div><div class="ndvi-field"><span class="ndvi-cell cell-a"></span><span class="ndvi-cell cell-b"></span><span class="ndvi-cell cell-c"></span><span class="ndvi-cell cell-d"></span><span class="ndvi-cell cell-e"></span><span class="ndvi-cell cell-f"></span><span class="ndvi-cell cell-g"></span><span class="ndvi-cell cell-h"></span><span class="ndvi-point">4</span><span class="ndvi-scale">LOW <i></i> HEALTHY <i></i> HIGH</span></div><div class="ndvi-map-footer"><span>◈ 12 zones mapped</span><span>Updated 06:12 today</span></div></div>
      <div class="irrigation-analysis"><span class="scene-kicker">ZONE ANALYSIS</span><h3>Block 4, East</h3><span class="analysis-chip">ACTION ADVISED</span><div class="analysis-stat"><span>Vegetation index</span><b>0.41 <i>↓</i></b></div><div class="analysis-stat"><span>Root-zone moisture</span><b>31%</b></div><div class="analysis-stat"><span>Recommended water</span><b>18 mm</b></div><div class="irrigation-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><p>Prioritize this zone before 14:00.</p></div>
    </div>`,
    `<div class="clip-scene plan-scene">
      <div class="plan-header"><div><span class="scene-kicker">MONDAY · JUNE 16</span><h3>Your 06:00 field plan <span>✳</span></h3></div><span class="plan-weather">☀ &nbsp; 28° <small>Clear until 4 PM</small></span></div>
      <div class="plan-summary"><b>3 actions</b><span>prioritized across 12 fields</span><div><i></i><i></i><i></i></div></div>
      <div class="plan-task urgent-task"><span class="task-time">01</span><span class="task-icon">↗</span><div><b>Irrigate Block 4</b><small>Moisture is at 31% · Apply 18 mm</small></div><span class="task-priority">HIGH</span></div>
      <div class="plan-task"><span class="task-time">02</span><span class="task-icon scout-icon">⌖</span><div><b>Scout East 2</b><small>Possible crop stress · Check lower leaves</small></div><span class="task-priority normal-priority">SCOUT</span></div>
      <div class="plan-task"><span class="task-time">03</span><span class="task-icon weather-icon-small">☼</span><div><b>Hold West 1 irrigation</b><small>Rain expected tomorrow morning</small></div><span class="task-priority normal-priority">WEATHER</span></div>
      <div class="plan-footer"><span>✳ Generated from live field data</span><span>VIEW ALL ACTIONS &nbsp; →</span></div>
    </div>`,
  ];
  const clipCaptions = [
    "01 / 05 — Your whole farm, at a glance.",
    "02 / 05 — A closer look catches the first signs.",
    "03 / 05 — Everyone on the same page.",
    "04 / 05 — From satellite view to field action.",
    "05 / 05 — A better start, every morning.",
  ];
  document.querySelectorAll(".playlist-item").forEach((item) => {
    item.addEventListener("click", () => {
      const selected = Number(item.dataset.clip);
      if (!Number.isInteger(selected) || selected < 0 || selected >= clipScreens.length) return;
      document.querySelectorAll(".playlist-item").forEach((button, index) => {
        const active = index === selected;
        button.classList.toggle("active", active);
        button.setAttribute("aria-selected", String(active));
      });
      previewContent.innerHTML = clipScreens[selected];
      previewCaption.textContent = clipCaptions[selected];
      document.querySelector(".preview-progress i").style.width = `${(selected + 1) * 20}%`;
    });
  });

  const fieldData = {
    wheat: { moisture: "31", temperature: "28", status: "Needs attention", statusClass: "status-attention" },
    cotton: { moisture: "42", temperature: "31", status: "On track", statusClass: "" },
    orchard: { moisture: "36", temperature: "26", status: "Check zone", statusClass: "status-attention" },
  };
  let selectedField = "wheat";
  document.querySelectorAll(".field-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      selectedField = tab.dataset.field;
      document.querySelectorAll(".field-tab").forEach((button) => {
        const active = button === tab;
        button.classList.toggle("active", active);
        button.setAttribute("aria-selected", String(active));
      });
      const reading = fieldData[selectedField];
      document.querySelector("#sim-moisture").innerHTML = `${reading.moisture}<small>%</small>`;
      document.querySelector("#sim-temperature").innerHTML = `${reading.temperature}<small>°C</small>`;
      const status = document.querySelector("#sim-status");
      status.textContent = reading.status;
      status.className = reading.statusClass;
      document.querySelector(".field-location").textContent = `⌖ ${selectedField.toUpperCase()} · NORTH FARM`;
      document.querySelector("#scan-result").classList.remove("has-result");
      document.querySelector("#scan-result").innerHTML = '<div class="result-icon">✳</div><div><b>Your field is ready to scan</b><p>Choose a crop and run a scan to see an example recommendation.</p></div>';
    });
  });

  const scanButton = document.querySelector("#scan-button");
  function showScanResult(icon, title, detail, isRecommendation = false) {
    const result = document.querySelector("#scan-result");
    const marker = document.createElement("div");
    marker.className = "result-icon";
    marker.textContent = icon;
    const content = document.createElement("div");
    const heading = document.createElement("b");
    heading.textContent = title;
    const description = document.createElement("p");
    description.textContent = detail;
    content.append(heading, description);
    result.replaceChildren(marker, content);
    result.classList.toggle("has-result", isRecommendation);
  }

  scanButton.addEventListener("click", async () => {
    scanButton.disabled = true;
    scanButton.innerHTML = '<span class="scan-spark">◌</span> Reading field signals…';
    showScanResult("◌", "Connecting soil, crop and weather data…", "Pulse AI is checking the latest field conditions.");
    try {
      const recommendation = await AgroPulseAPI.scan({ field: selectedField });
      showScanResult("✳", recommendation.priority, recommendation.status, true);
    } catch (error) {
      showScanResult("!", "Scan unavailable", `${error.message}. Please try again in a moment.`);
    } finally {
      scanButton.disabled = false;
      scanButton.innerHTML = '<span class="scan-spark">✳</span> Run Hourly AI Scan <span aria-hidden="true">→</span>';
    }
  });

  const upload = document.querySelector("#leaf-upload");
  let currentPreviewUrl = null;
  upload.addEventListener("change", async () => {
    const file = upload.files[0];
    if (!file) return;
    const result = document.querySelector("#leaf-result");
    if (currentPreviewUrl) URL.revokeObjectURL(currentPreviewUrl);
    currentPreviewUrl = URL.createObjectURL(file);
    const image = document.createElement("img");
    image.src = currentPreviewUrl;
    image.alt = "Selected leaf sample";
    const status = document.createElement("span");
    status.textContent = `Checking ${file.name}…`;
    result.replaceChildren(image, status);
    try {
      const analysis = await AgroPulseAPI.leafVision({ fileName: file.name, fileType: file.type });
      const finding = document.createElement("span");
      const heading = document.createElement("b");
      heading.textContent = `${analysis.finding} · ${analysis.confidence}`;
      const note = document.createElement("small");
      note.textContent = analysis.note;
      finding.append(heading, document.createElement("br"), note);
      result.replaceChildren(image, finding);
    } catch (error) {
      status.textContent = `Leaf check unavailable: ${error.message}`;
      result.replaceChildren(image, status);
    }
  });

  document.querySelector("#demo-form").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    const success = document.querySelector("#form-success");
    success.classList.add("show");
    event.currentTarget.reset();
  });
})();
