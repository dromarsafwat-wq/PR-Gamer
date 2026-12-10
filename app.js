(() => {
  "use strict";

  const form = document.getElementById("portfolio-form");
  const stages = Array.from(document.querySelectorAll(".form-stage"));
  const previewFrame = document.getElementById("preview-frame");
  const progressWrap = document.getElementById("progress-wrap");
  const nextButton = document.getElementById("next-button");
  const backButton = document.getElementById("back-button");
  const confirmButton = document.getElementById("confirm-button");
  const saveFolderButton = document.getElementById("save-folder-button");
  const openPreviewButton = document.getElementById("open-preview-button");
  const errorMessage = document.getElementById("form-error");
  const operationStatus = document.getElementById("operation-status");
  const draftStatus = document.getElementById("draft-status");
  const photoInput = document.getElementById("photo-input");
  const photoStatus = document.getElementById("photo-status");
  const logoInput = document.getElementById("logo-input");
  const logoStatus = document.getElementById("logo-status");
  const previewPageControls = document.getElementById("preview-page-controls");
  const projectsList = document.getElementById("projects-list");
  const projectTemplate = document.getElementById("project-template");
  const themes = {
    violet: { bg: "#ffffff", text: "#202235", accent: "#7159df", accentText: "#ffffff", muted: "#6d7282", line: "#e9eaf0", surface: "#ffffff" },
    ocean: { bg: "#ffffff", text: "#202235", accent: "#257ca8", accentText: "#ffffff", muted: "#6d7282", line: "#e9eaf0", surface: "#ffffff" },
    forest: { bg: "#ffffff", text: "#202235", accent: "#23876e", accentText: "#ffffff", muted: "#6d7282", line: "#e9eaf0", surface: "#ffffff" },
    sunset: { bg: "#ffffff", text: "#202235", accent: "#d66b55", accentText: "#202235", muted: "#6d7282", line: "#e9eaf0", surface: "#ffffff" },
    gold: { bg: "#0a0a0a", text: "#f5f5f5", accent: "#d4af37", accentText: "#0a0a0a", muted: "#b7b4aa", line: "#39362d", surface: "#11110f" },
    midnight: { bg: "#0f172a", text: "#e2e8f0", accent: "#38bdf8", accentText: "#0f172a", muted: "#a6b1c2", line: "#334155", surface: "#172238" },
    emerald: { bg: "#064e3b", text: "#ecfdf5", accent: "#10b981", accentText: "#064e3b", muted: "#b8ddcf", line: "#246b55", surface: "#075640" },
    rose: { bg: "#fdf2f8", text: "#831843", accent: "#ec4899", accentText: "#831843", muted: "#9d5577", line: "#f2cddd", surface: "#fff8fc" }
  };
  const layoutStyles = ["minimal", "luxury", "vibrant"];
  let currentStage = 0;
  let photoDataUrl = "";
  let photoExtension = "";
  let logoDataUrl = "";
  let logoExtension = "";
  let activePreviewPage = "home";
  let previewTimer;
  let draftTimer;
  let draftDirty = false;
  let isGenerating = false;
  let currentPreviewUrl = "";
  const previewTabUrls = [];
  const draftKey = "medad-portfolio-draft-v1";

  function selectedMode() {
    return document.querySelector('input[name="site-mode"]:checked').value;
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  }

  function safeUrl(value) {
    const raw = String(value || "").trim();
    if (!raw) return "";
    try {
      const url = new URL(/^[a-zA-Z][a-zA-Z\d+.-]*:/.test(raw) ? raw : `https://${raw}`);
      return url.protocol === "http:" || url.protocol === "https:" ? url.href : "";
    } catch (error) {
      return "";
    }
  }

  function linesFrom(value) {
    return String(value || "")
      .split(/[\n,،]+/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  function collectData() {
    const values = new FormData(form);
    const projects = Array.from(projectsList.querySelectorAll(".project-card"))
      .map((card) => ({
        name: card.querySelector(".project-name").value.trim(),
        description: card.querySelector(".project-description").value.trim(),
        link: safeUrl(card.querySelector(".project-link").value)
      }))
      .filter((project) => project.name || project.description || project.link);

    return {
      name: String(values.get("name") || "").trim(),
      jobTitle: String(values.get("jobTitle") || "").trim(),
      location: String(values.get("location") || "").trim(),
      bio: String(values.get("bio") || "").trim(),
      skills: linesFrom(values.get("skills")),
      projects,
      email: String(values.get("email") || "").trim(),
      phone: String(values.get("phone") || "").trim(),
      linkedin: safeUrl(values.get("linkedin")),
      github: safeUrl(values.get("github")),
      website: safeUrl(values.get("website")),
      instagram: safeUrl(values.get("instagram")),
      logoText: String(values.get("logoText") || "").trim(),
      portraitStyle: String(values.get("portraitStyle") || "auto"),
      coverStyle: String(values.get("coverStyle") || "side"),
      coverOverlay: values.get("coverOverlay") === "light" ? "light" : "dark",
      layoutStyle: layoutStyles.includes(String(values.get("layoutStyle"))) ? String(values.get("layoutStyle")) : "minimal",
      theme: themes[String(values.get("theme") || "violet")] || themes.violet,
      photo: photoDataUrl,
      photoExtension,
      logo: logoDataUrl,
      logoExtension
    };
  }

  function setDraftStatus(message, problem) {
    draftStatus.textContent = message;
    draftStatus.classList.toggle("has-error", Boolean(problem));
  }

  function collectDraft() {
    const values = {};
    ["name", "jobTitle", "location", "bio", "skills", "email", "phone", "linkedin", "github", "website", "instagram", "logoText", "portraitStyle", "coverStyle", "coverOverlay"]
      .forEach((name) => {
        values[name] = form.querySelector(`[name="${name}"]`).value;
      });
    const projects = Array.from(projectsList.querySelectorAll(".project-card")).map((card) => ({
      name: card.querySelector(".project-name").value,
      description: card.querySelector(".project-description").value,
      link: card.querySelector(".project-link").value
    }));
    return {
      version: 1,
      mode: selectedMode(),
      stage: currentStage,
      theme: form.querySelector('input[name="theme"]:checked').value,
      layoutStyle: form.querySelector('input[name="layoutStyle"]:checked').value,
      values,
      projects,
      photoDataUrl,
      photoExtension,
      logoDataUrl,
      logoExtension
    };
  }

  function saveDraft() {
    draftDirty = false;
    const draft = collectDraft();
    try {
      window.localStorage.setItem(draftKey, JSON.stringify(draft));
      setDraftStatus("تم حفظ المسودة على هذا الجهاز.", false);
    } catch (error) {
      if (error.name === "QuotaExceededError" || error.name === "NS_ERROR_DOM_QUOTA_REACHED") {
        const textOnlyDraft = { ...draft, photoDataUrl: "", photoExtension: "", logoDataUrl: "", logoExtension: "" };
        try {
          window.localStorage.setItem(draftKey, JSON.stringify(textOnlyDraft));
          setDraftStatus("حُفظت الإجابات، لكن مساحة المتصفح لم تكفِ لحفظ الصور ضمن المسودة.", true);
        } catch (storageError) {
          setDraftStatus("تعذر حفظ المسودة بسبب امتلاء مساحة المتصفح.", true);
          console.error("Draft storage quota exceeded:", storageError);
        }
      } else {
        setDraftStatus("تعذر الحفظ التلقائي في هذا المتصفح.", true);
        console.error("Draft could not be saved:", error);
      }
    }
  }

  function scheduleDraftSave() {
    clearTimeout(draftTimer);
    draftDirty = true;
    draftTimer = setTimeout(saveDraft, 350);
  }

  function validDraftImage(dataUrl, extension, maxLength) {
    const mimeTypes = { jpg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif" };
    const mimeType = mimeTypes[extension];
    return typeof dataUrl === "string" && dataUrl.length <= maxLength && mimeType &&
      dataUrl.startsWith(`data:${mimeType};base64,`);
  }

  function base64DataSize(dataUrl) {
    const payload = dataUrl.slice(dataUrl.indexOf(",") + 1);
    const padding = payload.endsWith("==") ? 2 : payload.endsWith("=") ? 1 : 0;
    return Math.max(0, Math.floor(payload.length * 3 / 4) - padding);
  }

  function loadDraft() {
    let serialized;
    try {
      serialized = window.localStorage.getItem(draftKey);
    } catch (error) {
      setDraftStatus("الحفظ التلقائي غير متاح في هذا المتصفح.", true);
      console.error("Draft storage could not be read:", error);
      return;
    }
    if (!serialized) return;

    let draft;
    try {
      draft = JSON.parse(serialized);
    } catch (error) {
      setDraftStatus("تعذر استعادة المسودة المحفوظة؛ بياناتها غير صالحة.", true);
      console.error("Saved draft is invalid JSON:", error);
      return;
    }
    if (!draft || draft.version !== 1 || !draft.values || typeof draft.values !== "object") {
      setDraftStatus("تعذر استعادة المسودة المحفوظة؛ صيغة البيانات غير مدعومة.", true);
      return;
    }

    ["name", "jobTitle", "location", "bio", "skills", "email", "phone", "linkedin", "github", "website", "instagram", "logoText", "portraitStyle", "coverStyle", "coverOverlay"]
      .forEach((name) => {
      const value = draft.values[name];
      const field = form.querySelector(`[name="${name}"]`);
      if (field && typeof value === "string" && field.type !== "file") field.value = value;
    });
    if (draft.mode === "slides" || draft.mode === "multi" || draft.mode === "single") {
      const restoredMode = draft.mode === "multi" ? "slides" : draft.mode;
      document.querySelector(`input[name="site-mode"][value="${restoredMode}"]`).checked = true;
      document.getElementById("single-mode-card").classList.toggle("selected", draft.mode === "single");
      document.getElementById("multi-mode-card").classList.toggle("selected", restoredMode === "slides");
    }
    if (Object.prototype.hasOwnProperty.call(themes, draft.theme)) {
      form.querySelector(`input[name="theme"][value="${draft.theme}"]`).checked = true;
    }
    if (layoutStyles.includes(draft.layoutStyle)) {
      form.querySelector(`input[name="layoutStyle"][value="${draft.layoutStyle}"]`).checked = true;
    }
    photoDataUrl = validDraftImage(draft.photoDataUrl, draft.photoExtension, 4_300_000) ? draft.photoDataUrl : "";
    photoExtension = photoDataUrl ? draft.photoExtension : "";
    logoDataUrl = validDraftImage(draft.logoDataUrl, draft.logoExtension, 750_000) ? draft.logoDataUrl : "";
    logoExtension = logoDataUrl ? draft.logoExtension : "";
    document.getElementById("remove-photo").hidden = !photoDataUrl;
    document.getElementById("remove-logo").hidden = !logoDataUrl;
    if (photoDataUrl) {
      const photoIsLarge = base64DataSize(photoDataUrl) > 500 * 1024;
      photoStatus.classList.toggle("field-warning", photoIsLarge);
      photoStatus.textContent = photoIsLarge
        ? "الصورة المحفوظة كبيرة، ممكن تبطأ موقعك. يفضل صورة أقل من 500 كيلوبايت."
        : "تم استعادة الصورة من المسودة المحفوظة.";
    }
    if (logoDataUrl) logoStatus.textContent = "تم استعادة الشعار من المسودة المحفوظة.";

    projectsList.replaceChildren();
    if (Array.isArray(draft.projects)) {
      draft.projects.forEach((project) => addProject(project));
    } else {
      addProject();
    }
    currentStage = Number.isInteger(draft.stage) ? Math.min(Math.max(draft.stage, 0), stages.length - 1) : 0;
    setDraftStatus("تم استعادة المسودة المحفوظة.", false);
  }

  function setError(message) {
    errorMessage.textContent = message;
    errorMessage.hidden = !message;
  }

  function validateStage(stageIndex) {
    const fields = stages[stageIndex].querySelectorAll("input, textarea, select");
    for (const field of fields) {
      if (!field.checkValidity()) {
        field.reportValidity();
        return false;
      }
    }
    return true;
  }

  function validateAll() {
    document.querySelectorAll('input[name="linkedin"], input[name="github"], input[name="website"], input[name="instagram"]').forEach((input) => {
      const normalized = safeUrl(input.value);
      if (normalized) input.value = normalized;
    });
    for (let index = 0; index < stages.length; index += 1) {
      const fields = stages[index].querySelectorAll("input, textarea, select");
      for (const field of fields) {
        if (!field.checkValidity()) {
          currentStage = index;
          updateFormMode();
          field.reportValidity();
          return false;
        }
      }
    }
    return true;
  }

  function updateFormMode() {
    const multi = selectedMode() === "slides";
    stages.forEach((stage, index) => {
      stage.hidden = multi && index !== currentStage;
    });
    progressWrap.hidden = !multi;
    previewPageControls.hidden = !multi;
    nextButton.hidden = !multi || currentStage === stages.length - 1;
    backButton.hidden = !multi || currentStage === 0;
    confirmButton.hidden = multi && currentStage !== stages.length - 1;
    saveFolderButton.hidden = multi && currentStage !== stages.length - 1;
    if (multi) {
      const titles = ["التعريف بك", "الهوية والتصميم", "مهاراتك وأعمالك", "طرق التواصل"];
      document.getElementById("step-label").textContent = `المرحلة ${["١", "٢", "٣", "٤"][currentStage]} من ٤`;
      document.getElementById("step-title").textContent = titles[currentStage];
      document.getElementById("progress-bar").style.width = `${((currentStage + 1) / stages.length) * 100}%`;
    }
    document.getElementById("download-description").textContent = multi
      ? "ملف HTML واحد يحتوي على عرض الشرائح."
      : "ملف HTML واحد يعمل مباشرة.";
    document.querySelectorAll("[data-preview-page]").forEach((button) => {
      button.setAttribute("aria-pressed", String(multi && button.dataset.previewPage === activePreviewPage));
    });
  }

  function updateCoverOverlayVisibility() {
    document.getElementById("cover-overlay-field").hidden = form.elements.coverStyle.value !== "background";
  }

  function updateCoverStyleAvailability() {
    const option = form.elements.coverStyle.querySelector('option[value="background"]');
    const unavailable = !photoDataUrl || form.elements.portraitStyle.value === "none";
    option.disabled = unavailable;
    document.getElementById("cover-style-hint").textContent = unavailable
      ? "ارفع صورة أولًا وفعّل عرضها لاستخدام الخلفية الكاملة."
      : "الخلفية الكاملة تستخدم صورتك الشخصية في الواجهة الرئيسية.";
    if (unavailable && form.elements.coverStyle.value === "background") {
      form.elements.coverStyle.value = "side";
    }
    updateCoverOverlayVisibility();
  }

  function updateProjectsCount() {
    const count = projectsList.querySelectorAll(".project-card").length;
    document.getElementById("projects-count").textContent = `${count} مشروع${count === 1 ? "" : "ات"} مضافة`;
  }

  function addProject(values) {
    const fragment = projectTemplate.content.cloneNode(true);
    const projectValues = values || {};
    fragment.querySelector(".project-name").value = typeof projectValues.name === "string" ? projectValues.name : "";
    fragment.querySelector(".project-description").value = typeof projectValues.description === "string" ? projectValues.description : "";
    fragment.querySelector(".project-link").value = typeof projectValues.link === "string" ? projectValues.link : "";
    fragment.querySelector(".remove-project").addEventListener("click", (event) => {
      event.currentTarget.closest(".project-card").remove();
      updateProjectsCount();
      schedulePreview();
      scheduleDraftSave();
    });
    fragment.querySelectorAll("input, textarea").forEach((input) => {
      input.addEventListener("input", () => {
        schedulePreview();
        scheduleDraftSave();
      });
    });
    projectsList.appendChild(fragment);
    updateProjectsCount();
  }

  function socialLinks(data) {
    const links = [
      ["LinkedIn", data.linkedin],
      ["GitHub", data.github],
      ["الموقع", data.website],
      ["Instagram", data.instagram]
    ].filter(([, url]) => url);
    return links.map(([label, url]) =>
      `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`
    ).join("");
  }

  function skillTags(skills) {
    if (!skills.length) return `<p class="empty-note">أضف مهاراتك من صفحة المولّد.</p>`;
    return `<ul class="skill-list">${skills.map((skill) => `<li>${escapeHtml(skill)}</li>`).join("")}</ul>`;
  }

  function projectCards(projects) {
    if (!projects.length) return `<p class="empty-note">هنا هتظهر مشاريعك لما تضيفها.</p>`;
    return projects.map((project) => `
      <article class="project">
        <div class="project-symbol" aria-hidden="true">✦</div>
        <h3>${escapeHtml(project.name || "مشروع")}</h3>
        ${project.description ? `<p>${escapeHtml(project.description)}</p>` : ""}
        ${project.link ? `<a class="project-link" href="${escapeHtml(project.link)}" target="_blank" rel="noopener noreferrer">شاهد المشروع <span aria-hidden="true">↗</span></a>` : ""}
      </article>`).join("");
  }

  function siteStyles(theme) {
    return `
      :root{--bg:${theme.bg};--ink:${theme.text};--accent:${theme.accent};--accent-text:${theme.accentText};--muted:${theme.muted};--line:${theme.line};--paper:${theme.surface};--wash:${theme.bg};--section-space:53px;--card-radius:13px;--button-radius:8px;--site-font:"Tahoma","Segoe UI",Arial,sans-serif}
      *{box-sizing:border-box}html{scroll-behavior:smooth;overflow-x:clip}body{margin:0;overflow-x:clip;background:var(--wash);color:var(--ink);font-family:var(--site-font);line-height:1.75}
      body.layout-minimal{--section-space:66px;--card-radius:4px;--button-radius:4px}
      body.layout-luxury{--section-space:68px;--card-radius:3px;--button-radius:3px;--site-font:"Georgia","Times New Roman","Tahoma",serif}
      body.layout-vibrant{--section-space:43px;--card-radius:18px;--button-radius:999px}
      a{color:inherit}.site-header{width:min(1080px,calc(100% - 44px));min-height:82px;margin:auto;display:flex;align-items:center;justify-content:space-between;gap:22px;border-bottom:1px solid var(--line)}
      .site-logo{display:flex;align-items:center;gap:10px;text-decoration:none;font-weight:700}.logo-mark{width:37px;height:37px;display:grid;place-items:center;overflow:hidden;border-radius:12px;background:var(--accent);color:var(--accent-text);font-size:19px}.site-logo-image{width:100%;height:100%;object-fit:cover}
      .site-nav{display:flex;align-items:center;gap:23px}.site-nav a{text-decoration:none;color:var(--muted);font-size:13px}.site-nav a:hover,.site-nav a[aria-current=page]{color:var(--accent)}
      main{width:min(1080px,calc(100% - 44px));min-height:65vh;margin:auto}.hero{min-height:390px;display:grid;grid-template-columns:1fr auto;align-items:center;gap:45px;padding:58px 0}
      .hero-background{position:relative;isolation:isolate;width:100vw;max-width:100vw;min-height:100vh;display:flex;align-items:center;overflow:hidden;margin-inline:calc((100% - 100vw)/2);padding:75px max(22px,calc((100vw - 1080px)/2));color:var(--hero-text);background:var(--wash)}
      .hero-background:before{content:"";position:absolute;z-index:-1;inset:0;background:var(--hero-overlay)}
      .hero-background-image{position:absolute;z-index:-2;inset:0;width:100%;height:100%;object-fit:cover;object-position:center}
      .hero-content{width:min(1080px,100%);margin:auto}.hero-background .eyebrow,.hero-background h1 span{color:var(--hero-accent,var(--accent))}
      .hero-overlay-dark{--hero-overlay:rgba(0,0,0,.5);--hero-text:#fff;--hero-accent:#fff}.hero-overlay-light{--hero-overlay:rgba(255,255,255,.3);--hero-text:#202235;--hero-accent:#202235}
      .hero-background .hero-copy{color:var(--hero-text);opacity:.9}.hero-background .button.outline{border-color:currentColor;background:transparent;color:var(--hero-text)}
      .eyebrow{margin:0 0 10px;color:var(--accent);font-size:13px;font-weight:700}.hero h1{max-width:680px;margin:0;font-size:clamp(34px,6vw,63px);line-height:1.28;letter-spacing:-.04em}
      .hero h1 span{color:var(--accent)}.hero-copy{max-width:650px;margin:17px 0 0;color:var(--muted);font-size:16px;line-height:2}.hero-actions{display:flex;flex-wrap:wrap;gap:11px;margin-top:24px}
      .button{min-height:44px;display:inline-flex;align-items:center;justify-content:center;padding:0 19px;border:1px solid var(--accent);border-radius:var(--button-radius);background:var(--accent);color:var(--accent-text);text-decoration:none;font-size:13px;font-weight:600}
      .button.outline{background:var(--paper);color:var(--accent)}.portrait{width:210px;height:250px;display:grid;place-items:center;overflow:hidden;border:1px solid var(--line);border-radius:48% 48% 20px 20px;background:var(--paper);color:var(--accent);font-size:76px}
      .portrait img{width:100%;height:100%;object-fit:cover}.section{padding:var(--section-space) 0;border-top:1px solid var(--line)}.section-heading{display:flex;align-items:end;justify-content:space-between;gap:20px;margin-bottom:24px}
      .section-heading h2{margin:0;font-size:29px;letter-spacing:-.025em}.section-heading p{margin:4px 0 0;color:var(--muted);font-size:13px}
      .about-copy{max-width:800px;color:var(--muted);font-size:16px;line-height:2.1;white-space:pre-line}.skill-list{display:flex;flex-wrap:wrap;gap:10px;padding:0;list-style:none}
      .skill-list li{padding:7px 13px;border:1px solid var(--line);border-radius:var(--card-radius);background:var(--paper);color:var(--ink);font-size:12px}
      .project-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}.project{min-height:170px;padding:21px;border:1px solid var(--line);border-radius:var(--card-radius);background:var(--paper)}
      .layout-minimal .project{border-color:transparent;border-bottom-color:var(--line);background:transparent}
      .layout-luxury .project{box-shadow:0 12px 30px rgba(0,0,0,.12)}
      .layout-vibrant .project{border-width:2px;background:var(--paper)}
      .project-symbol{width:33px;height:33px;display:grid;place-items:center;border-radius:var(--card-radius);background:color-mix(in srgb,var(--accent) 12%,var(--paper));color:var(--accent)}
      .project h3{margin:13px 0 4px;font-size:17px}.project p{margin:0;color:var(--muted);font-size:13px;line-height:1.9;white-space:pre-line}
      .project-link{display:inline-block;margin-top:12px;color:var(--accent);font-size:12px;font-weight:600;text-decoration:none}
      .contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:13px}.contact-item{padding:16px;border:1px solid var(--line);border-radius:var(--card-radius);background:var(--paper)}.contact-item small{display:block;color:var(--muted);font-size:11px}.contact-item a,.contact-item strong{display:block;margin-top:3px;color:var(--ink);font-size:14px;text-decoration:none;overflow-wrap:anywhere}
      .social-links{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}.social-links a{padding:8px 13px;border:1px solid var(--line);border-radius:var(--button-radius);color:var(--accent);font-size:12px;text-decoration:none}
      .empty-note{color:var(--muted);font-size:13px}.site-footer{width:min(1080px,calc(100% - 44px));margin:auto;padding:21px 0;border-top:1px solid var(--line);color:var(--muted);font-size:11px}
      @media(max-width:650px){.site-header{min-height:72px;flex-wrap:wrap;padding:13px 0}.site-nav{width:100%;justify-content:space-between;gap:8px}.site-nav a{font-size:11px}.hero{min-height:auto;grid-template-columns:1fr;padding:44px 0}.hero-background{min-height:100vh;padding:48px 22px}.portrait{width:145px;height:165px;grid-row:1}.hero h1{font-size:39px}.hero-copy{font-size:14px}.section{padding:39px 0}.section-heading h2{font-size:25px}.project-grid,.contact-grid{grid-template-columns:1fr}.site-footer,main{width:calc(100% - 32px)}.site-header{width:calc(100% - 32px)}}
    `;
  }

  function renderSitePage(data, pageKey, options) {
    const config = options || {};
    const single = config.single === true;
    const preview = config.preview === true;
    const css = siteStyles(data.theme);
    const imageSrc = data.portraitStyle === "auto" ? (config.imageSrc || data.photo) : "";
    const useCoverBackground = data.coverStyle === "background" && Boolean(imageSrc);
    const logoImageSrc = config.logoSrc || data.logo;
    const route = single
      ? { home: "#top", about: "#about", projects: "#projects", contact: "#contact" }
      : { home: "index.html", about: "about.html", projects: "projects.html", contact: "contact.html" };
    const pageLink = (page) => preview && !single ? "#" : route[page];
    const navItems = [["home", "الرئيسية"], ["about", "عني"], ["projects", "أعمالي"], ["contact", "تواصل"]];
    const nav = navItems.map(([key, label]) => {
      if (single || (preview && !single)) return `<a href="${pageLink(key)}">${label}</a>`;
      return `<a href="${route[key]}"${key === pageKey ? ' aria-current="page"' : ""}>${label}</a>`;
    }).join("");
    const logo = logoImageSrc
      ? `<img class="site-logo-image" src="${escapeHtml(logoImageSrc)}" alt="">`
      : escapeHtml(data.logoText || Array.from(data.name || "م")[0]);
    const showPortrait = data.portraitStyle !== "none" && !useCoverBackground;
    const portrait = !showPortrait
      ? ""
      : imageSrc && data.portraitStyle === "auto"
      ? `<div class="portrait"><img src="${escapeHtml(imageSrc)}" alt="صورة ${escapeHtml(data.name)}"></div>`
      : `<div class="portrait" aria-hidden="true">${escapeHtml(Array.from(data.name || "م")[0])}</div>`;
    const intro = `<p class="eyebrow">${escapeHtml(data.jobTitle || "ملفي الشخصي")}${data.location ? ` · ${escapeHtml(data.location)}` : ""}</p>
      <h1>أهلاً، أنا <span>${escapeHtml(data.name || "اسمك")}</span></h1>
      <p class="hero-copy">${escapeHtml(data.bio || "أضف نبذتك الشخصية من المولّد لتظهر هنا.")}</p>`;
    const heroSection = (id, actions, allowBackground) => {
      const hasBackground = allowBackground && useCoverBackground;
      const backgroundClass = data.coverOverlay === "light" ? "hero-overlay-light" : "hero-overlay-dark";
      const image = hasBackground ? `<img class="hero-background-image" src="${escapeHtml(imageSrc)}" alt="">` : "";
      const heroClass = hasBackground ? `hero hero-background ${backgroundClass}` : "hero";
      return `<section class="${heroClass}"${id ? ` id="${id}"` : ""}>${image}<div class="${hasBackground ? "hero-content" : ""}">${intro}${actions}</div>${hasBackground ? "" : portrait}</section>`;
    };
    const aboutSection = `<section class="section" id="about"><div class="section-heading"><div><p class="eyebrow">قصتي</p><h2>نبذة عني</h2></div></div><p class="about-copy">${escapeHtml(data.bio || "أضف نبذتك الشخصية من المولّد لتظهر هنا.")}</p>
      <div class="section-heading" style="margin-top:30px"><div><p class="eyebrow">ما أتميز به</p><h2>مهاراتي</h2></div></div>${skillTags(data.skills)}</section>`;
    const skillsSection = `<section class="section"><div class="section-heading"><div><p class="eyebrow">ما أتميز به</p><h2>مهاراتي</h2></div></div>${skillTags(data.skills)}</section>`;
    const projectsSection = `<section class="section" id="projects"><div class="section-heading"><div><p class="eyebrow">نماذج من شغلي</p><h2>مشاريعي</h2><p>مجموعة من المشاريع اللي اشتغلت عليها.</p></div></div><div class="project-grid">${projectCards(data.projects)}</div></section>`;
    const contactItems = [];
    if (data.email) contactItems.push(`<div class="contact-item"><small>البريد الإلكتروني</small><a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a></div>`);
    if (data.phone) {
      const phoneHref = data.phone.replace(/[^\d+]/g, "");
      contactItems.push(`<div class="contact-item"><small>رقم الهاتف</small><a href="tel:${escapeHtml(phoneHref)}">${escapeHtml(data.phone)}</a></div>`);
    }
    if (data.location) contactItems.push(`<div class="contact-item"><small>الموقع</small><strong>${escapeHtml(data.location)}</strong></div>`);
    const contactsSection = `<section class="section" id="contact"><div class="section-heading"><div><p class="eyebrow">خلّينا نتكلم</p><h2>تواصل معي</h2><p>حابب تشتغل معايا أو عندك سؤال؟ يسعدني أسمع منك.</p></div></div>
      ${contactItems.length ? `<div class="contact-grid">${contactItems.join("")}</div>` : `<p class="empty-note">أضف بريدك أو رقم هاتفك من المولّد لعرض بيانات التواصل هنا.</p>`}
      ${socialLinks(data) ? `<div class="social-links">${socialLinks(data)}</div>` : ""}</section>`;
    let content;
    if (single) {
      content = `${heroSection("top", '<div class="hero-actions"><a class="button" href="#projects">شاهد أعمالي</a><a class="button outline" href="#contact">تواصل معي</a></div>', true)}
        ${aboutSection}${projectsSection}${contactsSection}`;
    } else if (pageKey === "about") {
      content = `${heroSection("", "", false)}${aboutSection}`;
    } else if (pageKey === "projects") {
      content = `<section class="section"><div class="section-heading"><div><p class="eyebrow">${escapeHtml(data.jobTitle)}</p><h2>مشاريعي</h2><p>مجموعة من المشاريع اللي اشتغلت عليها.</p></div></div><div class="project-grid">${projectCards(data.projects)}</div></section>`;
    } else if (pageKey === "contact") {
      content = contactsSection;
    } else {
      const featured = data.projects.slice(0, 2);
      content = `${heroSection("top", `<div class="hero-actions"><a class="button" href="${pageLink("projects")}">شاهد أعمالي</a><a class="button outline" href="${pageLink("contact")}">تواصل معي</a></div>`, true)}
        ${skillsSection}<section class="section"><div class="section-heading"><div><p class="eyebrow">نماذج من شغلي</p><h2>أعمال مختارة</h2></div><a class="project-link" href="${pageLink("projects")}">كل المشاريع ←</a></div><div class="project-grid">${projectCards(featured)}</div></section>`;
    }
    const styleTag = config.externalStyles ? `<link rel="stylesheet" href="styles.css">` : `<style>${css}</style>`;
    const pageTitle = `${pageKey === "home" ? escapeHtml(data.name) : ({ about: "عني", projects: "أعمالي", contact: "تواصل" }[pageKey] || escapeHtml(data.name))} — ${escapeHtml(data.jobTitle || "موقعي الشخصي")}`;
    return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escapeHtml(data.bio || `الموقع الشخصي لـ ${data.name}`)}">
  <title>${pageTitle}</title>
  ${styleTag}
</head>
<body class="layout-${data.layoutStyle}">
  <header class="site-header"><a class="site-logo" href="${pageLink("home")}"><span class="logo-mark" aria-hidden="true">${logo}</span><span>${escapeHtml(data.name || "موقعي")}</span></a><nav class="site-nav" aria-label="التنقل الرئيسي">${nav}</nav></header>
  <main>${content}</main>
  <footer class="site-footer">© ${new Date().getFullYear()} ${escapeHtml(data.name || "")} · صُنع بكل شغف.</footer>
</body>
</html>`;
  }

  function updatePreview() {
    const data = collectData();
    const single = selectedMode() === "single";
    const markup = renderSitePage(data, single ? "home" : activePreviewPage, { single, preview: true });
    previewFrame.classList.add("loading");
    previewFrame.srcdoc = markup;
    requestAnimationFrame(() => setTimeout(() => previewFrame.classList.remove("loading"), 200));
  }

  function schedulePreview() {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(updatePreview, 180);
  }

  function base64ToBytes(dataUrl) {
    const encoded = dataUrl.split(",")[1] || "";
    const binary = atob(encoded);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
    return bytes;
  }

  function crc32(bytes) {
    let crc = 0xffffffff;
    for (let index = 0; index < bytes.length; index += 1) {
      crc ^= bytes[index];
      for (let bit = 0; bit < 8; bit += 1) {
        crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
      }
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  function concatenate(chunks) {
    const length = chunks.reduce((total, chunk) => total + chunk.length, 0);
    const output = new Uint8Array(length);
    let offset = 0;
    chunks.forEach((chunk) => {
      output.set(chunk, offset);
      offset += chunk.length;
    });
    return output;
  }

  function zipFiles(files) {
    const encoder = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let localOffset = 0;
    const now = new Date();
    const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | Math.floor(now.getSeconds() / 2);
    const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();

    files.forEach((file) => {
      const nameBytes = encoder.encode(file.name);
      const data = typeof file.content === "string" ? encoder.encode(file.content) : file.content;
      const checksum = crc32(data);
      const localHeader = new Uint8Array(30 + nameBytes.length);
      const localView = new DataView(localHeader.buffer);
      localView.setUint32(0, 0x04034b50, true);
      localView.setUint16(4, 20, true);
      localView.setUint16(6, 0x0800, true);
      localView.setUint16(8, 0, true);
      localView.setUint16(10, dosTime, true);
      localView.setUint16(12, dosDate, true);
      localView.setUint32(14, checksum, true);
      localView.setUint32(18, data.length, true);
      localView.setUint32(22, data.length, true);
      localView.setUint16(26, nameBytes.length, true);
      localHeader.set(nameBytes, 30);
      localParts.push(localHeader, data);

      const centralHeader = new Uint8Array(46 + nameBytes.length);
      const centralView = new DataView(centralHeader.buffer);
      centralView.setUint32(0, 0x02014b50, true);
      centralView.setUint16(4, 20, true);
      centralView.setUint16(6, 20, true);
      centralView.setUint16(8, 0x0800, true);
      centralView.setUint16(10, 0, true);
      centralView.setUint16(12, dosTime, true);
      centralView.setUint16(14, dosDate, true);
      centralView.setUint32(16, checksum, true);
      centralView.setUint32(20, data.length, true);
      centralView.setUint32(24, data.length, true);
      centralView.setUint16(28, nameBytes.length, true);
      centralView.setUint32(42, localOffset, true);
      centralHeader.set(nameBytes, 46);
      centralParts.push(centralHeader);
      localOffset += localHeader.length + data.length;
    });

    const centralDirectory = concatenate(centralParts);
    const end = new Uint8Array(22);
    const endView = new DataView(end.buffer);
    endView.setUint32(0, 0x06054b50, true);
    endView.setUint16(8, files.length, true);
    endView.setUint16(10, files.length, true);
    endView.setUint32(12, centralDirectory.length, true);
    endView.setUint32(16, localOffset, true);
    return concatenate([...localParts, centralDirectory, end]);
  }

  function downloadBlob(blob, filename) {
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = objectUrl;
    anchor.download = filename;
    anchor.style.display = "none";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  }

  function buildSinglePageFile(data) {
    return {
      name: "my-portfolio.html",
      content: renderSitePage(data, "home", { single: true })
    };
  }

  function buildSlidesFile(data) {
    const html = renderSitePage(data, "home", { single: true });
    const parsed = new DOMParser().parseFromString(html, "text/html");
    const main = parsed.querySelector("main");
    const sections = Array.from(main.children).filter((element) => element.tagName === "SECTION");
    const slides = sections.map((section, index) => `<section class="slide${index === 0 ? " active" : ""}" data-slide="${index}" aria-hidden="${index !== 0}">${section.innerHTML}</section>`).join("");
    const controls = `<nav class="slides-controls" aria-label="التنقل بين الشرائح"><button class="slide-btn" type="button" data-prev>السابق</button><span data-count>1/${sections.length}</span><button class="slide-btn" type="button" data-next>التالي</button></nav>`;
    const script = `<script>(()=>{const slides=[...document.querySelectorAll('.slide')];let i=0;function show(n){i=Math.max(0,Math.min(slides.length-1,n));slides.forEach((s,k)=>{s.classList.toggle('active',k===i);s.setAttribute('aria-hidden',String(k!==i))});document.querySelector('[data-count]').textContent=(i+1)+'/'+slides.length;document.querySelector('[data-prev]').disabled=i===0;document.querySelector('[data-next]').disabled=i===slides.length-1}document.querySelector('[data-prev]').onclick=()=>show(i-1);document.querySelector('[data-next]').onclick=()=>show(i+1);document.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(i-1);if(e.key==='ArrowLeft')show(i+1)});show(0)})()</script>`;
    return { name: "my-portfolio-slides.html", content: html.replace(main.outerHTML, `<main class="slides-app">${slides}${controls}</main>`).replace("</body>", `<style>.slides-app{position:relative;min-height:80vh;display:flex;flex-direction:column}.slide{display:none;flex:1}.slide.active{display:block;animation:slideIn .3s ease}@keyframes slideIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}.slides-controls{display:flex;align-items:center;justify-content:center;gap:20px;padding:18px 0}.slide-btn{padding:10px 20px;border:0;border-radius:8px;background:var(--accent);color:var(--accent-text)}.slide-btn:disabled{opacity:.4}</style>${script}</body>`) };
  }

  function buildMultiPageFiles(data) {
    const pages = [
      ["index.html", "home"],
      ["about.html", "about"],
      ["projects.html", "projects"],
      ["contact.html", "contact"]
    ];
    const files = pages.map(([name, pageKey]) => ({
      name,
      content: renderSitePage(data, pageKey, {
        externalStyles: true,
        imageSrc: data.portraitStyle === "auto" && data.photo ? `assets/profile.${data.photoExtension}` : "",
        logoSrc: data.logo ? `assets/logo.${data.logoExtension}` : ""
      })
    }));
    files.push({ name: "styles.css", content: siteStyles(data.theme) });
    files.push({
      name: "README.txt",
      content: "موقعك الشخصي جاهز!\r\n\r\nللمعاينة: افتح index.html في المتصفح.\r\nللنشر: ارفع كل الملفات والمجلدات كما هي إلى الاستضافة، مع الحفاظ على مجلد assets إن وُجد.\r\n"
    });
    if (data.portraitStyle === "auto" && data.photo) {
      files.push({ name: `assets/profile.${data.photoExtension}`, content: base64ToBytes(data.photo) });
    }
    if (data.logo) files.push({ name: `assets/logo.${data.logoExtension}`, content: base64ToBytes(data.logo) });
    return files;
  }

  function downloadSite(data, mode) {
    if (mode === "slides") {
      const file = buildSlidesFile(data);
      downloadBlob(new Blob([file.content], { type: "text/html;charset=utf-8" }), file.name);
      return;
    }
    const file = buildSinglePageFile(data);
    downloadBlob(new Blob([file.content], { type: "text/html;charset=utf-8" }), file.name);
  }

  async function saveFilesToFolder(directoryHandle, files) {
    for (const file of files) {
      const segments = file.name.split("/");
      const fileName = segments.pop();
      let directory = directoryHandle;
      for (const segment of segments) {
        directory = await directory.getDirectoryHandle(segment, { create: true });
      }
      const handle = await directory.getFileHandle(fileName, { create: true });
      const writable = await handle.createWritable();
      try {
        await writable.write(file.content);
        await writable.close();
      } catch (error) {
        if (typeof writable.abort === "function") await writable.abort();
        throw error;
      }
    }
  }

  function setOperationStatus(message, problem) {
    operationStatus.textContent = message;
    operationStatus.hidden = !message;
    operationStatus.classList.toggle("has-error", Boolean(problem));
  }

  function setGenerating(busy, label, activeButton) {
    isGenerating = busy;
    confirmButton.disabled = busy;
    saveFolderButton.disabled = busy;
    confirmButton.setAttribute("aria-busy", String(busy));
    saveFolderButton.setAttribute("aria-busy", String(busy));
    confirmButton.querySelector(".button-label").textContent = busy && activeButton === confirmButton ? label : "إنشاء وتنزيل";
    saveFolderButton.querySelector(".button-label").textContent = busy && activeButton === saveFolderButton ? label : "حفظ في مجلد";
    confirmButton.querySelector(".button-spinner").hidden = !busy || activeButton !== confirmButton;
    saveFolderButton.querySelector(".button-spinner").hidden = !busy || activeButton !== saveFolderButton;
  }

  function waitForPaint() {
    return new Promise((resolve) => {
      let completed = false;
      const finish = () => {
        if (completed) return;
        completed = true;
        clearTimeout(fallbackTimer);
        resolve();
      };
      const fallbackTimer = setTimeout(finish, 100);
      requestAnimationFrame(finish);
    });
  }

  function openFullPreview() {
    const data = collectData();
    const html = selectedMode() === "slides" ? buildSlidesFile(data).content : renderSitePage(data, "home", { single: true });
    const url = URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" }));
    currentPreviewUrl = url;
    previewTabUrls.push(url);
    const previewTab = window.open(url, "_blank");
    if (!previewTab) {
      URL.revokeObjectURL(url);
      previewTabUrls.pop();
      currentPreviewUrl = "";
      setOperationStatus("المتصفح منع فتح التبويب. اسمح بالنوافذ المنبثقة لهذا الملف وحاول مرة أخرى.", true);
      return;
    }
    previewTab.opener = null;
    setOperationStatus("فُتحت المعاينة الكاملة في تبويب جديد.", false);
  }

  document.querySelectorAll('input[name="site-mode"]').forEach((input) => {
    input.addEventListener("change", () => {
      document.getElementById("single-mode-card").classList.toggle("selected", input.value === "single" && input.checked);
      document.getElementById("multi-mode-card").classList.toggle("selected", input.value === "slides" && input.checked);
      currentStage = 0;
      activePreviewPage = "home";
      setError("");
      updateFormMode();
      schedulePreview();
      scheduleDraftSave();
    });
  });

  nextButton.addEventListener("click", () => {
    if (!validateStage(currentStage)) return;
    currentStage = Math.min(stages.length - 1, currentStage + 1);
    setError("");
    updateFormMode();
    scheduleDraftSave();
  });
  backButton.addEventListener("click", () => {
    currentStage = Math.max(0, currentStage - 1);
    setError("");
    updateFormMode();
    scheduleDraftSave();
  });

  document.getElementById("add-project").addEventListener("click", () => {
    addProject();
    schedulePreview();
    scheduleDraftSave();
  });
  document.getElementById("clear-button").addEventListener("click", () => {
    if (!window.confirm("هل أنت متأكد؟ هتفقد كل البيانات والمسودة المحفوظة.")) return;
    if ((photoDataUrl || logoDataUrl) && !window.confirm("الصورة/الشعار هيتحذفوا، متأكد؟")) return;
    clearTimeout(draftTimer);
    draftDirty = false;
    form.reset();
    projectsList.replaceChildren();
    addProject();
    photoDataUrl = "";
    photoExtension = "";
    logoDataUrl = "";
    logoExtension = "";
    photoStatus.textContent = "";
    logoStatus.textContent = "";
    photoStatus.classList.remove("field-warning");
    photoInput.value = "";
    logoInput.value = "";
    document.getElementById("remove-photo").hidden = true;
    document.getElementById("remove-logo").hidden = true;
    updateCoverOverlayVisibility();
    updateCoverStyleAvailability();
    updateProjectsCount();
    document.querySelector('input[name="site-mode"][value="single"]').checked = true;
    document.getElementById("single-mode-card").classList.add("selected");
    document.getElementById("multi-mode-card").classList.remove("selected");
    currentStage = 0;
    activePreviewPage = "home";
    setError("");
    setOperationStatus("", false);
    updateFormMode();
    updatePreview();
    try {
      window.localStorage.removeItem(draftKey);
      setDraftStatus("تم مسح المسودة.", false);
    } catch (error) {
      setDraftStatus("تم مسح الإجابات من الشاشة، لكن تعذر حذف المسودة المحفوظة.", true);
      console.error("Saved draft could not be removed:", error);
    }
  });

  function loadImageFile(input, status, maxBytes, onLoaded, warningThreshold) {
    const file = input.files && input.files[0];
    if (!file) {
      return;
    }
    const extensions = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif" };
    if (!extensions[file.type] || file.size > maxBytes) {
      input.value = "";
      status.textContent = `اختار صورة PNG أو JPG أو WEBP أو GIF، وحجمها لا يزيد عن ${maxBytes === 3 * 1024 * 1024 ? "3 ميجابايت" : "500 كيلوبايت"}.`;
      status.classList.add("field-warning");
      return;
    }
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      if (typeof reader.result !== "string") {
        status.textContent = "تعذرت قراءة الصورة. جرّب ملفًا آخر.";
        status.classList.add("field-warning");
        return;
      }
      onLoaded(reader.result, extensions[file.type]);
      updateCoverStyleAvailability();
      status.classList.toggle("field-warning", Boolean(warningThreshold && file.size > warningThreshold));
      status.textContent = warningThreshold && file.size > warningThreshold
        ? `الصورة كبيرة (${Math.round(file.size / 1024)} كيلوبايت)، ممكن تبطأ موقعك. يفضل صورة أقل من 500 كيلوبايت.`
        : `تم اختيار الصورة: ${file.name}`;
      schedulePreview();
      scheduleDraftSave();
    });
    reader.addEventListener("error", () => {
      status.textContent = "تعذرت قراءة الصورة. جرّب ملفًا آخر.";
      status.classList.add("field-warning");
    });
    reader.readAsDataURL(file);
  }

  photoInput.addEventListener("change", () => {
    loadImageFile(photoInput, photoStatus, 3 * 1024 * 1024, (dataUrl, extension) => {
      photoDataUrl = dataUrl;
      photoExtension = extension;
      document.getElementById("remove-photo").hidden = false;
    }, 500 * 1024);
  });
  logoInput.addEventListener("change", () => {
    loadImageFile(logoInput, logoStatus, 500 * 1024, (dataUrl, extension) => {
      logoDataUrl = dataUrl;
      logoExtension = extension;
      document.getElementById("remove-logo").hidden = false;
    });
  });
  document.getElementById("remove-photo").addEventListener("click", () => {
    photoInput.value = "";
    photoDataUrl = "";
    photoExtension = "";
    photoStatus.textContent = "";
    photoStatus.classList.remove("field-warning");
    document.getElementById("remove-photo").hidden = true;
    updateCoverStyleAvailability();
    schedulePreview();
    scheduleDraftSave();
  });
  document.getElementById("remove-logo").addEventListener("click", () => {
    logoInput.value = "";
    logoDataUrl = "";
    logoExtension = "";
    logoStatus.textContent = "";
    document.getElementById("remove-logo").hidden = true;
    schedulePreview();
    scheduleDraftSave();
  });

  form.addEventListener("input", (event) => {
    if (event.target.name === "site-mode") return;
    setError("");
    schedulePreview();
    scheduleDraftSave();
  });
  form.addEventListener("change", () => {
    updateCoverStyleAvailability();
    schedulePreview();
    scheduleDraftSave();
  });

  confirmButton.addEventListener("click", async () => {
    if (isGenerating) return;
    if (!validateAll()) return;
    const data = collectData();
    const mode = selectedMode();
    if (data.photo && base64DataSize(data.photo) > 500 * 1024 && !window.confirm("الصورة كبيرة، هل تريد المتابعة؟")) return;
    if (!data.name || !data.jobTitle || !data.bio) {
      setError("من فضلك اكتب اسمك ومسمّاك الوظيفي ونبذة عنك قبل إنشاء الموقع.");
      return;
    }
    setError("");
    setGenerating(true, "جاري الإنشاء...", confirmButton);
    try {
      await waitForPaint();
      downloadSite(data, mode);
      setOperationStatus(mode === "slides" ? "تم تجهيز ملف Slides للتنزيل." : "تم تجهيز ملف HTML للتنزيل.", false);
    } catch (error) {
      setOperationStatus("تعذر إنشاء الملف. راجع حجم الصور وحاول مرة أخرى.", true);
      console.error("Portfolio export failed:", error);
    } finally {
      setGenerating(false);
    }
  });

  saveFolderButton.addEventListener("click", async () => {
    if (isGenerating) return;
    if (!validateAll()) return;
    const data = collectData();
    const mode = selectedMode();
    if (data.photo && base64DataSize(data.photo) > 500 * 1024 && !window.confirm("الصورة كبيرة، هل تريد المتابعة؟")) return;
    if (!data.name || !data.jobTitle || !data.bio) {
      setError("من فضلك اكتب اسمك ومسمّاك الوظيفي ونبذة عنك قبل إنشاء الموقع.");
      return;
    }
    setError("");
    setGenerating(true, "جاري الحفظ...", saveFolderButton);
    try {
      const pickerAvailable = window.isSecureContext && typeof window.showDirectoryPicker === "function";
      let pickerPromise = null;
      let useDownloadFallback = !pickerAvailable;
      if (pickerAvailable) {
        try {
          pickerPromise = window.showDirectoryPicker({ mode: "readwrite" });
        } catch (error) {
          if (error.name === "SecurityError") useDownloadFallback = true;
          else throw error;
        }
      }
      await waitForPaint();

      let directoryHandle = null;
      if (pickerPromise) {
        try {
          directoryHandle = await pickerPromise;
        } catch (error) {
          if (error.name === "AbortError") {
            setOperationStatus("تم إلغاء اختيار المجلد، ولم يتم حفظ أي ملفات.", false);
            return;
          }
          if (error.name === "SecurityError") useDownloadFallback = true;
          else throw error;
        }
      }
      if (directoryHandle) {
        const files = mode === "slides" ? [buildSlidesFile(data)] : [buildSinglePageFile(data)];
        await saveFilesToFolder(directoryHandle, files);
        setOperationStatus("تم حفظ ملفات موقعك في المجلد الذي اخترته.", false);
      } else if (useDownloadFallback) {
        downloadSite(data, mode);
        setOperationStatus("اختيار المجلد غير متاح في هذا المتصفح أو السياق؛ تم تنزيل الملف بالطريقة العادية.", false);
      } else {
        setOperationStatus("لم يتم اختيار مجلد لحفظ الملفات.", true);
      }
    } catch (error) {
      setOperationStatus("تعذر حفظ الملفات في المجلد. قد تكون بعض الملفات حُفظت قبل حدوث الخطأ.", true);
      console.error("Folder export failed:", error);
    } finally {
      setGenerating(false);
    }
  });

  document.querySelectorAll("[data-preview-page]").forEach((button) => {
    button.addEventListener("click", () => {
      activePreviewPage = button.dataset.previewPage;
      updateFormMode();
      updatePreview();
    });
  });
  openPreviewButton.addEventListener("click", openFullPreview);

  document.getElementById("random-theme").addEventListener("click", () => {
    const choices = Array.from(document.querySelectorAll('input[name="theme"]'));
    const available = choices.filter((item) => !item.checked);
    (available[Math.floor(Math.random() * available.length)] || choices[0]).checked = true;
    schedulePreview();
    scheduleDraftSave();
  });
  document.getElementById("copy-preview-button").addEventListener("click", async () => {
    try {
      if (!currentPreviewUrl) {
        const data = collectData();
        const markup = selectedMode() === "slides" ? buildSlidesFile(data).content : renderSitePage(data, "home", { single: true });
        currentPreviewUrl = URL.createObjectURL(new Blob([markup], { type: "text/html;charset=utf-8" }));
        previewTabUrls.push(currentPreviewUrl);
      }
      await navigator.clipboard.writeText(currentPreviewUrl);
      setOperationStatus("تم نسخ رابط المعاينة.", false);
    } catch (error) {
      setOperationStatus("تعذر نسخ الرابط. قد لا يدعم المتصفح الحافظة هنا.", true);
    }
  });

  document.querySelectorAll('input[name="linkedin"], input[name="github"], input[name="website"], input[name="instagram"]').forEach((input) => {
    const hint = document.createElement("small"); hint.className = "field-hint validation-hint"; input.insertAdjacentElement("afterend", hint);
    input.addEventListener("input", () => { hint.textContent = input.value.trim() && !safeUrl(input.value) ? "الرابط مش صحيح، هيتجاهل." : ""; });
  });
  [["name", 50], ["jobTitle", 70]].forEach(([name, max]) => {
    const input = form.elements[name]; const hint = document.createElement("small"); hint.className = "field-hint validation-hint"; input.insertAdjacentElement("afterend", hint);
    input.addEventListener("input", () => { hint.textContent = input.value.length > max ? "النص طويل، ممكن يتقطع في التصميم." : ""; });
  });

  addProject();
  loadDraft();
  updateCoverStyleAvailability();
  updateProjectsCount();
  updateFormMode();
  updatePreview();
  window.addEventListener("pagehide", () => {
    if (draftDirty) saveDraft();
    previewTabUrls.forEach((url) => URL.revokeObjectURL(url));
  });
})();
