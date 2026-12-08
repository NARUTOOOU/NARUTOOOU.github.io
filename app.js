(() => {
  "use strict";

  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  /* ---------- clock ---------- */
  const clock = document.getElementById("clock");
  const setClock = () => {
    if (!clock) return;
    const now = new Date();
    clock.textContent = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });
  };
  setClock();
  window.setInterval(setClock, 1000);

  /* ---------- top bar + scroll progress ---------- */
  const topbar = document.getElementById("topbar");
  const progressBar = document.getElementById("progressBar");
  const sectionCount = document.getElementById("sectionCount");
  const sections = [
    ["practice", "01"],
    ["evidence", "02"],
    ["method", "03"],
    ["archive", "04"],
    ["contact", "05"]
  ].map(([id, number]) => [document.getElementById(id), number]);

  const themedSections = [
    ["method", "on-paper"],
    ["contact", "on-signal"]
  ].map(([id, className]) => [document.getElementById(id), className]);

  const onScroll = () => {
    const y = window.scrollY;
    if (topbar) topbar.classList.toggle("is-scrolled", y > 24);

    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) progressBar.style.height = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;

    let current = "00";
    sections.forEach(([el, number]) => {
      if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.42) current = number;
    });
    if (sectionCount) sectionCount.textContent = current;

    if (topbar) {
      const probe = topbar.getBoundingClientRect().bottom + 2;
      themedSections.forEach(([el, className]) => {
        const active = !!el && el.getBoundingClientRect().top < probe && el.getBoundingClientRect().bottom > probe;
        topbar.classList.toggle(className, active);
      });
    }
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  /* ---------- pointer spotlight + magnetic actions ---------- */
  if (finePointer.matches && !reduceMotion.matches) {
    let frame = 0;
    let px = 0;
    let py = 0;
    const paint = () => {
      frame = 0;
      root.style.setProperty("--mx", `${px}px`);
      root.style.setProperty("--my", `${py}px`);
    };
    window.addEventListener("pointermove", (event) => {
      px = event.clientX;
      py = event.clientY;
      document.body.classList.add("pointer-active");
      if (!frame) frame = window.requestAnimationFrame(paint);
    }, { passive: true });

    const magnets = document.querySelectorAll(".action, .contact-primary");
    magnets.forEach((el) => {
      el.addEventListener("pointermove", (event) => {
        const rect = el.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 6;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });
  }

  /* ---------- reveal on scroll ---------- */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- practice accordion ---------- */
  const surfaces = Array.from(document.querySelectorAll(".surface"));
  const setSurface = (surface, open) => {
    const button = surface.querySelector(".surface-head");
    const body = surface.querySelector(".surface-body");
    if (!button) return;
    surface.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", String(open));
    if (!body) return;
    if (open) {
      body.removeAttribute("aria-hidden");
      body.removeAttribute("inert");
      body.inert = false;
    } else {
      body.setAttribute("aria-hidden", "true");
      body.setAttribute("inert", "");
      body.inert = true;
    }
  };
  surfaces.forEach((surface) => {
    const button = surface.querySelector(".surface-head");
    button.addEventListener("click", () => {
      const willOpen = !surface.classList.contains("is-open");
      surfaces.forEach((item) => setSurface(item, false));
      setSurface(surface, willOpen);
    });
  });
  surfaces.forEach((surface) => setSurface(surface, surface.classList.contains("is-open")));

  /* ---------- orbit surface readout ---------- */
  const readout = document.getElementById("orbitReadout");
  const surfaceData = {
    web: ["Web / 01", "Authentication, access control, input handling, session logic and business flow."],
    api: ["API / 02", "Authorization gaps, data exposure, validation and business-logic paths."],
    research: ["Research / 03", "Reproducible notes, clearly separated evidence and stated limits."],
    android: ["Android / 04", "Application behaviour and data handling in controlled lab environments."],
    network: ["Network / 05", "Segmentation, firewall design and topology documentation."]
  };
  const nodes = document.querySelectorAll(".orbit-node");
  const showSurface = (key) => {
    if (!readout || !surfaceData[key]) return;
    const [label, copy] = surfaceData[key];
    readout.innerHTML = `<span class="mono-label">${label}</span><p>${copy}</p>`;
  };
  const activateSurface = (key) => {
    const index = Object.keys(surfaceData).indexOf(key);
    const target = surfaces[index];
    if (target) {
      surfaces.forEach((item) => setSurface(item, false));
      setSurface(target, true);
      const targetButton = target.querySelector(".surface-head");
      if (targetButton) targetButton.focus({ preventScroll: true });
    }
    const practice = document.getElementById("practice");
    if (practice) practice.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
  };
  nodes.forEach((node) => {
    const key = node.getAttribute("data-surface");
    node.addEventListener("pointerenter", () => showSurface(key));
    node.addEventListener("focus", () => showSurface(key));
    node.addEventListener("click", () => activateSurface(key));
    node.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activateSurface(key);
      }
    });
  });

  /* ---------- index overlay ---------- */
  const overlay = document.getElementById("indexOverlay");
  const openButton = document.getElementById("indexButton");
  const closeButton = document.getElementById("overlayClose");
  let lastFocused = null;

  const focusable = () => overlay
    ? Array.from(overlay.querySelectorAll("a[href], button:not([disabled])")).filter((el) => el.getClientRects().length > 0)
    : [];

  const openOverlay = () => {
    if (!overlay || !openButton) return;
    lastFocused = document.activeElement;
    overlay.hidden = false;
    window.requestAnimationFrame(() => overlay.classList.add("is-open"));
    openButton.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
    window.setTimeout(() => {
      const items = focusable();
      if (items.length) items[0].focus();
    }, 80);
  };

  const closeOverlay = (restoreFocus = true) => {
    if (!overlay || !openButton) return;
    overlay.classList.remove("is-open");
    openButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
    window.setTimeout(() => {
      overlay.hidden = true;
      if (!restoreFocus) return;
      if (lastFocused && lastFocused !== document.body) lastFocused.focus();
      else openButton.focus();
    }, reduceMotion.matches ? 0 : 520);
  };

  if (openButton) openButton.addEventListener("click", openOverlay);
  if (closeButton) closeButton.addEventListener("click", () => closeOverlay());

  if (overlay) {
    overlay.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", () => closeOverlay(false));
    });

    document.addEventListener("keydown", (event) => {
      if (overlay.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeOverlay();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  /* ---------- smooth anchor offset + focus handoff ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      window.history.pushState(null, "", id);

      const focusTarget = target.tagName === "SECTION"
        ? target.querySelector("h1, h2, h3") || target
        : target;
      if (!focusTarget.hasAttribute("tabindex")) {
        focusTarget.setAttribute("tabindex", "-1");
        focusTarget.addEventListener("blur", () => focusTarget.removeAttribute("tabindex"), { once: true });
      }
      focusTarget.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
    });
  });
})();
