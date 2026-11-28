const paths = {
  "shield-phone":
    '<path d="m12 2 8 3v6c0 5-5 9-8 11-3-2-8-6-8-11V5z"/><rect x="8.5" y="6" width="7" height="11" rx="1.5"/><path d="M11 14h2"/>',
  "shield-check":
    '<path d="m12 2 8 3v6c0 5-5 9-8 11-3-2-8-6-8-11V5z"/><path d="m8 11 3 3 5-5"/>',
  "arrow-right": '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  "arrow-up-right": '<path d="M6 18 18 6M6 6h12v12"/>',
  "arrow-down": '<path d="M12 4v16m-6-6 6 6 6-6"/>',
  "check-circle": '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  activity: '<path d="M2 12h5l3-8 4 16 3-8h5"/>',
  smartphone:
    '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2M10 5h4"/>',
  history: '<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7M12 7v5l3 2"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  settings:
    '<path d="m9 3-1 3-3 1 1 4-2 2 2 3 3-1 2 3h3l1-3 3-1-1-4 2-2-2-3-3 1-2-3z"/><circle cx="11.5" cy="10.5" r="3"/>',
  home: '<path d="m3 10 9-7 9 7v11h-6v-7H9v7H3z"/>',
  link: '<path d="m10 13 4-4m-6 5-2 2a4 4 0 0 0 6 6l4-4a4 4 0 0 0 0-6M8 12a4 4 0 0 1 0-6l4-4a4 4 0 0 1 6 6l-2 2"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
  play: '<path d="m9 5 11 7-11 7z"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  x: '<path d="m6 6 12 12M6 18 18 6"/>',
  sliders:
    '<path d="M4 7h7m4 0h5M4 17h3m4 0h9"/><circle cx="13" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  alert: '<path d="m12 3 10 18H2zM12 9v5m0 2v1"/>',
  location:
    '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  volume:
    '<path d="M4 9h4l5-4v14l-5-4H4zM17 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
  battery:
    '<rect x="3" y="7" width="16" height="10" rx="2"/><path d="M22 10v4M6 10h10v4H6z"/>',
};
function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths["shield-check"]}</svg>`;
}
function hydrateIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((el) => {
    el.innerHTML = icon(el.dataset.icon);
  });
}

const toggle = (label, on = true) =>
  `<button class="app-toggle ${on ? "on" : ""}" role="switch" aria-checked="${on}" aria-label="${label}"><span></span></button>`;
const appRow = (ico, label, right) =>
  `<div class="app-row"><span class="app-row-icon">${icon(ico)}</span><span>${label}</span>${right || icon("chevron")}</div>`;
function homeScreen() {
  return `<div class="app-heading"><div><small>YOUR EVERYDAY SAFETY COMPANION</small><h3>FallAlert<span>.</span></h3></div><span class="app-avatar">${icon("user")}</span></div>
  <div class="monitor-card"><div class="monitor-ring"><div>${icon("shield-check")}<strong>Monitoring</strong><span class="monitor-state">Active</span></div></div><p class="monitor-description">We're keeping an eye on things.</p><span class="status-pill"><i></i> System running smoothly</span></div>
  <div class="app-section-heading">Your device <span>View all ${icon("chevron")}</span></div>
  <div class="app-device"><span class="app-device-icon">${icon("smartphone")}</span><div><strong>My Smartphone</strong><small><i class="live-dot"></i> Connected · This device</small></div><span class="device-battery">${icon("battery")}<small>86%</small></span></div>
  <div class="app-section-heading">Monitoring settings</div><div class="app-box">${appRow("shield-check", "Fall detection", toggle("Fall detection"))}${appRow("sliders", "Sensitivity", '<span class="app-value">Medium</span>')}${appRow("activity", "Status", '<span class="app-value running">Running</span>')}</div><div class="app-sensors"><span><i class="live-dot"></i> Accelerometer</span><span><i class="live-dot"></i> Gyroscope</span></div>`;
}
function devicesScreen() {
  return `<div class="app-page-heading"><h3>Connected Devices</h3><p>Your connections, at a glance.</p></div><div class="app-summary"><span class="icon-tile">${icon("smartphone")}</span><strong>1 <small>connected device</small></strong><span class="status-pill"><i></i> Online</span></div><div class="app-section-heading">My devices <span>1 device</span></div><div class="device-detail"><div class="device-detail-top"><span class="app-device-icon">${icon("smartphone")}</span><span class="online-badge">● Online</span></div><h4>My Smartphone</h4><p>This device</p><div><span>Connection status</span><strong class="green-text">Connected</strong></div><div><span>Last active</span><strong>Just now</strong></div><div><span>Monitoring</span><strong>Enabled</strong></div></div><button class="app-primary pair-device">${icon("plus")} Pair New Device</button><div class="app-tip">${icon("info")}<p>Keep your devices connected to stay up to date with monitoring activity.</p></div>`;
}
const alerts = [
  {
    type: "Critical",
    date: "Today, 10:42 AM",
    location: "28.6139° N, 77.2090° E",
  },
  {
    type: "Medium",
    date: "Yesterday, 3:18 PM",
    location: "28.6129° N, 77.2295° E",
  },
  {
    type: "Medium",
    date: "Nov 24, 9:06 AM",
    location: "28.6139° N, 77.2090° E",
  },
];
function historyScreen() {
  return `<div class="app-page-heading"><h3>Alert History</h3><p>A clearer picture of your activity.</p></div><div class="history-stats"><div><strong>03</strong><small>Total alerts</small></div><div><strong class="red-text">01</strong><small>Critical</small></div><div><strong class="amber-text">02</strong><small>Medium</small></div></div><div class="history-filters" aria-label="Filter sample alerts"><button class="selected" data-filter="All" aria-pressed="true">All</button><button data-filter="Critical" aria-pressed="false">Critical</button><button data-filter="Medium" aria-pressed="false">Medium</button></div><div class="alert-list">${alerts.map((a) => `<article class="app-alert" data-severity="${a.type}"><div class="app-alert-top"><span class="alert-icon ${a.type.toLowerCase()}">${icon("alert")}</span><div><strong>Potential fall detected</strong><small>${a.date}</small></div></div><span class="severity ${a.type.toLowerCase()}">${a.type} alert</span><p>${icon("location")}${a.location}</p></article>`).join("")}</div><p class="sample-label">Illustrative alert records · Sample data</p>`;
}
function settingsScreen() {
  return `<div class="app-page-heading"><h3>Settings</h3><p>A little more you.</p></div><div class="app-profile"><span class="profile-avatar">${icon("user")}</span><div><strong>FallAlert User</strong><small>Your personal account</small></div>${icon("chevron")}</div><div class="app-section-heading">MONITORING</div><div class="app-box">${appRow("sliders", "Sensitivity", '<select class="sensitivity-select" aria-label="Demo sensitivity"><option>Low</option><option selected>Medium</option><option>High</option></select>')}${appRow("shield-check", "Fall detection", toggle("Fall detection"))}</div><div class="app-section-heading">NOTIFICATIONS</div><div class="app-box">${appRow("bell", "Notifications", toggle("Notifications"))}${appRow("volume", "Alert sound", toggle("Alert sound"))}${appRow("smartphone", "Vibration", toggle("Vibration"))}</div><div class="app-section-heading">GENERAL</div><div class="app-box">${appRow("smartphone", "Connected devices")}${appRow("user", "Account settings")}</div><div class="app-version">FallAlert · Designed for everyday safety<br>Concept preview</div>`;
}
const screens = {
  home: homeScreen,
  devices: devicesScreen,
  history: historyScreen,
  settings: settingsScreen,
};
function renderPhone(el, screen = el.dataset.screen) {
  const interactive = el.dataset.interactive === "true";
  el.dataset.screen = screen;
  el.innerHTML = `<div class="phone-buttons"></div><div class="phone-display"><div class="phone-status"><strong>9:41</strong><div class="dynamic-island"></div><span>▂▄▆ <b>◔</b> ▰</span></div><div class="app-content">${screens[screen]()}</div><div class="app-nav">${[
    ["home", "Home"],
    ["devices", "Devices"],
    ["history", "History"],
    ["settings", "Settings"],
  ]
    .map(
      ([key, label]) =>
        `<button class="${screen === key ? "selected" : ""}" data-phone-tab="${key}" aria-label="${label} demo screen" ${screen === key ? 'aria-current="page"' : ""}>${icon(key === "devices" ? "smartphone" : key)}<span>${label}</span></button>`,
    )
    .join("")}</div><div class="home-indicator"></div></div>`;
  if (!interactive) {
    el.setAttribute("aria-hidden", "true");
    el.inert = true;
  }
}
document.querySelectorAll(".phone").forEach((el) => renderPhone(el));
hydrateIcons();

const header = document.querySelector(".header");
window.addEventListener(
  "scroll",
  () => header.classList.toggle("scrolled", window.scrollY > 20),
  { passive: true },
);
const menu = document.querySelector(".menu-button");
function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-label", "Open navigation");
  document.querySelector(".nav-links").classList.remove("open");
}
menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation",
  );
  document.querySelector(".nav-links").classList.toggle("open", open);
});
document
  .querySelectorAll(".nav-links a")
  .forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});
const previewPhone = document.querySelector(".preview-phone");
const compactPreview = window.matchMedia("(max-width: 700px)");
function updateTabOrientation() {
  document
    .querySelector(".preview-tabs")
    .setAttribute(
      "aria-orientation",
      compactPreview.matches ? "horizontal" : "vertical",
    );
}
updateTabOrientation();
compactPreview.addEventListener("change", updateTabOrientation);
function setTab(tab, focus = false) {
  document.querySelectorAll("[data-tab]").forEach((button) => {
    const active = button.dataset.tab === tab;
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
    if (active && focus) button.focus();
  });
  document
    .querySelector("#preview-panel")
    .setAttribute("aria-labelledby", `tab-${tab}`);
  renderPhone(previewPhone, tab);
  previewPhone.classList.remove("screen-change");
  void previewPhone.offsetWidth;
  previewPhone.classList.add("screen-change");
}
document
  .querySelectorAll("[data-tab]")
  .forEach((btn) =>
    btn.addEventListener("click", () => setTab(btn.dataset.tab)),
  );
document.querySelector(".preview-tabs").addEventListener("keydown", (e) => {
  const tabs = ["home", "devices", "history", "settings"];
  let index = tabs.indexOf(document.activeElement.dataset.tab);
  if (index < 0) return;
  if (
    ["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End"].includes(
      e.key,
    )
  ) {
    e.preventDefault();
    index =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? 3
          : (index + (["ArrowDown", "ArrowRight"].includes(e.key) ? 1 : 3)) % 4;
    setTab(tabs[index], true);
  }
});
document
  .querySelectorAll(".preview-link")
  .forEach((link) =>
    link.addEventListener("click", () => setTab(link.dataset.targetTab)),
  );
let toastTimer;
function toast(message) {
  const el = document.querySelector(".toast");
  el.textContent = message;
  el.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("visible"), 3500);
}
previewPhone.addEventListener("click", (e) => {
  const nav = e.target.closest("[data-phone-tab]");
  if (nav) {
    setTab(nav.dataset.phoneTab);
    return;
  }
  const toggle = e.target.closest(".app-toggle");
  if (toggle) {
    const on = toggle.getAttribute("aria-checked") !== "true";
    toggle.setAttribute("aria-checked", String(on));
    toggle.classList.toggle("on", on);
    if (
      toggle.getAttribute("aria-label") === "Fall detection" &&
      previewPhone.dataset.screen === "home"
    ) {
      previewPhone.querySelector(".monitor-state").textContent = on
        ? "Active"
        : "Paused";
      previewPhone
        .querySelector(".monitor-ring")
        .classList.toggle("paused", !on);
      previewPhone.querySelector(".monitor-description").textContent = on
        ? "We're keeping an eye on things."
        : "Monitoring is paused in this demo.";
      previewPhone.querySelector(".status-pill").innerHTML =
        `<i></i> ${on ? "System running smoothly" : "Monitoring paused in this demo"}`;
      const state = previewPhone.querySelector(".running");
      state.textContent = on ? "Running" : "Paused";
    }
    toast(
      `Demo: ${toggle.getAttribute("aria-label")} ${on ? "enabled" : "disabled"}. No device settings changed.`,
    );
  }
  const filter = e.target.closest("[data-filter]");
  if (filter) {
    previewPhone.querySelectorAll("[data-filter]").forEach((b) => {
      b.classList.toggle("selected", b === filter);
      b.setAttribute("aria-pressed", String(b === filter));
    });
    previewPhone
      .querySelectorAll("[data-severity]")
      .forEach(
        (card) =>
          (card.hidden =
            filter.dataset.filter !== "All" &&
            card.dataset.severity !== filter.dataset.filter),
      );
  }
  if (e.target.closest(".pair-device")) showDialog("pair");
});
previewPhone.addEventListener("change", (e) => {
  if (e.target.matches(".sensitivity-select"))
    toast(
      `Demo sensitivity set to ${e.target.value.toLowerCase()}. No device settings changed.`,
    );
});

const dialog = document.querySelector("#info-dialog");
const dialogContent = {
  get: `<span class="eyebrow">MEET YOUR EVERYDAY COMPANION</span><h2 id="dialog-title">A smarter step starts here.</h2><p>Get to know FallAlert through our interactive app preview. Download links haven't been provided yet, so there are no app store links available on this site.</p><a class="button dialog-explore" href="#app-preview">Explore the app preview ${icon("arrow-right")}</a><small>This is a product concept website, not a live fall-monitoring service.</small>`,
  contact: `<h2 id="dialog-title">Let's stay connected.</h2><p>Contact details for FallAlert haven't been published yet. Please reach out to the project owner directly for questions about the application.</p><p>No contact form is active and no personal information is collected through this page.</p>`,
  privacy: `<span class="eyebrow">WEBSITE PRIVACY NOTICE</span><h2 id="dialog-title">Your privacy matters.</h2><p>This concept website does not request account information, collect form submissions, use analytics, or access your phone's sensors or location. Preview interactions run in your browser and are not saved.</p><p>The hosting provider may process standard technical access logs. This notice describes this demonstration website only, not the mobile application. A complete app privacy policy must be provided before launch.</p>`,
  terms: `<span class="eyebrow">DEMONSTRATION WEBSITE</span><h2 id="dialog-title">A few important details.</h2><p>This website presents a FallAlert product concept. All devices, alerts, coordinates, and monitoring statuses in the previews are illustrative. The website does not detect falls, connect devices, or send safety notifications.</p><p>FallAlert is not a medical device or an emergency service. Detection is not guaranteed. In an emergency, contact local emergency services. Final application terms must be published before release.</p>`,
  pair: `<span class="eyebrow">INTERACTIVE PREVIEW</span><h2 id="dialog-title">A connection, illustrated.</h2><p>In the application, this is where you would begin connecting a smartphone. Device pairing is not available in this browser preview, and no connection has been made.</p><button class="button dialog-done">Got it ${icon("check-circle")}</button>`,
};
function showDialog(type) {
  document.querySelector("#dialog-content").innerHTML = dialogContent[type];
  dialog.showModal();
}
document
  .querySelectorAll("[data-get-app]")
  .forEach((b) => b.addEventListener("click", () => showDialog("get")));
document
  .querySelectorAll("[data-dialog]")
  .forEach((b) =>
    b.addEventListener("click", () => showDialog(b.dataset.dialog)),
  );
document
  .querySelector(".dialog-close")
  .addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  if (
    e.target.closest(".dialog-explore,.dialog-done") ||
    (e.target === dialog &&
      (e.offsetX < 0 ||
        e.offsetX > dialog.clientWidth ||
        e.offsetY < 0 ||
        e.offsetY > dialog.clientHeight))
  )
    dialog.close();
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          revealObserver.unobserve(entry.target);
        }
      }),
    { threshold: 0.08 },
  );
  document.querySelectorAll(".reveal").forEach((el) => {
    el.classList.add("will-reveal");
    revealObserver.observe(el);
  });
  const navObserver = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          document
            .querySelectorAll(".nav-links a")
            .forEach((a) =>
              a.classList.toggle("active", a.hash === `#${entry.target.id}`),
            );
        }
      }),
    { rootMargin: "-15% 0px -55% 0px" },
  );
  document
    .querySelectorAll("#home,#features,#how-it-works,#app-preview,#safety")
    .forEach((s) => navObserver.observe(s));
}
