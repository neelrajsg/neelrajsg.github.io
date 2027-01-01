// Rendering and interactions. Edit portfolio.js to change the content.
(() => {
  const profile = window.portfolio;
  const $ = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const dialog = $("dialog");

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function icon(id) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "icon");
    svg.setAttribute("aria-hidden", "true");
    const use = document.createElementNS(svg.namespaceURI, "use");
    use.setAttribute("href", "#" + id);
    svg.append(use);
    return svg;
  }

  function link(label, url, style = "text-button") {
    const anchor = element("a", label, style);
    anchor.href = url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.append(icon("external"));
    return anchor;
  }

  function fill(selector, text) {
    $(selector).textContent = text;
    $(selector).hidden = !text;
  }

  // Keep editor content as plain text while highlighting figures like 35% and 1,000+.
  function highlightMetrics(node) {
    const parts = node.textContent.split(/(\b\d+(?:,\d{3})*(?:\.\d+)?[%+])/);
    if (parts.length > 1) {
      node.replaceChildren(...parts.map((part, i) => i % 2 ? element("b", part, "metric") : part));
    }
  }

  document.title = profile.name + " | " + profile.role;
  $('meta[name="description"]').content = profile.name + " — " + profile.role + ". " + profile.intro;
  all("[data-name]").forEach(node => node.textContent = profile.name);
  fill("#first-name", profile.shortName || profile.name.split(" ")[0]);
  fill("#status", profile.status);
  fill("#location", profile.location ? "Based in " + profile.location : "");
  if ((profile.shortName || profile.name.split(" ")[0]).length >= 6) $("h1").classList.add("long-name");
  fill("#role", profile.role);
  fill("#summary", profile.intro);
  fill("#message", profile.contact);
  fill("#year", new Date().getFullYear());
  profile.about.forEach(text => $("#bio").append(element("p", text)));
  if (profile.github) $(".socials").append(link("GitHub", profile.github));
  if (profile.linkedin) $(".socials").append(link("LinkedIn", profile.linkedin));
  $(".socials").hidden = !$(".socials").childElementCount;
  if (!$(".socials").hidden) {
    const shortcuts = element("div", "", "shortcuts");
    for (const [label, url] of [["GitHub", profile.github], ["LinkedIn", profile.linkedin]]) {
      if (!url) continue;
      const anchor = link(label, url, "icon-button");
      const logo = new Image();
      logo.src = "assets/" + (label === "GitHub" ? "skills/github.svg" : "linkedin.svg");
      logo.alt = label;
      logo.className = "mono";
      anchor.title = label;
      anchor.replaceChildren(logo);
      shortcuts.append(anchor);
    }
    $(".intro .buttons").append(shortcuts);
  }
  if (profile.email) {
    $("#email").href = "mailto:" + profile.email;
    fill("#email span", profile.email);
  } else {
    $(".email-row").hidden = true;
    $("#contact .wrap").append($(".socials"));
    if (!profile.github && !profile.linkedin) {
      $("#contact").hidden = true;
      $(".talk").hidden = true;
    }
  }

  // Project thumbnails, expandable gallery and case studies
  function cover(project) {
    const box = element("div", "", "cover");
    box.setAttribute("aria-hidden", "true");
    const placeholder = () => box.replaceChildren(element("span", project.title));
    if (project.image) {
      const img = new Image();
      img.alt = "";
      img.onerror = placeholder;
      img.src = project.image;
      box.append(img);
    } else placeholder();
    return box;
  }

  function tags(items) {
    const list = element("ul", "", "tags");
    items.forEach(item => list.append(element("li", item)));
    return list;
  }

  function showDialog(content, className) {
    content.querySelectorAll(".description, .cv-intro, .cv-detail").forEach(highlightMetrics);
    dialog.className = className;
    $("#dialog-body").replaceChildren(content);
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  function openProject(project) {
    const content = element("article");
    const info = element("div", "", "project-info");
    const title = element("h2", project.title);
    title.id = "dialog-title";
    if (project.category) info.append(element("p", project.category, "category"));
    info.append(title, tags(project.tools), element("p", project.summary, "description"));
    if (project.details) info.append(element("p", project.details, "description"));
    const buttons = element("div", "", "buttons");
    if (project.demo) buttons.append(link("Live demo", project.demo, "btn primary"));
    if (project.repo) buttons.append(link("Source code", project.repo, "btn secondary"));
    if (buttons.childElementCount) info.append(buttons);
    content.append(cover(project), info);
    showDialog(content, "case-study");
  }

  profile.projects.forEach((project, i) => {
    const card = element("article", "", "project");
    const body = element("div", "", "card-body");
    const title = element("h3");
    const button = element("button", project.title);
    button.setAttribute("aria-haspopup", "dialog");
    button.append(icon("external"));
    button.addEventListener("click", () => openProject(project));
    title.append(button);
    if (project.category) body.append(element("span", project.category, "category"));
    body.append(title, element("p", project.summary), tags(project.tools));
    card.append(cover(project), body);
    card.hidden = i > 2;
    $("#project-grid").append(card);
  });

  $("#more").hidden = profile.projects.length <= 3;
  if (profile.github) {
    $("#more-code").href = profile.github;
    $("#more-code").target = "_blank";
    $("#more-code").rel = "noopener noreferrer";
  }
  $("#more").addEventListener("click", () => {
    const expand = $("#more").getAttribute("aria-expanded") === "false";
    $("#more").setAttribute("aria-expanded", expand);
    fill("#more span", expand ? "Show fewer" : "View all projects");
    all(".project").slice(3).forEach(card => card.hidden = !expand);
    $("#more-code").hidden = !expand || !profile.github;
    if (expand) {
      const firstNew = $(".project:nth-child(4)");
      firstNew.querySelector("button").focus({preventScroll:true});
      firstNew.scrollIntoView({block:"center"});
    }
  });

  // Annotated skills and timeline
  const icons = "html css javascript typescript react nextjs nodejs python express postgresql mongodb redis git github docker figma vite linux java21 springboot springsecurity hibernate sqlite mysql maven junit5 postman flyway sql restapis javafx awsec2s3".split(" ");
  profile.skills.forEach(group => {
    const block = element("div", "", "skill-group");
    const list = element("ul");
    group.items.forEach(skill => {
      const item = element("li", skill);
      const slug = skill.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (icons.includes(slug)) {
        const image = new Image();
        image.src = "assets/skills/" + slug + ".svg";
        image.alt = "";
        if (["github","express","nextjs"].includes(slug)) image.className = "mono";
        item.prepend(image);
      } else {
        const badge = element("span", skill.slice(0,2).toUpperCase(), "fallback");
        badge.setAttribute("aria-hidden", "true");
        item.prepend(badge);
      }
      list.append(item);
    });
    block.append(element("h3", group.title), list);
    $("#skill-grid").append(block);
  });

  if (profile.specialties?.length) {
    $("#specialties").append(tags(profile.specialties));
  } else $("#specialties").hidden = true;

  profile.experience.forEach((job, index) => {
    const row = element("li");
    row.append(element("strong", job.title), element("span", job.place), element("small", job.dates));
    if (job.details) {
      const details = element("details");
      details.open = index === 0;
      details.append(element("summary","Role highlights"), element("p",job.details));
      row.append(details);
    }
    $("#history ol").append(row);
  });
  all("#summary, #bio p, .card-body p, #history details p").forEach(highlightMetrics);
  $("#history").hidden = !profile.experience.length;
  $("#about").hidden = !profile.about.length && !profile.experience.length && !$("#about .socials:not([hidden])");
  $("#skills").hidden = !profile.skills.length;
  $("#projects").hidden = !profile.projects.length;
  if ($("#projects").hidden) $(".buttons a").hidden = true;

  // The computer is a native toggle so touch and keyboard users can play too.
  const computer = $(".computer");
  const gaze = $(".gaze");
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  computer.addEventListener("click", () => {
    computer.setAttribute("aria-pressed", computer.getAttribute("aria-pressed") !== "true");
    if (motion.matches) {
      $(".beam").animate([{transform: "translateY(0)"}, {transform: "translateY(330px)"}], 650);
    }
  });

  function resetGaze() {
    gaze.style.removeProperty("transform");
  }
  function lookAtPointer(event) {
    if (event.pointerType === "touch") return;
    const rect = computer.getBoundingClientRect();
    // The eyes sit at (580, 249) in the 1200 x 800 illustration.
    const x = (event.clientX - rect.left) / rect.width - 580 / 1200;
    const y = (event.clientY - rect.top) / rect.height - 249 / 800;
    const distance = Math.max(.45, Math.hypot(x, y));
    gaze.style.transform = `translate(${24 * x / distance}px, ${14 * y / distance}px)`;
  }

  let reveal;
  function configureMotion() {
    const hero = $("#home");
    if (!motion.matches) {
      hero.removeEventListener("pointermove", lookAtPointer);
      hero.removeEventListener("pointerleave", resetGaze);
      resetGaze();
      reveal?.disconnect();
      return;
    }
    hero.addEventListener("pointermove", lookAtPointer, {passive: true});
    hero.addEventListener("pointerleave", resetGaze);
    if ("IntersectionObserver" in window) {
      reveal = new IntersectionObserver((entries, observer) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("arrived");
          observer.unobserve(entry.target);
        }
      });
      all(".project, .skill-group, #specialties, #about > div, #contact .wrap")
        .forEach(node => reveal.observe(node));
    }
  }
  configureMotion();
  motion.addEventListener("change", configureMotion);

  // The built-in resume is generated from the same data as the site.
  function openResume(event) {
    event.preventDefault();
    const page = element("article");
    const name = element("h2", profile.name);
    name.id = "dialog-title";
    page.append(name, element("strong", [profile.role, profile.location].filter(Boolean).join(" · ")));
    if (profile.status) page.append(element("div", profile.status));
    const contacts = element("div", "", "cv-contacts");
    if (profile.email) {
      const email = element("a", profile.email);
      email.href = "mailto:" + profile.email;
      contacts.append(email);
    }
    const socials = $(".socials").cloneNode(true);
    if (socials.childElementCount) contacts.append(socials);
    page.append(contacts);
    const controls = element("div","","cv-buttons");
    if (profile.resumePDF) {
      const download = element("a","Download PDF","btn primary");
      download.href = profile.resumePDF;
      download.download = "";
      controls.append(download);
    }
    const print = element("button", profile.resumePDF ? "Print" : "Print / Save as PDF", "btn secondary");
    print.onclick = () => window.print();
    controls.append(print);
    page.append(controls);
    if (profile.intro) page.append(element("p", profile.intro, "cv-intro"));
    if (profile.skills.length) page.append(element("h3", "Technical skills"));
    profile.skills.forEach(group => {
      const line = element("p", group.items.join(", "));
      line.prepend(element("b", group.title + " · "));
      page.append(line);
    });
    if (profile.specialties?.length) {
      const line = element("p", profile.specialties.join(", "));
      line.prepend(element("b", "Additional skills · "));
      page.append(line);
    }
    if (profile.experience.length) page.append(element("h3", "Experience, education & certification"));
    profile.experience.forEach(job => {
      const line = element("p", " — " + job.place + " · " + job.dates);
      line.prepend(element("b", job.title));
      if (job.details) line.append(element("span", job.details, "cv-detail"));
      page.append(line);
    });
    if (profile.projects.length) page.append(element("h3", "Selected projects"));
    profile.projects.slice(0,3).forEach(project => {
      const line = element("p");
      const heading = project.demo || project.repo
        ? link(project.title, project.demo || project.repo, "cv-project")
        : element("b", project.title);
      line.append(heading);
      if (project.tools.length) line.append(" · " + project.tools.join(", "));
      line.append(element("span", project.summary, "cv-detail"));
      page.append(line);
    });
    showDialog(page, "resume-page");
  }
  if (profile.resume) {
    $("#resume").href = profile.resume;
    $("#resume").target = "_blank";
    $("#resume").rel = "noopener noreferrer";
  } else $("#resume").addEventListener("click", openResume);

  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => $("#dialog-body").replaceChildren());

  // Navbar, color mode and email copy
  const toggle = $("#toggle");
  function menu(open) {
    toggle.setAttribute("aria-expanded", open);
    $("#toggle use").setAttribute("href", open ? "#cross" : "#menu");
    $("#navigation").classList.toggle("open", open);
  }
  toggle.onclick = () => {
    const open = toggle.getAttribute("aria-expanded") === "false";
    menu(open);
    if (open) $("#navigation a").focus({preventScroll: true});
  };
  document.addEventListener("click", event => { if (!toggle.contains(event.target)) menu(false) });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      menu(false);
      toggle.focus();
    }
  });
  document.addEventListener("focusin", event => {
    if (!event.target.closest(".site-header")) menu(false);
  });
  const nav = all("nav a").filter(anchor => {
    anchor.hidden = $(anchor.hash).hidden;
    return !anchor.hidden;
  });
  function updateNav() {
    const y = $(".site-header").offsetHeight + Math.min(160, innerHeight * .28);
    const active = nav.filter(anchor => anchor.offsetWidth && $(anchor.hash).getBoundingClientRect().top <= y).pop();
    nav.forEach(anchor => {
      if (anchor === active) anchor.setAttribute("aria-current", "location");
      else anchor.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", updateNav, {passive:true});
  window.addEventListener("resize", updateNav);
  updateNav();

  function themeLabel() {
    const dark = document.documentElement.dataset.theme === "dark";
    $("#theme").setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    $("#theme use").setAttribute("href", dark ? "#sun" : "#moon");
  }
  themeLabel();
  function switchTheme() {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("portfolio-theme", root.dataset.theme) } catch {}
    themeLabel();
  }
  $("#theme").onclick = () => {
    if (!motion.matches || !document.startViewTransition) return switchTheme();
    const {left, top, width, height} = $("#theme").getBoundingClientRect();
    document.documentElement.style.setProperty("--switch-center", `${left + width / 2}px ${top + height / 2}px`);
    document.startViewTransition(switchTheme);
  };

  let timeout;
  $("#copy-email").onclick = async () => {
    clearTimeout(timeout);
    try {
      await navigator.clipboard.writeText(profile.email);
      fill("#copied", "Email copied!");
    } catch {
      const range = new Range();
      range.selectNodeContents($("#email span"));
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      fill("#copied", "Email selected. Use your device’s Copy command.");
    }
    timeout = setTimeout(() => fill("#copied", ""), 4000);
  };
})();
