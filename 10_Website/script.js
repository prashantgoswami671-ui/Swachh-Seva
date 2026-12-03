(() => {
  "use strict";

  const nav = document.querySelector("#primary-nav");
  const menuToggle = document.querySelector(".menu-toggle");
  menuToggle?.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    nav?.classList.toggle("is-open", !expanded);
  });
  nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }));

  const roles = {
    citizen: {
      title: "Citizen workspace",
      kicker: "HOUSEHOLD SERVICE VIEW",
      description: "Explore service information, collection-day guidance, household participation and community reporting concepts.",
      image: "assets/screenshots/citizen-home.png",
      alt: "Citizen workspace screenshot from the local demonstration prototype, with fictional sample data",
    },
    collector: {
      title: "Collector workspace",
      kicker: "FIELD COLLECTION VIEW",
      description: "Review route and household lists, record collection outcomes and view the separate buy-back and donation workflows.",
      image: "assets/screenshots/collector-dashboard.png",
      alt: "Collector workspace screenshot from the local demonstration prototype, with fictional sample data",
    },
    rrc: {
      title: "RRC Operator workspace",
      kicker: "MATERIALS & INVENTORY VIEW",
      description: "Explore separate records for purchased buy-back stock, voluntary donations, dry-waste inventory and dispatch.",
      image: "assets/screenshots/rrc-dashboard.png",
      alt: "RRC Operator workspace screenshot from the local demonstration prototype, with fictional sample data",
    },
    coordinator: {
      title: "Coordinator workspace",
      kicker: "OVERSIGHT & REPORTING VIEW",
      description: "Explore the proposed coordinator view for household records, community reports, inventory oversight and service summaries.",
      image: "assets/screenshots/coordinator-dashboard.png",
      alt: "Coordinator workspace screenshot from the local demonstration prototype, with fictional sample data",
    },
  };

  const tabs = [...document.querySelectorAll(".role-tab")];
  const title = document.querySelector("#role-title");
  const kicker = document.querySelector("#role-kicker");
  const description = document.querySelector("#role-description");
  const screenshot = document.querySelector("#role-screenshot");
  const screenshotLink = document.querySelector("#screenshot-link");

  function activateRole(tab, focus = false) {
    const data = roles[tab.dataset.role];
    if (!data) return;
    tabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
      item.setAttribute("tabindex", active ? "0" : "-1");
    });
    title.textContent = data.title;
    kicker.textContent = data.kicker;
    description.textContent = data.description;
    screenshot.src = data.image;
    screenshot.alt = data.alt;
    screenshotLink.href = data.image;
    if (focus) tab.focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateRole(tab));
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      let next = index;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      activateRole(tabs[next], true);
    });
  });
})();
