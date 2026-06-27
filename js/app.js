function initBottomNav(activePage) {
  const nav = document.getElementById("bottomNav");
  if (!nav) return;

  const pages = [
    { id: "home", href: "home.html", label: "Home", icon: "home" },
    { id: "dashboard", href: "dashboard.html", label: "Record", icon: "clipboard" },
    { id: "milestones", href: "milestones.html", label: "Milestones", icon: "star" },
    { id: "memories", href: "memories.html", label: "Album", icon: "image" },
    { id: "profile", href: "profile.html", label: "Profile", icon: "user" },
  ];

  nav.innerHTML = pages
    .map(
      (p) => `
    <a href="${p.href}" class="${p.id === activePage ? "active" : ""}">
      ${getNavIcon(p.icon)}
      ${p.label}
    </a>
  `
    )
    .join("");
}

function getNavIcon(type) {
  const icons = {
    home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    clipboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/></svg>`,
    star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    image: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
    user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  };
  return icons[type] || "";
}

function renderStatusBar() {
  return `
    <div class="status-bar">
      <span>9:41 AM</span>
      <div class="status-bar-icons">
        <span>●●●</span>
        <span>WiFi</span>
        <span>🔋</span>
      </div>
    </div>
  `;
}

function renderGrowthChart(svgId = "growthChart") {
  const svg = document.getElementById(svgId);
  if (!svg) return;

  const w = 320;
  const h = 100;
  const pad = { top: 10, right: 10, bottom: 5, left: 10 };

  const htPoints = [[0, 70], [33, 58], [66, 45], [100, 32]];
  const wtPoints = [[0, 78], [33, 65], [66, 52], [100, 40]];

  function toPath(points) {
    return points
      .map(([xp, yp], i) => {
        const x = pad.left + (xp / 100) * (w - pad.left - pad.right);
        const y = pad.top + (yp / 100) * (h - pad.top - pad.bottom);
        return `${i === 0 ? "M" : "L"} ${x} ${y}`;
      })
      .join(" ");
  }

  svg.innerHTML = `
    <path d="${toPath(htPoints)}" fill="none" stroke="#5eb3e4" stroke-width="2.5" stroke-linecap="round"/>
    <path d="${toPath(wtPoints)}" fill="none" stroke="#a8d8f3" stroke-width="2.5" stroke-linecap="round"/>
  `;
}

function renderPatientList(filter = "") {
  const container = document.getElementById("patientsList");
  if (!container) return;

  const q = filter.toLowerCase();
  const rows = PATIENTS_LIST.filter(
    (p) =>
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q)
  );

  container.innerHTML = rows
    .map(
      (p) => `
    <a href="dashboard.html" class="list-card">
      <img src="${p.avatar}" alt="" class="list-avatar" />
      <div class="list-info">
        <h3>${p.name}</h3>
        <p>${p.id} · ${p.status}</p>
      </div>
      <div class="list-meta">${p.lastVisit}</div>
    </a>
  `
    )
    .join("");
}

function renderHistory() {
  const container = document.getElementById("historyTimeline");
  if (!container) return;

  container.innerHTML = MEDICAL_HISTORY.map(
    (item) => `
    <div class="timeline-item">
      <div class="timeline-date">${item.date}</div>
      <div class="timeline-card">
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <span class="timeline-tag">${item.tag}</span>
      </div>
    </div>
  `
  ).join("");
}

function renderHome() {
  const session = getSession();
  const greeting = document.getElementById("homeGreeting");
  const quickLinks = document.getElementById("quickLinks");
  const remindersPreview = document.getElementById("remindersPreview");

  if (greeting) {
    const hour = new Date().getHours();
    const timeGreet = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
    greeting.textContent = `${timeGreet}, ${session?.name?.split(" ").slice(-2).join(" ") || "Parent"}`;
  }

  if (quickLinks) {
    const links = QUICK_LINKS.filter(
      (l) => !l.role || l.role === session?.role
    );
    quickLinks.innerHTML = links
      .map(
        (l) => `
      <a href="${l.href}" class="quick-link-card">
        <span class="quick-link-icon">${l.icon}</span>
        <span class="quick-link-label">${l.label}</span>
      </a>
    `
      )
      .join("");
  }

  if (remindersPreview) {
    remindersPreview.innerHTML = REMINDERS.slice(0, 3)
      .map(
        (r) => `
      <div class="reminder-row">
        <div class="reminder-icon ${r.type}">${getReminderEmoji(r.type)}</div>
        <div class="reminder-info">
          <p class="reminder-title">${r.title}</p>
          <p class="reminder-date">${r.date}</p>
        </div>
        ${r.urgent ? '<span class="badge badge-urgent">Soon</span>' : ""}
      </div>
    `
      )
      .join("");
  }
}

function getReminderEmoji(type) {
  const map = { appointment: "📅", vaccine: "💉", milestone: "⭐", growth: "📏" };
  return map[type] || "🔔";
}

function renderMilestones() {
  const container = document.getElementById("milestonesList");
  const progressEl = document.getElementById("milestoneProgress");
  if (!container) return;

  const done = MILESTONES.filter((m) => m.done).length;
  const total = MILESTONES.length;
  const pct = Math.round((done / total) * 100);

  if (progressEl) {
    progressEl.innerHTML = `
      <div class="progress-header">
        <span>${done} of ${total} achieved</span>
        <span>${pct}%</span>
      </div>
      <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
    `;
  }

  container.innerHTML = MILESTONES.map(
    (m) => `
    <div class="milestone-item ${m.done ? "done" : ""}">
      <div class="milestone-check">${m.done ? "✓" : ""}</div>
      <div class="milestone-body">
        <h3>${m.title}</h3>
        <p>Expected: ${m.age}${m.date ? ` · Achieved ${m.date}` : ""}</p>
      </div>
      ${m.done ? '<span class="badge badge-green">Done</span>' : '<span class="badge badge-pending">Upcoming</span>'}
    </div>
  `
  ).join("");
}

function renderMemories() {
  const container = document.getElementById("memoriesGrid");
  if (!container) return;

  container.innerHTML = MEMORIES.map(
    (m) => `
    <article class="memory-card">
      <div class="memory-photo" style="background:${m.color}">
        <span class="memory-emoji">📷</span>
      </div>
      <div class="memory-body">
        <h3>${m.title}</h3>
        <p class="memory-date">${m.date}</p>
        <p class="memory-caption">${m.caption}</p>
      </div>
    </article>
  `
  ).join("");
}

function renderImmunizations() {
  const container = document.getElementById("immunList");
  const summary = document.getElementById("immunSummary");
  if (!container) return;

  const done = IMMUNIZATIONS.filter((i) => i.status === "done").length;
  if (summary) {
    summary.innerHTML = `
      <p class="immun-summary-value">${done}/${IMMUNIZATIONS.length}</p>
      <p class="immun-summary-label">Vaccines completed</p>
    `;
  }

  container.innerHTML = IMMUNIZATIONS.map(
    (item) => `
    <div class="immun-row ${item.status}">
      <div class="immun-row-icon">${item.status === "done" ? "✓" : "○"}</div>
      <div class="immun-row-body">
        <h3>${item.name}</h3>
        <p>${item.date}</p>
      </div>
      <span class="badge ${item.status === "done" ? "badge-green" : "badge-pending"}">
        ${item.status === "done" ? "Done" : "Scheduled"}
      </span>
    </div>
  `
  ).join("");
}

function renderGrowthLog() {
  const container = document.getElementById("growthTable");
  if (!container) return;

  container.innerHTML = `
    <table class="data-table">
      <thead>
        <tr><th>Date</th><th>Age</th><th>Ht</th><th>Wt</th><th>Head</th></tr>
      </thead>
      <tbody>
        ${GROWTH_LOG.map(
          (r) => `
          <tr>
            <td>${r.date}</td>
            <td>${r.age}</td>
            <td>${r.height}</td>
            <td>${r.weight}</td>
            <td>${r.head}</td>
          </tr>
        `
        ).join("")}
      </tbody>
    </table>
  `;

  renderGrowthChart("growthPageChart");
}

function renderFeeding() {
  const feedingEl = document.getElementById("feedingList");
  const sleepEl = document.getElementById("sleepList");
  const summaryEl = document.getElementById("feedingSummary");

  if (summaryEl) {
    summaryEl.textContent = `${FEEDING_LOG.length} feedings logged today`;
  }

  if (feedingEl) {
    feedingEl.innerHTML = FEEDING_LOG.map(
      (f) => `
      <div class="log-row">
        <div class="log-time">${f.time}</div>
        <div class="log-body">
          <h3>${f.type}</h3>
          <p>${f.amount}${f.note ? ` · ${f.note}` : ""}</p>
        </div>
      </div>
    `
    ).join("");
  }

  if (sleepEl) {
    sleepEl.innerHTML = SLEEP_LOG.map(
      (s) => `
      <div class="log-row">
        <div class="log-time">😴</div>
        <div class="log-body">
          <h3>${s.period}</h3>
          <p>${s.duration} · ${s.note}</p>
        </div>
      </div>
    `
    ).join("");
  }
}

function renderReminders() {
  const container = document.getElementById("remindersList");
  if (!container) return;

  container.innerHTML = REMINDERS.map(
    (r) => `
    <div class="reminder-card ${r.urgent ? "urgent" : ""}">
      <div class="reminder-icon ${r.type}">${getReminderEmoji(r.type)}</div>
      <div class="reminder-info">
        <p class="reminder-title">${r.title}</p>
        <p class="reminder-date">${r.date}</p>
      </div>
      <span class="badge ${r.urgent ? "badge-urgent" : "badge-pending"}">${r.urgent ? "Soon" : "Scheduled"}</span>
    </div>
  `
  ).join("");
}

function renderProfile() {
  const session = getSession();
  const nameEl = document.getElementById("profileName");
  const roleEl = document.getElementById("profileRole");
  const menuEl = document.getElementById("profileMenu");

  if (nameEl) nameEl.textContent = session?.name || "User";
  if (roleEl) roleEl.textContent = session?.role === "doctor" ? "Pediatrician" : "Parent / Guardian";

  const menuItems = [
    { href: "dashboard.html", label: "Patient Record", icon: "📋" },
    { href: "growth.html", label: "Growth Log", icon: "📏" },
    { href: "immunizations.html", label: "Immunizations", icon: "💉" },
    { href: "feeding.html", label: "Feeding & Sleep", icon: "🍼" },
    { href: "appointments.html", label: "Book Appointment", icon: "📅" },
    { href: "history.html", label: "Medical History", icon: "🩺" },
    { href: "reminders.html", label: "Reminders", icon: "🔔" },
    { href: "patients.html", label: "Patient List", icon: "👶", role: "doctor" },
  ];

  if (menuEl) {
    menuEl.innerHTML = menuItems
      .filter((m) => !m.role || m.role === session?.role)
      .map(
        (m) => `
      <a href="${m.href}" class="menu-link">
        <span>${m.icon}</span>
        ${m.label}
        <svg class="menu-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
      </a>
    `
      )
      .join("");
  }

  document.getElementById("logoutBtn")?.addEventListener("click", (e) => {
    e.preventDefault();
    logout();
  });
}

function initCalendar() {
  const grid = document.getElementById("calendarGrid");
  const slotsContainer = document.getElementById("timeSlots");
  if (!grid || !slotsContainer) return;

  const days = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  const today = 10;
  const selected = 10;

  let html = days.map((d) => `<div class="cal-day-name">${d}</div>`).join("");

  for (let i = 1; i <= 30; i++) {
    const cls = ["cal-day", i === today ? "today" : "", i === selected ? "selected" : ""]
      .filter(Boolean)
      .join(" ");
    html += `<button type="button" class="${cls}">${i}</button>`;
  }

  grid.innerHTML = html;

  slotsContainer.innerHTML = TIME_SLOTS.map(
    (slot, i) =>
      `<button type="button" class="time-slot${i === 1 ? " selected" : ""}">${slot}</button>`
  ).join("");

  grid.querySelectorAll(".cal-day").forEach((btn) => {
    btn.addEventListener("click", () => {
      grid.querySelectorAll(".cal-day").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
    });
  });

  slotsContainer.querySelectorAll(".time-slot").forEach((btn) => {
    btn.addEventListener("click", () => {
      slotsContainer.querySelectorAll(".time-slot").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
    });
  });

  document.getElementById("bookBtn")?.addEventListener("click", () => {
    alert("Appointment booked for December 10, 2026 at 10:30 AM!");
  });
}

function initLogin() {
  const form = document.getElementById("loginForm");
  if (!form) return;

  if (getSession()) {
    redirectAfterLogin(getSession());
    return;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const userId = document.getElementById("userId").value;
    const password = document.getElementById("password").value;
    const errorEl = document.getElementById("loginError");

    const session = login(userId, password);
    if (!session) {
      errorEl.textContent = "Invalid ID or password. Try parent/parent123 or doctor/doctor123.";
      errorEl.classList.add("visible");
      return;
    }

    errorEl.classList.remove("visible");
    redirectAfterLogin(session);
  });
}
