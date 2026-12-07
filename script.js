(() => {
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector("#nav-links");
  const navAnchors = [...document.querySelectorAll("#nav-links a[href^='#']")];
  const sections = [...document.querySelectorAll("main > section[id]")];
  const year = document.querySelector("#year");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (year) year.textContent = new Date().getFullYear();

  const setHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });

  if (navToggle && navLinks) {
    const closeNav = () => {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
    };

    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("nav-open", open);
    });

    navAnchors.forEach((link) => link.addEventListener("click", closeNav));
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      closeNav();
      navToggle.focus();
    });
  }

  const revealItems = [...document.querySelectorAll(".reveal")];
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -36px" });
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  if ("IntersectionObserver" in window && sections.length) {
    const activeObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navAnchors.forEach((link) => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-36% 0px -54% 0px", threshold: 0 });
    sections.forEach((section) => activeObserver.observe(section));
  }

  const stories = {
    whoami: {
      command: "whoami",
      lines: [
        { text: "Junior penetration tester focused on application security, Android security testing, and network & infrastructure security.", className: "term-muted" },
        { text: "Focus: web applications, APIs, Android surfaces, and the infrastructure behind them.", className: "term-muted" },
        { text: "Public record: one network-security case file. Research log: no public entries yet.", className: "term-dim" }
      ]
    },
    focus: {
      command: "focus --list",
      lines: [
        { text: "01  Web Application Penetration Testing", className: "term-accent" },
        { text: "02  API Security Testing", className: "term-accent" },
        { text: "03  Application Security Research", className: "term-accent" },
        { text: "04  Android Application Security", className: "term-accent" },
        { text: "05  Network & Infrastructure Security", className: "term-accent" },
        { text: "Focus areas are not certifications. Public evidence is linked where it exists.", className: "term-dim" }
      ]
    },
    casefile: {
      command: "project --featured",
      lines: [
        { text: "CASE 001 · Enterprise Network Security Lab", className: "term-accent" },
        { text: "Two-site GNS3 topology · 53 nodes / 67 links · five VLANs per site.", className: "term-muted" },
        { text: "Verified from GNS3: site split, node counts, links, and access VLANs.", className: "term-muted" },
        { text: "Documented only: VTP, STP, HSRP, OSPF, IPsec, and HA configuration claims.", className: "term-dim" }
      ],
      link: { href: "projects/graduation-project.html", label: "Open the case file →" }
    },
    research: {
      command: "research --index",
      lines: [
        { text: "No public research entries yet.", className: "term-muted" },
        { text: "Tracks: Web & API · Android · Network.", className: "term-accent" },
        { text: "Entries will be added only when reproducible and safe to publish.", className: "term-dim" }
      ]
    }
  };

  const terminalOutput = document.querySelector("#terminal-output");
  const commandButtons = [...document.querySelectorAll("[data-command]")];

  if (terminalOutput && commandButtons.length) {
    const renderStory = (key) => {
      const story = stories[key];
      if (!story) return;

      terminalOutput.replaceChildren();

      const commandLine = document.createElement("div");
      commandLine.className = "term-line";
      const prompt = document.createElement("span");
      prompt.className = "term-prompt";
      prompt.textContent = "mohamed@portfolio:~$";
      commandLine.append(prompt, document.createTextNode(` ${story.command}`));
      terminalOutput.append(commandLine);

      story.lines.forEach((line, index) => {
        const row = document.createElement("div");
        row.className = `term-line ${line.className || "term-muted"}`;
        row.textContent = line.text;
        row.style.animationDelay = reduceMotion ? "0ms" : `${index * 45}ms`;
        terminalOutput.append(row);
      });

      if (story.link) {
        const linkRow = document.createElement("div");
        linkRow.className = "term-line";
        const link = document.createElement("a");
        link.className = "term-accent";
        link.href = story.link.href;
        link.textContent = story.link.label;
        linkRow.append(link);
        terminalOutput.append(linkRow);
      }

      commandButtons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.command === key));
      });
    };

    commandButtons.forEach((button) => {
      button.addEventListener("click", () => renderStory(button.dataset.command));
    });
    renderStory("whoami");
  }

  const tabs = [...document.querySelectorAll("[role='tab']")];
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls"))).filter(Boolean);

  if (tabs.length && panels.length === tabs.length) {
    const activateTab = (tab, moveFocus = false) => {
      tabs.forEach((item) => {
        const selected = item === tab;
        item.setAttribute("aria-selected", String(selected));
        item.tabIndex = selected ? 0 : -1;
      });
      panels.forEach((panel) => {
        panel.hidden = panel.id !== tab.getAttribute("aria-controls");
      });
      if (moveFocus) tab.focus();
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(tab));
      tab.addEventListener("keydown", (event) => {
        const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"];
        if (!keys.includes(event.key)) return;
        event.preventDefault();
        let next = index;
        if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        else if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % tabs.length;
        else next = (index - 1 + tabs.length) % tabs.length;
        activateTab(tabs[next], true);
      });
    });
  }
})();
