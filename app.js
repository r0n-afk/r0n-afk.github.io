(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const root = document.documentElement;
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  // --------------------------------------------------------------------------
  // 0. WEB AUDIO HAPTIC & MECHANICAL SFX ENGINE
  // --------------------------------------------------------------------------
  const Haptics = (() => {
    let ctx = null;
    let enabled = true;

    function ensureCtx() {
      if (!enabled) return null;
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) ctx = new AudioCtx();
      }
      if (ctx && ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function tone(freq, duration, type = "sine", gainVal = 0.03, freqEnd = null) {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (freqEnd) osc.frequency.exponentialRampToValueAtTime(freqEnd, now + duration);

      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + duration);
    }

    return {
      isEnabled: () => enabled,
      toggle: () => {
        enabled = !enabled;
        root.setAttribute("data-sfx", enabled ? "on" : "off");
        if (enabled) Haptics.tick();
        return enabled;
      },
      tick: () => {
        if (navigator.vibrate) navigator.vibrate(6);
        tone(620, 0.028, "triangle", 0.025, 280);
      },
      key: () => {
        tone(420 + Math.random() * 80, 0.018, "square", 0.012, 180);
      },
      confirm: () => {
        if (navigator.vibrate) navigator.vibrate([8, 25, 10]);
        tone(520, 0.06, "sine", 0.028, 780);
        setTimeout(() => tone(880, 0.09, "sine", 0.022), 55);
      },
      err: () => {
        if (navigator.vibrate) navigator.vibrate([15, 20, 15]);
        tone(170, 0.11, "sawtooth", 0.024, 110);
      }
    };
  })();

  // --------------------------------------------------------------------------
  // 1. HYDRATE PORTFOLIO CONTENT FROM data.js
  // --------------------------------------------------------------------------
  const ICONS = {
    github:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg>',
    medium:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12"/></svg>',
    file:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 7V3.5L18.5 9H13z"/></svg>'
  };

  function renderProfile() {
    $("#hero-handle").textContent = data.meta.handle;
    $("#hero-name").textContent = data.profile.name;
    $("#hero-title").textContent = data.profile.title;
    $("#hero-bio").textContent = data.profile.bio;
    $("#hero-location").textContent = data.profile.location;
    if (data.meta.pgpFingerprint) {
      $("#footer-pgp-code").textContent = data.meta.pgpFingerprint;
    } else {
      $(".footer-pgp").style.display = "none";
    }

    const linksWrap = $("#hero-links");
    linksWrap.innerHTML = "";
    data.profile.links.forEach((lnk) => {
      if (lnk.action === "copyPgp") {
        const btn = document.createElement("button");
        btn.className = "link-chip";
        btn.textContent = `PGP:${lnk.handle}`;
        btn.addEventListener("click", () => {
          Haptics.confirm();
          copyText(data.meta.pgpFingerprint, "PGP fingerprint copied");
        });
        linksWrap.appendChild(btn);
      } else {
        const a = document.createElement("a");
        a.className = "link-chip";
        a.href = lnk.url;
        if (lnk.url.startsWith("http") || lnk.url.endsWith(".pdf")) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        a.innerHTML = `${ICONS[lnk.icon] || ""}<span>${escapeHtml(lnk.label)} ↗</span>`;
        a.addEventListener("click", () => Haptics.tick());
        linksWrap.appendChild(a);
      }
    });
  }

  function renderMetrics() {
    const grid = $("#metrics-grid");
    grid.innerHTML = data.metrics
      .map(
        (m) => `
      <div class="metric-card">
        <div class="metric-value">${escapeHtml(m.value)}</div>
        <div class="metric-label">${escapeHtml(m.label)}</div>
        <div class="metric-detail">${escapeHtml(m.detail)}</div>
      </div>`
      )
      .join("");
  }

  function renderExperience() {
    const list = $("#experience-list");
    list.innerHTML = data.experience
      .map(
        (exp) => `
      <article class="timeline-item">
        <h3 class="exp-role">${escapeHtml(exp.role)}</h3>
        <div class="exp-meta">
          <span class="exp-company">${escapeHtml(exp.company)}</span>
          <span>//</span>
          <span>${escapeHtml(exp.period)}</span>
          <span>//</span>
          <span>${escapeHtml(exp.location)}</span>
        </div>
        <ul class="exp-bullets">
          ${exp.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
      </article>`
      )
      .join("");
  }

  function renderAdvisories() {
    const list = $("#advisories-list");
    list.innerHTML = data.advisories
      .map(
        (adv) => `
      <div class="advisory-row">
        <span class="sev-badge sev-${escapeHtml(adv.severity)}">${escapeHtml(adv.severity)} ${escapeHtml(adv.cvss)}</span>
        <span class="cve-id">${escapeHtml(adv.id)}</span>
        <div class="cve-info">
          <span class="cve-target">${escapeHtml(adv.target)}</span> — ${escapeHtml(adv.summary)}
        </div>
      </div>`
      )
      .join("");
  }

  function renderProjects(filter = "ALL") {
    const grid = $("#projects-grid");
    const filtered =
      filter === "ALL"
        ? data.projects
        : data.projects.filter((p) => p.tag.toUpperCase().includes(filter));

    grid.innerHTML = filtered
      .map((proj) => {
        const card = `
        <div>
          <div class="project-top">
            <h3 class="project-name">${escapeHtml(proj.name)}</h3>
            <span class="project-tag">${escapeHtml(proj.tag)}</span>
          </div>
          <p class="project-desc">${escapeHtml(proj.description)}</p>
        </div>
        <div class="project-foot">
          <div class="stack-list">
            ${proj.stack.map((s) => `<span class="stack-pill">${escapeHtml(s)}</span>`).join("")}
          </div>
          ${proj.repo ? `<span class="project-stars">↗ github</span>` : ""}
        </div>`;
        return proj.repo
          ? `<a class="project-card" href="${escapeHtml(proj.repo)}" target="_blank" rel="noopener noreferrer">${card}</a>`
          : `<article class="project-card">${card}</article>`;
      })
      .join("");

    // Subtle radial spotlight on card hover
    $$(".project-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  function renderSkillsAndCerts() {
    const skillsGrid = $("#skills-grid");
    skillsGrid.innerHTML = data.skills
      .map(
        (group) => `
      <div class="skill-col">
        <h3>// ${escapeHtml(group.category)}</h3>
        <div class="skill-tags">
          ${group.items.map((item) => `<span class="skill-tag">${escapeHtml(item)}</span>`).join("")}
        </div>
      </div>`
      )
      .join("");

    const certsGrid = $("#certs-grid");
    certsGrid.innerHTML = data.certifications
      .map(
        (c) => `
      <div class="cert-badge">
        <div class="cert-head">
          <span class="cert-code">${escapeHtml(c.code)}</span>
          <span class="cert-year">${escapeHtml(c.year)}</span>
        </div>
        <div class="cert-name">${escapeHtml(c.name)}</div>
        <div class="cert-issuer">${escapeHtml(c.issuer)}</div>
      </div>`
      )
      .join("");
  }

  function renderWriteups() {
    const list = $("#writeups-list");
    if (!data.writeups.length) {
      list.innerHTML = '<p class="muted mono-xs">No public notes yet.</p>';
      return;
    }
    list.innerHTML = data.writeups
      .map((w, idx) => {
        const inner = `
        <span class="writeup-title">▸ ${escapeHtml(w.title)}</span>
        <span class="writeup-meta">${escapeHtml(w.date)} · ${escapeHtml(w.readTime)}</span>`;
        return w.url
          ? `<a class="writeup-row" href="${escapeHtml(w.url)}" target="_blank" rel="noopener noreferrer">${inner}</a>`
          : `<button class="writeup-row" data-writeup-idx="${idx}">${inner}</button>`;
      })
      .join("");

    $$(".writeup-row[data-writeup-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Haptics.tick();
        const item = data.writeups[Number(btn.dataset.writeupIdx)];
        openWriteupModal(item);
      });
    });
  }

  // --------------------------------------------------------------------------
  // 2. SCROLL TELEMETRY, REVEAL & SCRAMBLE AURA
  // --------------------------------------------------------------------------
  function initScrollAura() {
    const navLinks = $$(".nav-link");
    const sections = navLinks
      .map((a) => $(a.getAttribute("href")))
      .filter(Boolean);

    function onScroll() {
      // Active section nav highlight
      let currentId = "";
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= 160) {
          currentId = `#${sec.id}`;
        }
      }
      navLinks.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === currentId);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Smooth section reveal + first-view header scramble
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = $$(".reveal-card");
    if (prefersReduced || !("IntersectionObserver" in window)) {
      cards.forEach((c) => c.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            const heading = entry.target.querySelector(".scramble-target");
            if (heading && !heading.dataset.scrambledOnce) {
              heading.dataset.scrambledOnce = "1";
              scrambleElement(heading);
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    cards.forEach((c) => observer.observe(c));
  }

  function setTheme(themeName) {
    const valid = ["green", "amber", "cyan", "red"];
    if (!valid.includes(themeName)) return false;
    root.setAttribute("data-theme", themeName);
    $$(".theme-btn").forEach((b) => b.classList.toggle("active", b.dataset.setTheme === themeName));
    return true;
  }

  function scrambleElement(el) {
    const original = el.dataset.original || el.textContent;
    el.dataset.original = original;
    const glyphs = "0123456789ABCDEF#$%";
    let frame = 0;
    const totalFrames = 12;

    const interval = setInterval(() => {
      el.textContent = original
        .split("")
        .map((ch, idx) => {
          if (ch === " ") return " ";
          if (idx < (frame / totalFrames) * original.length) return original[idx];
          return glyphs[Math.floor(Math.random() * glyphs.length)];
        })
        .join("");

      frame++;
      if (frame > totalFrames) {
        el.textContent = original;
        clearInterval(interval);
      }
    }, 24);
  }

  function initScrambleAura() {
    $$(".scramble-target").forEach((el) => {
      el.addEventListener("mouseenter", () => scrambleElement(el));
    });
    const heroName = $("#hero-name");
    if (heroName) scrambleElement(heroName);
  }

  // --------------------------------------------------------------------------
  // 4. INTERACTIVE SHELL
  // --------------------------------------------------------------------------
  const shellOutput = $("#shell-output");
  const shellInput = $("#shell-input");
  const shellHistory = [];
  let historyIdx = -1;

  const COMMANDS = [
    "help",
    "whoami",
    "ls",
    "cat experience",
    "cat projects",
    "cat intel",
    "cat skills",
    "cat certs",
    "nmap --cloud",
    "scan",
    "contact",
    "theme green",
    "theme amber",
    "theme cyan",
    "theme red",
    "sfx",
    "clear",
    "sudo"
  ];

  function printShell(text, cls = "out") {
    const div = document.createElement("div");
    div.className = `shell-line ${cls}`;
    div.textContent = text;
    shellOutput.appendChild(div);
    shellOutput.scrollTop = shellOutput.scrollHeight;
  }

  function runCommand(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return;

    shellHistory.unshift(trimmed);
    historyIdx = -1;
    printShell(`${data.meta.handle}:~$ ${trimmed}`, "cmd");

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(" ").toLowerCase();

    switch (cmd) {
      case "help":
        Haptics.tick();
        printShell(
          [
            "Commands:",
            "  whoami           - Student researcher identity & focus",
            "  ls               - List virtual filesystem",
            "  cat <section>    - experience | projects | intel | skills | certs",
            "  scan / nmap      - Simulated cloud & AI posture audit",
            "  contact          - Copy email address",
            "  theme <color>    - green | amber | cyan | red",
            "  sfx / clear      - Toggle haptic audio or clear shell"
          ].join("\n"),
          "ok"
        );
        break;

      case "whoami":
        Haptics.tick();
        printShell(
          `${data.profile.name} (${data.profile.alias})\nTrack: ${data.profile.title}\nLocation: ${data.profile.location}\nStatus: ${data.profile.availability}`
        );
        break;

      case "ls":
        Haptics.tick();
        printShell("experience.log   projects.json   intel.stix   skills.yml   certs.pem   writeups.md");
        break;

      case "cat":
        Haptics.tick();
        if (arg.startsWith("exp")) {
          printShell(data.experience.map((e) => `[${e.period}] ${e.role} @ ${e.company}`).join("\n"));
          $("#experience-section").scrollIntoView({ behavior: "smooth" });
        } else if (arg.startsWith("proj") || arg.startsWith("arsenal")) {
          printShell(data.projects.map((p) => `${p.name} (${p.tag}) — ★ ${p.stars}`).join("\n"));
          $("#projects-section").scrollIntoView({ behavior: "smooth" });
        } else if (arg.startsWith("intel") || arg.startsWith("cve") || arg.startsWith("adv")) {
          printShell(data.advisories.map((a) => `${a.id} [${a.severity} ${a.cvss}] ${a.target}`).join("\n"));
          $("#advisories-section").scrollIntoView({ behavior: "smooth" });
        } else if (arg.startsWith("skill")) {
          printShell(data.skills.map((s) => `${s.category}: ${s.items.join(", ")}`).join("\n"));
          $("#skills-section").scrollIntoView({ behavior: "smooth" });
        } else if (arg.startsWith("cert")) {
          printShell(data.certifications.map((c) => `${c.code} — ${c.name} (${c.year})`).join("\n"));
          $("#skills-section").scrollIntoView({ behavior: "smooth" });
        } else {
          Haptics.err();
          printShell(`cat: ${arg || "<missing>"}: No such file. Try 'ls' or 'help'.`, "err");
        }
        break;

      case "scan":
      case "nmap":
        Haptics.tick();
        printShell(`Running posture & telemetry check on ${data.meta.host}...`);
        setTimeout(() => {
          Haptics.confirm();
          printShell(
            [
              "DOMAIN                STATUS    FINDINGS",
              "ai-agent-tool-use     HARDENED  6/6 injection routes blocked · 5/5 jobs passed",
              "aws-audit-platform    TESTED    55 tests · pip-audit SCA · 0 regressions",
              "home-lab-recon        ACTIVE    OSINT → exploit → CVSS triage → remediation"
            ].join("\n"),
            "ok"
          );
        }, 260);
        break;

      case "pgp":
        Haptics.err();
        printShell("No public PGP key published.", "err");
        break;

      case "contact":
        Haptics.confirm();
        printShell(`Email: ${data.profile.email}\nStatus: ${data.profile.availability}`, "ok");
        copyText(data.profile.email, "Email copied to clipboard");
        break;

      case "theme":
        if (setTheme(arg)) {
          Haptics.confirm();
          printShell(`Phosphor theme switched to: ${arg.toUpperCase()}`, "ok");
        } else {
          Haptics.err();
          printShell("Usage: theme <green|amber|cyan|red>", "err");
        }
        break;

      case "sfx": {
        const state = Haptics.toggle();
        printShell(`Haptic & mechanical audio: ${state ? "ENABLED" : "MUTED"}`, "ok");
        break;
      }

      case "clear":
        Haptics.tick();
        shellOutput.innerHTML = "";
        break;

      case "sudo":
        Haptics.err();
        printShell("Access denied. Incident logged to CloudTrail.", "err");
        break;

      default:
        Haptics.err();
        printShell(`bash: ${cmd}: command not found. Type 'help'.`, "err");
    }
  }

  // --------------------------------------------------------------------------
  // 5. UTILITIES & EVENT BINDINGS
  // --------------------------------------------------------------------------
  let toastTimer = null;
  function showToast(msg) {
    const toast = $("#toast");
    toast.textContent = `[✓] ${msg}`;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function copyText(text, message) {
    const done = () => showToast(message);
    const legacyCopy = () => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy") ? done() : showToast("Copy failed");
      } catch {
        showToast("Copy failed");
      }
      document.body.removeChild(ta);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, legacyCopy);
    } else {
      legacyCopy();
    }
  }

  function openWriteupModal(item) {
    $("#modal-date").textContent = `${item.date} · ${item.readTime}`;
    $("#modal-title").textContent = item.title;
    $("#modal-tags").innerHTML = item.tags.map((t) => `<span class="stack-pill">${escapeHtml(t)}</span>`).join("");
    $("#modal-body").innerHTML = `
      <p><strong>[ABSTRACT]</strong> Research &amp; methodology notes covering <em>${escapeHtml(item.title)}</em>.</p>
      <br />
      <p>Edit <code>data.js</code> to link your full Markdown writeups.</p>
    `;
    $("#modal-backdrop").hidden = false;
  }

  function closeModal() {
    $("#modal-backdrop").hidden = true;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function bindEvents() {
    $$(".theme-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        Haptics.tick();
        setTheme(btn.dataset.setTheme);
      });
    });

    $("#focus-shell-btn").addEventListener("click", () => {
      Haptics.tick();
      $("#terminal-section").scrollIntoView({ behavior: "smooth" });
      setTimeout(() => shellInput.focus(), 220);
    });

    $$(".nav-link").forEach((a) => {
      a.addEventListener("click", () => Haptics.tick());
    });

    $("#copy-email-btn").addEventListener("click", () => {
      Haptics.confirm();
      copyText(data.profile.email, "Email copied to clipboard");
    });

    // Project filters
    $$("#project-filters .filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        Haptics.tick();
        $$("#project-filters .filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderProjects(btn.dataset.filter);
      });
    });

    // Shell form & keyclicks
    $("#shell-form").addEventListener("submit", (e) => {
      e.preventDefault();
      runCommand(shellInput.value);
      shellInput.value = "";
    });

    $$(".chip-btn").forEach((chip) => {
      chip.addEventListener("click", () => {
        runCommand(chip.dataset.cmd);
        shellInput.focus();
      });
    });

    shellInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (historyIdx < shellHistory.length - 1) {
          historyIdx++;
          shellInput.value = shellHistory[historyIdx];
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (historyIdx > 0) {
          historyIdx--;
          shellInput.value = shellHistory[historyIdx];
        } else {
          historyIdx = -1;
          shellInput.value = "";
        }
      } else if (e.key === "Tab") {
        e.preventDefault();
        const val = shellInput.value.toLowerCase();
        if (!val) return;
        const match = COMMANDS.find((c) => c.startsWith(val));
        if (match) {
          Haptics.tick();
          shellInput.value = match;
        }
      } else if (e.key.length === 1) {
        Haptics.key();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "/" && document.activeElement !== shellInput) {
        e.preventDefault();
        Haptics.tick();
        shellInput.focus();
      }
    });

    $("#modal-close").addEventListener("click", () => {
      Haptics.tick();
      closeModal();
    });
    $("#modal-backdrop").addEventListener("click", (e) => {
      if (e.target === $("#modal-backdrop")) closeModal();
    });
  }

  // --------------------------------------------------------------------------
  // 6. INIT
  // --------------------------------------------------------------------------
  renderProfile();
  renderMetrics();
  renderExperience();
  renderAdvisories();
  renderProjects("ALL");
  renderSkillsAndCerts();
  renderWriteups();
  bindEvents();
  initScrollAura();
  initScrambleAura();

  printShell(`Session ready (${data.meta.clearance}). Type 'help' to begin.`, "ok");
})();
