/* Swachh Seva interactive prototype. All records are fictional and stored locally. */
(() => {
  "use strict";

  const STORE_KEY = "swachh-seva-prototype-v1";
  const GPs = ["Siwalibari South", "Siwalibari North", "Siwalibari East", "Siwalibari Middle"];
  const MATERIALS = ["Newspapers", "Accepted plastics", "Iron / other metals"];
  const DEFAULT_RATES = { "Newspapers": 12, "Accepted plastics": 10, "Iron / other metals": 25 };
  const DRY_MATERIAL_ALIASES = {
    "mixed dry recyclables": "Mixed dry recyclables",
    "mixed dry recyclable": "Mixed dry recyclables",
    "accepted plastics": "Accepted plastics",
    "accepted plastic": "Accepted plastics",
    "plastics": "Accepted plastics",
    "plastic": "Accepted plastics",
    "newspapers": "Newspapers",
    "newspaper": "Newspapers",
    "paper": "Newspapers",
    "iron / other metals": "Iron / other metals",
    "iron": "Iron / other metals",
    "metals": "Iron / other metals",
    "metal": "Iron / other metals"
  };
  const ISSUE_CATEGORIES = ["Litter / dumping", "Overflowing bin", "Missed collection", "Drain / water concern", "Other cleanliness issue"];
  const DONATION_CATEGORIES = ["Clothes", "Books and school supplies", "Utensils", "Household items", "Other accepted items"];
  const DONATION_CONDITIONS = ["Good", "Usable", "Needs inspection"];
  const DONATION_SOURCES = ["Advance notice", "During regular visit"];
  const DEMO_RECIPIENTS = ["Demo community library — illustrative", "Demo school reuse room — illustrative", "Demo self-help group workshop — illustrative", "Other illustrative destination (not confirmed)"];
  const NAV = {
    citizen: [["home", "⌂", "Home"], ["schedule", "▦", "Collection schedule"], ["earnings", "₹", "My earnings"], ["sell", "↗", "Sell or donate"], ["community", "◎", "Community"], ["profile", "◉", "Profile"]],
    collector: [["overview", "⌂", "Dashboard"], ["households", "▤", "Households"], ["buyback", "₹", "Buy-back"], ["donations", "♧", "Donations"], ["register", "+", "Register household"]],
    rrc: [["dashboard", "⌂", "Dashboard"], ["donations", "♧", "Donation inspections"], ["inventory", "▤", "Dry-waste inventory"], ["dispatch", "↗", "Dispatch records"]],
    coordinator: [["dashboard", "⌂", "Dashboard"], ["approvals", "✓", "Household approvals"], ["settlements", "₹", "Monthly settlements"], ["routes", "⌖", "Routes & rates"], ["issues", "◎", "Community reports"], ["finance", "▤", "Recycler verification"]]
  };
  const ROLE_NAMES = { citizen: "Citizen workspace", collector: "Collector workspace", rrc: "RRC operator workspace", coordinator: "Coordinator workspace" };
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const money = n => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(Number(n) || 0);
  const roundMoney = n => Math.round((Number(n) + Number.EPSILON) * 100) / 100;
  const weight = n => `${Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })} kg`;
  const nowISO = () => new Date().toISOString();
  const localDateISO = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  const dateLabel = date => date && !Number.isNaN(new Date(date).getTime()) ? new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—";
  const dateTimeLabel = date => date && !Number.isNaN(new Date(date).getTime()) ? new Date(date).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "—";
  const monthKey = date => {
    if (typeof date === "string" && /^\d{4}-\d{2}$/.test(date)) return date;
    if (typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)) return date.slice(0, 7);
    const d = new Date(date || nowISO());
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  };
  const monthLabel = key => {
    const [y, m] = key.split("-").map(Number);
    return new Date(y, m - 1, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  };
  const newId = prefix => `${prefix}-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 5).toUpperCase()}`;
  const areaFor = id => (state.households.find(h => h.id === id) || {}).area || "Area pending";
  const clusterFor = id => (state.households.find(h => h.id === id) || {}).cluster || "A";
  const validMonthKey = value => /^\d{4}-(0[1-9]|1[0-2])$/.test(String(value || ""));
  const validDate = value => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value || ""))) return false;
    const [year, month, day] = value.split("-").map(Number);
    const parsed = new Date(year, month - 1, day);
    return parsed.getFullYear() === year && parsed.getMonth() === month - 1 && parsed.getDate() === day;
  };
  const isFutureDate = value => validDate(value) && value > localDateISO();
  const normalizeMaterialName = value => {
    const raw = String(value || "").trim().replace(/\s+/g, " ");
    if (!raw) return "";
    return DRY_MATERIAL_ALIASES[raw.toLowerCase()] || raw;
  };
  const cloneState = value => JSON.parse(JSON.stringify(value));

  function makeSeed() {
    const month = monthKey(nowISO());
    const lastMonthDate = new Date();
    lastMonthDate.setMonth(lastMonthDate.getMonth() - 1);
    const lastMonth = monthKey(lastMonthDate.toISOString());
    return {
      rates: { ...DEFAULT_RATES },
      households: [
        { id: "HH-S-001", name: "Asha Devi", gp: GPs[0], area: "Station Para", cluster: "A", phone: "Not shown in public view", status: "Active", qr: "DEMO-HH-S-001", approvedAt: nowISO() },
        { id: "HH-S-002", name: "Ravi Kumar", gp: GPs[0], area: "Station Para", cluster: "A", phone: "Not shown in public view", status: "Active", qr: "DEMO-HH-S-002", approvedAt: nowISO() },
        { id: "HH-S-003", name: "Mina Soren", gp: GPs[0], area: "School Road", cluster: "A", phone: "Not shown in public view", status: "Active", qr: "DEMO-HH-S-003", approvedAt: nowISO() },
        { id: "HH-S-004", name: "Salim Ansari", gp: GPs[0], area: "School Road", cluster: "B", phone: "Not shown in public view", status: "Active", qr: "DEMO-HH-S-004", approvedAt: nowISO() },
        { id: "HH-S-005", name: "Pooja Mahato", gp: GPs[0], area: "Market Lane", cluster: "B", phone: "Not shown in public view", status: "Active", qr: "DEMO-HH-S-005", approvedAt: nowISO() },
        { id: "HH-S-006", name: "Imran Sheikh", gp: GPs[0], area: "Market Lane", cluster: "B", phone: "Not shown in public view", status: "Active", qr: "DEMO-HH-S-006", approvedAt: nowISO() }
      ],
      registrations: [
        { id: "REG-DEMO-01", name: "Nirmala Devi", gp: GPs[0], area: "School Road", cluster: "A", submittedBy: "Field staff — demo", submittedAt: nowISO(), status: "Pending coordinator review", notes: "Fictional registration awaiting maker-checker approval." }
      ],
      visits: {},
      buybacks: [
        { id: "BB-DEMO-00", householdId: "HH-S-002", collector: "Collector — demo", timestamp: new Date(lastMonthDate.setDate(18)).toISOString(), month: lastMonth, items: [{ material: "Newspapers", weight: 25 / 12, rate: 12, value: 25 }], total: 25, verified: true, verifiedAt: nowISO(), verifiedBy: "Coordinator — demo" },
        { id: "BB-DEMO-01", householdId: "HH-S-002", collector: "Collector — demo", timestamp: nowISO(), month, items: [{ material: "Newspapers", weight: 5.5, rate: 12, value: 66 }, { material: "Accepted plastics", weight: 2, rate: 10, value: 20 }], total: 86, verified: false }
      ],
      settlements: [
        { id: "SET-DEMO-01", householdId: "HH-S-002", amount: 25, month: lastMonth, recordedAt: new Date(lastMonthDate.setDate(20)).toISOString(), recordedBy: "Coordinator — demo", note: "Illustrative prior settlement record; fictional demo data.", allocations: [{ transactionId: "BB-DEMO-00", amount: 25 }] }
      ],
      requests: [{ id: "REQ-DEMO-01", householdId: "HH-S-003", kind: "Sell", createdAt: nowISO(), note: "Has accepted materials ready — demo request." }],
      donations: [
        { id: "DON-DEMO-01", householdId: "HH-S-001", category: "Books and school supplies", description: "Small bundle of gently used books (demo)", quantity: 3, condition: "Good", offeredVia: "Advance notice", offeredAt: nowISO(), status: "Pending inspection", inspectionNote: "" }
      ],
      donationInventory: [],
      donationDistributions: [],
      dryReceipts: [
        { id: "DRY-DEMO-01", material: "Mixed dry recyclables", weight: 42, date: nowISO(), note: "Synthetic demonstration stock; not actual collection." },
        { id: "DRY-DEMO-02", material: "Accepted plastics", weight: 18, date: nowISO(), note: "Synthetic demonstration stock; not actual collection." },
        { id: "DRY-DEMO-03", material: "Newspapers", weight: 12, date: nowISO(), note: "Synthetic demonstration stock; not actual collection." }
      ],
      dispatches: [
        { id: "DSP-DEMO-01", material: "Accepted plastics", weight: 4, date: nowISO(), destination: "Illustrative buyer — not confirmed", reference: "DEMO-REF-01", status: "Dispatched" }
      ],
      sales: [],
      receipts: [],
      issues: [
        { id: "ISS-DEMO-01", category: "Litter / dumping", description: "Fictional sample report: litter noticed near a community lane.", gp: GPs[0], area: "Station Para", location: "Near the demo community noticeboard", reporterHouseholdId: "HH-S-003", submittedAt: nowISO(), status: "Reported", assignee: "", resolutionNote: "", beforeEvidence: "", afterEvidence: "" },
        { id: "ISS-DEMO-02", category: "Overflowing bin", description: "Fictional sample report currently being followed up.", gp: GPs[0], area: "Market Lane", location: "Demo market-side collection point", reporterHouseholdId: "HH-S-005", submittedAt: nowISO(), status: "In Progress", assignee: "Community team — demo", resolutionNote: "", beforeEvidence: "", afterEvidence: "" }
      ],
      routes: { "Station Para": { collector: "Collector A — demo", cluster: "A" }, "School Road": { collector: "Collector B — demo", cluster: "A" }, "Market Lane": { collector: "Collector C — demo", cluster: "B" } },
      audit: [{ at: nowISO(), actor: "System — demo", action: "Fictional sample dataset initialized." }]
    };
  }

  function normalizeState(data) {
    const seed = makeSeed();
    const merged = { ...seed, ...data };
    for (const key of ["households", "registrations", "buybacks", "settlements", "requests", "donations", "donationInventory", "donationDistributions", "dryReceipts", "dispatches", "sales", "receipts", "issues", "audit"]) {
      if (!Array.isArray(merged[key])) merged[key] = seed[key];
    }
    merged.rates = { ...DEFAULT_RATES, ...(merged.rates && typeof merged.rates === "object" ? merged.rates : {}) };
    merged.visits = merged.visits && typeof merged.visits === "object" && !Array.isArray(merged.visits) ? merged.visits : {};
    merged.routes = merged.routes && typeof merged.routes === "object" && !Array.isArray(merged.routes) ? merged.routes : seed.routes;
    merged.buybacks = merged.buybacks.filter(tx => tx && typeof tx === "object").map(tx => {
      const items = Array.isArray(tx.items) ? tx.items.filter(item => item && MATERIALS.includes(item.material) && Number.isFinite(Number(item.weight)) && Number(item.weight) > 0 && Number.isFinite(Number(item.rate)) && Number(item.rate) >= 0).map(item => ({ ...item, weight: Number(item.weight), rate: Number(item.rate), value: roundMoney(Number(item.weight) * Number(item.rate)) })) : [];
      const verified = tx.verified === true || (tx.verified === undefined && Boolean(tx.verifiedAt));
      const month = validMonthKey(tx.month) ? tx.month : (validDate(String(tx.timestamp || "").slice(0, 10)) ? monthKey(tx.timestamp) : "Unassigned");
      return { ...tx, month, items, total: roundMoney(items.reduce((sum, item) => sum + item.value, 0)), verified, verifiedAt: tx.verifiedAt || (verified ? tx.timestamp : ""), verifiedBy: tx.verifiedBy || (verified ? "Legacy demo review" : "") };
    });
    const txById = new Map(merged.buybacks.map(tx => [tx.id, tx]));
    const originalSettlements = merged.settlements.filter(settlement => settlement && typeof settlement === "object")
      .slice().sort((a, b) => String(a.recordedAt || "").localeCompare(String(b.recordedAt || "")));
    merged.settlements = [];
    for (const settlement of originalSettlements) {
      const month = validMonthKey(settlement.month) ? settlement.month : (validDate(String(settlement.recordedAt || "").slice(0, 10)) ? monthKey(settlement.recordedAt) : "Unassigned");
      const requestedAmount = roundMoney(Number(settlement.amount));
      const allocations = [];
      let remaining = Number.isFinite(requestedAmount) && requestedAmount > 0 ? requestedAmount : 0;

      const addAllocation = (tx, requested) => {
        if (!tx || tx.householdId !== settlement.householdId || !tx.verified || tx.month > month) return;
        const alreadyAllocated = merged.settlements.flatMap(s => s.allocations || [])
          .concat(allocations)
          .filter(a => a.transactionId === tx.id)
          .reduce((sum, a) => sum + Number(a.amount), 0);
        const capacity = roundMoney(Math.max(0, Number(tx.total) - alreadyAllocated));
        const requestedValue = roundMoney(requested);
        const applied = roundMoney(Math.min(remaining, requestedValue, capacity));
        if (Number.isFinite(applied) && applied > 0) {
          allocations.push({ transactionId: tx.id, amount: applied });
          remaining = roundMoney(Math.max(0, remaining - applied));
        }
      };

      if (Array.isArray(settlement.allocations) && settlement.allocations.length) {
        for (const allocation of settlement.allocations) {
          if (remaining <= 0) break;
          addAllocation(allocation && txById.get(allocation.transactionId), Number(allocation && allocation.amount));
        }
      } else if (remaining > 0) {
        const eligible = merged.buybacks
          .filter(tx => tx.householdId === settlement.householdId && tx.verified && tx.month <= month)
          .sort((a, b) => a.month.localeCompare(b.month) || String(a.timestamp).localeCompare(String(b.timestamp)));
        for (const tx of eligible) {
          if (remaining <= 0) break;
          addAllocation(tx, remaining);
        }
      }

      const allocatedAmount = roundMoney(allocations.reduce((sum, allocation) => sum + Number(allocation.amount), 0));
      if (allocatedAmount <= 0) continue;
      merged.settlements.push({
        ...settlement,
        amount: allocatedAmount,
        month,
        allocations,
        unallocatedAmount: 0
      });
    }
    merged.dryReceipts = merged.dryReceipts.filter(receipt => receipt && typeof receipt === "object").map(receipt => ({ ...receipt, weight: Number.isFinite(Number(receipt.weight)) && Number(receipt.weight) > 0 ? Number(receipt.weight) : 0, material: normalizeMaterialName(receipt.material) || "Unspecified dry material" }));
    merged.dispatches = merged.dispatches.filter(dispatch => dispatch && typeof dispatch === "object").map(dispatch => ({ ...dispatch, weight: Number.isFinite(Number(dispatch.weight)) && Number(dispatch.weight) > 0 ? Number(dispatch.weight) : 0, material: normalizeMaterialName(dispatch.material) || "Unspecified dry material" }));
    merged.sales = merged.sales.filter(sale => sale && typeof sale === "object").map(sale => ({ ...sale, quantity: Number.isFinite(Number(sale.quantity)) && Number(sale.quantity) > 0 ? Number(sale.quantity) : 0, amount: Number.isFinite(Number(sale.amount)) && Number(sale.amount) > 0 ? Number(sale.amount) : 0, reference: String(sale.reference || "") }));
    merged.receipts = merged.receipts.filter(receipt => receipt && typeof receipt === "object").map(receipt => ({ ...receipt, amount: Number.isFinite(Number(receipt.amount)) && Number(receipt.amount) > 0 ? Number(receipt.amount) : 0, reference: String(receipt.reference || "") }));
    merged.donations = merged.donations.filter(donation => donation && typeof donation === "object").map(donation => ({ ...donation, quantity: Number.isFinite(Number(donation.quantity)) && Number(donation.quantity) > 0 ? Number(donation.quantity) : 0 }));
    merged.donationInventory = merged.donationInventory.filter(item => item && typeof item === "object").map(item => ({ ...item, quantity: Number.isFinite(Number(item.quantity)) && Number(item.quantity) > 0 ? Number(item.quantity) : 0 }));
    merged.donationDistributions = merged.donationDistributions.filter(record => record && typeof record === "object").map(record => ({ ...record, quantity: Number.isFinite(Number(record.quantity)) && Number(record.quantity) > 0 ? Number(record.quantity) : 0 }));
    return merged;
  }
  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return makeSeed();
      const data = JSON.parse(raw);
      if (!data || typeof data !== "object" || Array.isArray(data)) return makeSeed();
      const normalized = normalizeState(data);
      try { localStorage.setItem(STORE_KEY, JSON.stringify(normalized)); }
      catch (error) { console.warn("Normalized local demo data could not be written back.", error); }
      return normalized;
    } catch (error) {
      console.warn("Local demo data could not be read; starting with sample data.", error);
      return makeSeed();
    }
  }
  let state = loadState();
  let lastSavedSnapshot = cloneState(state);
  let role = "citizen";
  let page = "home";
  let settlementPeriod = monthKey(nowISO());
  let toastTimer;

  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
      lastSavedSnapshot = cloneState(state);
      return true;
    } catch (error) {
      state = cloneState(lastSavedSnapshot);
      render();
      notify("NOT SAVED: localStorage write failed. The unsaved change was reverted.", "error");
      console.error(error);
      return false;
    }
  }
  function recordAudit(action, actor = actorName()) {
    state.audit.unshift({ at: nowISO(), actor, action });
    state.audit = state.audit.slice(0, 100);
  }
  function actorName() { return role === "coordinator" ? "Coordinator — demo" : role === "collector" ? "Collector — demo" : role === "rrc" ? "RRC operator — demo" : "Citizen — demo"; }
  function notify(message, tone = "") {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.toggle("error", tone === "error");
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
  }
  function pageTitle(key) {
    for (const [k, , label] of NAV[role]) if (k === key) return label;
    return key;
  }
  function navMarkup() {
    const list = NAV[role].map(([key, icon, label]) => `<button type="button" class="nav-item ${key === page ? "active" : ""}" data-nav="${key}"><span class="nav-icon" aria-hidden="true">${icon}</span>${esc(label)}</button>`).join("");
    $("#sideNav").innerHTML = list;
    $("#mobileNav").innerHTML = list;
    $("#workspaceLabel").textContent = ROLE_NAMES[role].toUpperCase();
    $("#roleSwitcher").value = role;
  }
  function heading(title, description, eyebrow = "SWACHH SEVA · DEMONSTRATION") {
    return `<div class="page-heading"><div><div class="eyebrow">${esc(eyebrow)}</div><h1>${esc(title)}</h1><p>${esc(description)}</p></div></div>`;
  }
  function card(title, body, extra = "") { return `<section class="card ${extra}"><h2>${title}</h2>${body}</section>`; }
  function metric(label, value, note, icon = "•") {
    return `<div class="card metric-card"><span class="metric-icon">${icon}</span><div class="metric-label">${esc(label)}</div><div class="metric-value">${value}</div><div class="metric-note">${esc(note)}</div></div>`;
  }
  function badge(text, tone = "") { return `<span class="status ${tone}">${esc(text)}</span>`; }
  function empty(text) { return `<div class="empty">${esc(text)}</div>`; }
  function gpOptions(selected = GPs[0]) { return GPs.map(gp => `<option ${gp === selected ? "selected" : ""}>${esc(gp)}</option>`).join(""); }
  function householdOptions(selected = "", list = activeHouseholds()) {
    return list.map(h => `<option value="${esc(h.id)}" ${h.id === selected ? "selected" : ""}>${esc(h.id)} · ${esc(h.name)}</option>`).join("");
  }
  function acceptedMaterialOptions() { return MATERIALS.map(m => `<option>${esc(m)}</option>`).join(""); }
  function activeHouseholds() { return state.households.filter(h => h.status === "Active" && /^HH-[SNEM]-\d{3,}$/.test(String(h.id || ""))); }
  function household(id) { return state.households.find(h => h.id === id); }
  function todayCluster() {
    const day = new Date().getDay();
    if (day === 0) return null;
    return [1, 3, 5].includes(day) ? "A" : "B";
  }
  function routeHouseholds() {
    const cluster = todayCluster();
    if (!cluster) return [];
    return activeHouseholds().filter(h => h.gp === GPs[0] && h.cluster === cluster);
  }
  function donationRemaining(item) {
    const distributed = state.donationDistributions.filter(record => record.inventoryId === item.id).reduce((sum, record) => sum + Number(record.quantity || 0), 0);
    return Math.max(0, Number(item.quantity || 0) - distributed);
  }
  function transactionSettled(id) {
    return state.settlements.flatMap(settlement => settlement.allocations || []).filter(allocation => allocation.transactionId === id).reduce((sum, allocation) => sum + Number(allocation.amount), 0);
  }
  function transactionOutstanding(tx) { return Math.max(0, Number(tx.total) - transactionSettled(tx.id)); }
  function transactionSettledThrough(id, throughMonth) {
    return state.settlements.filter(settlement => settlement.month <= throughMonth).flatMap(settlement => settlement.allocations || []).filter(allocation => allocation.transactionId === id).reduce((sum, allocation) => sum + Number(allocation.amount), 0);
  }
  function transactionOutstandingThrough(tx, throughMonth) { return Math.max(0, Number(tx.total) - transactionSettledThrough(tx.id, throughMonth)); }
  function verifiedOutstandingFor(id) {
    return roundMoney(state.buybacks.filter(tx => tx.householdId === id && tx.verified).reduce((sum, tx) => sum + transactionOutstanding(tx), 0));
  }
  function verifiedOutstandingThrough(id, throughMonth) {
    return roundMoney(state.buybacks.filter(tx => tx.householdId === id && tx.verified && tx.month <= throughMonth).reduce((sum, tx) => sum + transactionOutstandingThrough(tx, throughMonth), 0));
  }
  function settleableFor(id, period) {
    return roundMoney(state.buybacks.filter(tx => tx.householdId === id && tx.verified && tx.month <= period).reduce((sum, tx) => sum + transactionOutstanding(tx), 0));
  }
  function latestSettlementMonth(id) {
    return state.settlements.filter(settlement => settlement.householdId === id && validMonthKey(settlement.month)).reduce((max, settlement) => !max || settlement.month > max ? settlement.month : max, "");
  }
  function isPeriodClosed(id, period) {
    const latest = latestSettlementMonth(id);
    return Boolean(latest && latest > period);
  }
  function unverifiedFor(id, period = "") {
    return state.buybacks.filter(tx => tx.householdId === id && !tx.verified && (!period || tx.month === period)).reduce((sum, tx) => sum + Number(tx.total), 0);
  }
  function accruedFor(id) { return state.buybacks.filter(t => t.householdId === id).reduce((sum, t) => sum + Number(t.total), 0); }
  function settledFor(id) { return state.settlements.filter(t => t.householdId === id).flatMap(t => t.allocations || []).reduce((sum, allocation) => sum + Number(allocation.amount), 0); }
  function balanceFor(id) { return verifiedOutstandingFor(id); }
  function accountFor(id, period) {
    const transactions = state.buybacks.filter(tx => tx.householdId === id && tx.month === period);
    const monthlyAccrued = transactions.reduce((sum, tx) => sum + Number(tx.total), 0);
    const verifiedAccrued = transactions.filter(tx => tx.verified).reduce((sum, tx) => sum + Number(tx.total), 0);
    const openingBalance = verifiedOutstandingThrough(id, previousMonth(period));
    const periodSettlements = state.settlements.filter(s => s.householdId === id && s.month === period).reduce((sum, s) => sum + Number(s.amount), 0);
    const closingBalance = verifiedOutstandingThrough(id, period);
    const qty = {}, values = {}, rates = {};
    for (const tx of transactions) for (const item of tx.items) {
      qty[item.material] = (qty[item.material] || 0) + Number(item.weight);
      values[item.material] = (values[item.material] || 0) + Number(item.value);
      rates[item.material] ||= new Set();
      rates[item.material].add(Number(item.rate));
    }
    return { transactions, monthlyAccrued, verifiedAccrued, unverifiedAccrued: monthlyAccrued - verifiedAccrued, openingBalance, periodSettlements, closingBalance, qty, values, rates, period };
  }
  function previousMonth(period) {
    const [year, month] = period.split("-").map(Number);
    const previous = new Date(year, month - 2, 1);
    return `${previous.getFullYear()}-${String(previous.getMonth() + 1).padStart(2, "0")}`;
  }
  function periodOptions() {
    const periods = new Set([monthKey(nowISO()), ...state.buybacks.map(tx => tx.month), ...state.settlements.map(tx => tx.month)]);
    return [...periods].filter(validMonthKey).sort().reverse();
  }
  function remainingSold(dispatchId) { return state.sales.filter(sale => sale.dispatchId === dispatchId && Number.isFinite(Number(sale.quantity)) && Number(sale.quantity) > 0).reduce((sum, sale) => sum + Number(sale.quantity), 0); }
  function amountReceived(saleId) { return state.receipts.filter(receipt => receipt.saleId === saleId && Number.isFinite(Number(receipt.amount)) && Number(receipt.amount) > 0).reduce((sum, receipt) => sum + Number(receipt.amount), 0); }
  function remainingToSell(dispatch) { return Math.max(0, Number(dispatch.weight) - remainingSold(dispatch.id)); }
  function remainingReceivable(sale) { return Math.max(0, Number(sale.amount) - amountReceived(sale.id)); }
  function referenceExists(reference) {
    const key = String(reference || "").trim().toLowerCase();
    if (!key) return true;
    return [...state.dispatches.map(record => record.reference), ...state.sales.map(record => record.reference), ...state.receipts.map(record => record.reference)].some(existing => String(existing || "").trim().toLowerCase() === key);
  }
  function validReference(reference) { return /^[A-Za-z0-9][A-Za-z0-9._/-]{2,63}$/.test(String(reference || "").trim()); }
  function gpCode(gp) { return ({ "Siwalibari South": "S", "Siwalibari North": "N", "Siwalibari East": "E", "Siwalibari Middle": "M" })[gp] || ""; }
  function nextHouseholdId(gp) {
    const code = gpCode(gp);
    const prefix = `HH-${code}-`;
    const number = state.households.reduce((max, h) => {
      const match = String(h.id || "").match(new RegExp(`^${prefix}(\\d{3,})$`));
      return match ? Math.max(max, Number(match[1])) : max;
    }, 0) + 1;
    return `${prefix}${String(number).padStart(3, "0")}`;
  }
  function duplicateRegistration(name, gp, area, exceptRegistrationId = "") {
    const normalize = value => String(value || "").trim().toLocaleLowerCase();
    return state.households.some(h => h.status === "Active" && normalize(h.name) === normalize(name) && h.gp === gp && normalize(h.area) === normalize(area)) ||
      state.registrations.some(r => r.id !== exceptRegistrationId && r.status !== "Rejected" && normalize(r.name) === normalize(name) && r.gp === gp && normalize(r.area) === normalize(area));
  }
  function allocateSettlement(householdId, period, amount) {
    let remaining = amount;
    const allocations = [];
    const eligible = state.buybacks.filter(tx => tx.householdId === householdId && tx.verified && tx.month <= period).sort((a,b)=>a.month.localeCompare(b.month)||String(a.timestamp).localeCompare(String(b.timestamp)));
    for (const tx of eligible) {
      if (remaining <= 0.000001) break;
      const available = transactionOutstanding(tx);
      const applied = Math.min(remaining, available);
      if (applied > 0) {
        allocations.push({ transactionId: tx.id, amount: applied });
        remaining -= applied;
      }
    }
    return { allocations, unallocated: Math.max(0, remaining) };
  }
  function thisMonthAccount(id) {
    const key = monthKey(nowISO());
    const transactions = state.buybacks.filter(t => t.householdId === id && t.month === key);
    const amount = transactions.reduce((sum, t) => sum + Number(t.total), 0);
    const qty = {}, values = {}, rates = {};
    for (const tx of transactions) for (const item of tx.items) {
      qty[item.material] = (qty[item.material] || 0) + Number(item.weight);
      values[item.material] = (values[item.material] || 0) + Number(item.value);
      rates[item.material] ||= new Set();
      rates[item.material].add(Number(item.rate));
    }
    return { transactions, amount, qty, values, rates, key };
  }
  function visitKey(id) { return `${id}|${localDateISO()}`; }
  function todaySchedule() {
    const day = new Date().getDay();
    return ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][day];
  }
  function nextOrdinary(cluster) {
    const today = new Date().getDay();
    const collectionDays = cluster === "B" ? [2, 4, 6] : [1, 3, 5];
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const upcoming = collectionDays.find(day => day >= today);
    const targetDay = upcoming === undefined ? collectionDays[0] : upcoming;
    const dayName = dayNames[targetDay];
    return { details: [`Cluster ${cluster}`, targetDay === today ? `Today · ${dayName}` : dayName] };
  }
  function allIssueStatuses() { return ["Reported", "Verified", "Assigned", "In Progress", "Resolved", "Rejected"]; }
  function toneForStatus(value) {
    if (/approved|accepted|resolved|verified|dispatched|received/i.test(value)) return "green";
    if (/pending|hold|reported|progress|review|assigned/i.test(value)) return "amber";
    if (/rejected|missed|unavailable/i.test(value)) return "red";
    return "blue";
  }
  function statusBadge(value) { return badge(value, toneForStatus(value)); }
  function pageContent() {
    const pages = {
      citizen: { home: citizenHome, schedule: citizenSchedule, earnings: citizenEarnings, sell: citizenSell, community: communityPage, profile: citizenProfile },
      collector: { overview: collectorHome, households: collectorHouseholds, buyback: collectorBuyback, donations: collectorDonations, register: collectorRegister },
      rrc: { dashboard: rrcHome, donations: rrcDonations, inventory: rrcInventory, dispatch: rrcDispatch },
      coordinator: { dashboard: coordinatorHome, approvals: coordinatorApprovals, settlements: coordinatorSettlements, donations: coordinatorDonations, routes: coordinatorRoutes, issues: coordinatorIssues, finance: coordinatorFinance }
    };
    const render = pages[role] && pages[role][page];
    return render ? render() : pages[role][NAV[role][0][0]]();
  }

  function citizenEmptyState(title, description) {
    return `${heading(title, "The demonstration household dataset is empty or could not be read.")}<div class="notice warn">${esc(description)}</div><div class="card"><p class="subtle">Restore the fictional demo data to continue. No real household record is represented.</p><button class="btn primary" type="button" data-reset-demo>Restore demo data</button></div>`;
  }
  function citizenHome() {
    const h = household("HH-S-002") || activeHouseholds()[0];
    if (!h) return citizenEmptyState("Citizen workspace", "No active household records are available, so the household dashboard cannot be shown.");
    const next = nextOrdinary(h.cluster);
    const account = thisMonthAccount(h.id);
    const pending = state.issues.filter(i => i.reporterHouseholdId === h.id && i.status !== "Resolved" && i.status !== "Rejected").length;
    return `${heading("Good morning, Ravi", "Your household services, monthly buy-back account and community updates in one place.")}<div class="notice warn">This is a fictional prototype. Household profiles and activity shown here are sample records only; no service has been delivered.</div>
      <div class="card-grid grid-4" style="margin-top:15px">${metric("Household ID", esc(h.id), `${esc(h.gp)} · Cluster ${esc(h.cluster)}`, "⌂")}${metric("Next ordinary collection", esc(next.details[1]), `${esc(next.details[0])} · free service`, "▦")}${metric("This month's buy-back value", money(account.amount), "Accrued account · not paid at collection", "₹")}${metric("Community reports to follow", pending, "Private household details are not public", "◎")}</div>
      <div class="section-title"><h2>Quick actions</h2></div><div class="quick-actions">
        <button class="card quick-action" data-nav="schedule"><b>View collection schedule</b><span>Check your cluster days and Sunday guidance.</span></button>
        <button class="card quick-action" data-nav="sell"><b>Sell or donate</b><span>Optionally let the team know what is ready.</span></button>
        <button class="card quick-action" data-nav="community"><b>Report a community issue</b><span>Share a location and track status.</span></button></div>
      <div class="split">${card("Community cleanliness updates", `<div class="timeline">${state.issues.slice(0, 2).map(i => `<div class="timeline-item"><span class="timeline-dot"></span><div><strong>${esc(i.category)} · ${esc(i.area)}</strong><small>${esc(i.status)} · ${dateLabel(i.submittedAt)} · fictional report</small></div></div>`).join("")}</div><button class="btn soft" data-nav="community">Open community feed</button>`)}
      ${card("Your next collection", `<div class="schedule-day"><strong>${esc(next.details[1])}</strong><span>${esc(next.details[0])}</span>${badge("Ordinary collection · free", "green")}</div><p class="subtle">Households segregate wet, dry, sanitary and special-care waste. Wet waste is intended for direct delivery to a confirmed processing destination, not RRC storage. Destinations are not configured in this demo.</p>`)}</div>`;
  }
  function citizenSchedule() {
    const days = [
      ["Monday", "Cluster A", "Ordinary household waste · free"],
      ["Tuesday", "Cluster B", "Ordinary household waste · free"],
      ["Wednesday", "Cluster A", "Ordinary household waste · free"],
      ["Thursday", "Cluster B", "Ordinary household waste · free"],
      ["Friday", "Cluster A", "Ordinary household waste · free"],
      ["Saturday", "Cluster B", "Ordinary household waste · free"],
      ["Sunday", "No routine ordinary collection", "Separate buy-back / donation route only"]
    ];
    return `${heading("Collection schedule", "Ordinary household collection is free and follows the alternate-day cluster schedule.")}${card("Siwalibari South · illustrative schedule", `<div class="schedule-list">${days.map(([day, cluster, note]) => `<div class="schedule-day"><strong>${day}</strong><span>${cluster}<br><small>${note}</small></span>${day === "Sunday" ? badge("No routine collection", "amber") : badge("Free service", "green")}</div>`).join("")}</div><p class="subtle">Cluster boundaries and household allocations are demonstration data and must be confirmed. Buy-back is a separate transaction on Thursday and Sunday. QR scanning is not required.</p>`)}`;
  }
  function citizenEarnings() {
    const h = household("HH-S-002") || activeHouseholds()[0];
    if (!h) return citizenEmptyState("My earnings", "No active household account is available.");
    const acc = accountFor(h.id, monthKey(nowISO()));
    const materials = MATERIALS.map(m => {
      const savedRates = [...(acc.rates[m] || [])].map(rate => `${money(rate)}/kg`).join(", ");
      return `<tr><td>${esc(m)}</td><td>${weight(acc.qty[m] || 0)}</td><td>${savedRates || "—"} <span class="subtle">${savedRates ? "saved transaction rate(s)" : ""}</span></td><td>${money(acc.values[m] || 0)}</td></tr>`;
    }).join("");
    const txs = state.buybacks.filter(t => t.householdId === h.id).slice().reverse();
    const settlements = state.settlements.filter(t => t.householdId === h.id).slice().reverse();
    return `${heading("My earnings", "Buy-back value is credited to a monthly household account. Collection staff do not make immediate payments.")}<div class="notice info">Rates are illustrative, not officially adopted. At month-end, the coordinator reviews and verifies weights and values before arranging any settlement. An unpaid balance carries forward.</div>
      <div class="card-grid grid-4" style="margin-top:14px">${metric("Lifetime accrued", money(accruedFor(h.id)), "All recorded transactions", "₹")}${metric("Verified outstanding", money(balanceFor(h.id)), "Eligible for settlement", "◷")}${metric("Unverified amount", money(state.buybacks.filter(t => t.householdId === h.id && !t.verified).reduce((s,t)=>s+t.total,0)), "Not eligible for settlement", "✓")}${metric("Recorded settlements", money(settledFor(h.id)), "Recorded, allocated payments", "↔")}</div>
      <div class="split">${card(`${esc(monthLabel(acc.period))} · material summary`, `<div class="table-wrap"><table><thead><tr><th>Material</th><th>Quantity</th><th>Saved transaction rate(s)</th><th>Accrued value</th></tr></thead><tbody>${materials}</tbody></table></div><div class="section-title"><h2>Monthly account</h2></div><div class="timeline"><div class="timeline-item"><span class="timeline-dot"></span><div><strong>Opening verified balance · ${money(acc.openingBalance)}</strong><small>Verified unpaid amount carried from earlier months.</small></div></div><div class="timeline-item"><span class="timeline-dot"></span><div><strong>New verified accrual · ${money(acc.verifiedAccrued)}</strong><small>Unverified this-month value: ${money(acc.unverifiedAccrued)}.</small></div></div><div class="timeline-item"><span class="timeline-dot"></span><div><strong>Settlements recorded this month · ${money(acc.periodSettlements)}</strong><small>Does not rewrite earlier month transaction totals.</small></div></div><div class="timeline-item"><span class="timeline-dot"></span><div><strong>Closing verified balance · ${money(acc.closingBalance)}</strong><small>Unpaid verified amounts carry forward.</small></div></div></div>`)}
      ${card("Settlement history", settlements.length ? `<div class="timeline">${settlements.map(s => `<div class="timeline-item"><span class="timeline-dot"></span><div><strong>${money(s.amount)} recorded · ${esc(monthLabel(s.month))}</strong><small>${dateLabel(s.recordedAt)} · ${esc(s.note || "Settlement record")} · demo data</small></div></div>`).join("")}</div>` : empty("No settlement has been recorded."))}</div>
      <div class="section-title"><h2>Lifetime transaction ledger</h2></div>${card("Recorded buy-back transactions", txs.length ? `<div class="table-wrap"><table><thead><tr><th>Month</th><th>Date</th><th>Material-wise quantity</th><th>Rates saved</th><th>Value</th><th>Verified</th><th>Unsettled</th></tr></thead><tbody>${txs.map(t => `<tr><td>${esc(monthLabel(t.month))}</td><td>${dateLabel(t.timestamp)}</td><td>${t.items.map(i=>`${esc(i.material)}: ${weight(i.weight)}`).join("<br>")}</td><td>${t.items.map(i=>`${money(i.rate)}/kg`).join("<br>")}</td><td>${money(t.total)}</td><td>${statusBadge(t.verified ? "Verified" : "Unverified")}</td><td>${money(t.verified ? transactionOutstanding(t) : 0)}</td></tr>`).join("")}</tbody></table></div>` : empty("No transactions yet."))}`;
  }
  function citizenSell() {
    const h = household("HH-S-002") || activeHouseholds()[0];
    if (!h) return citizenEmptyState("Sell or donate", "No active household account is available.");
    const requests = state.requests.filter(r => r.householdId === h.id);
    return `${heading("Sell or donate", "Let the team know if you have accepted buy-back materials or voluntary donation items. Advance notice is optional.")}<div class="notice">You can also tell the collector during a regular visit. Donations are voluntary, are not purchased and do not earn money. Items are inspected at the RRC; no donation partner is confirmed.</div>
      <div class="card-grid grid-2" style="margin-top:15px">${card("Optional advance notice", `<form id="requestForm" class="form-grid"><div class="field"><label>Household</label><input value="${esc(h.id)} · ${esc(h.name)}" disabled></div><div class="field"><label>Notice type</label><select name="kind"><option>Sell accepted materials</option><option>Offer a donation</option><option>Both</option></select></div><div class="field full"><label>Optional note</label><textarea name="note" placeholder="What should the team know?"></textarea></div><div class="form-actions"><button class="btn primary">Save optional notice</button></div></form>`)}
      ${card("Your notices", requests.length ? `<div class="timeline">${requests.map(r=>`<div class="timeline-item"><span class="timeline-dot"></span><div><strong>${esc(r.kind)}</strong><small>${dateTimeLabel(r.createdAt)} · ${esc(r.note || "No note")}</small></div></div>`).join("")}</div>` : empty("No advance notices. You may still speak to a collector during a regular visit."))}</div>`;
  }
  function publicIssues() {
    if (!state.issues.length) return empty("No community reports yet.");
    return state.issues.slice().reverse().map(i => `<article class="issue-card"><div class="issue-head"><div><strong>${esc(i.category)} · ${esc(i.area)}</strong><div class="issue-meta">${esc(i.gp)} · ${dateLabel(i.submittedAt)} · ${esc(i.id)}</div></div>${statusBadge(i.status)}</div><div>${esc(i.description)}</div><div class="subtle">Location: ${esc(i.location || "Area selected; no exact location shared")}</div>${i.resolutionNote && i.status === "Resolved" ? `<div class="notice">${esc(i.resolutionNote)}${i.afterEvidence ? ` · After evidence: ${esc(i.afterEvidence)}` : ""}</div>` : ""}</article>`).join("");
  }
  function communityPage() {
    const comparison = [
      ["Siwalibari South", 78, 4, "Illustrative sample"],
      ["Siwalibari North", 84, 2, "Illustrative sample"],
      ["Siwalibari East", 71, 6, "Illustrative sample"],
      ["Siwalibari Middle", 80, 3, "Illustrative sample"]
    ];
    return `${heading("Community", "Report and follow cleanliness issues, view illustrative performance indicators, and recognize participation.")}<div class="notice warn">All locations, issue records, performance figures and rankings are fictional demonstration data. No live map, GPS tracking or actual performance measurement is connected.</div>
      <div class="split">${card("Community location view", `<div class="map-placeholder" role="img" aria-label="Illustrative map placeholder; no GPS data"><span class="map-label">Manual area selection · GPS optional</span><span class="map-pin" style="left:36%;top:48%"><i>•</i></span><span class="map-pin" style="left:62%;top:31%"><i>•</i></span><span class="map-pin" style="left:72%;top:66%"><i>•</i></span></div><p class="subtle">Map placeholder only. Pick a Gram Panchayat and area manually when submitting a report.</p>`)}
      ${card("Community performance · illustrative", `<div class="table-wrap"><table><thead><tr><th>Gram Panchayat</th><th>Verified resolution rate</th><th>Pending reports</th><th>Data status</th></tr></thead><tbody>${comparison.map(r=>`<tr><td>${esc(r[0])}</td><td>${r[1]}%</td><td>${r[2]}</td><td>${badge(r[3],"blue")}</td></tr>`).join("")}</tbody></table></div><p class="subtle">These demonstration indicators avoid report-count-only rankings. Recognition should consider verified resolution, resolution time, sustained cleanliness and participation once real data exists.</p>`)}</div>
      <div class="section-title"><h2>Community recognition · illustrative only</h2></div><div class="card-grid grid-3">
        ${card("Resolution follow-through", `${badge("Demo recognition","blue")}<p class="subtle">Siwalibari North · sample indicator: verified issue-resolution follow-through.</p>`)}
        ${card("Community participation", `${badge("Demo recognition","blue")}<p class="subtle">Siwalibari South · sample indicator: household participation and volunteer engagement.</p>`)}
        ${card("Sustained cleanliness", `${badge("Demo recognition","blue")}<p class="subtle">Siwalibari East · sample indicator: repeated cleanliness observations over time.</p>`)}
      </div><p class="subtle">No actual award, ranking, observation or community result is represented. Future recognition should use verified, transparent data rather than raw report counts.</p>
      <div class="split">${card("Report a community issue", `<form id="issueForm" class="form-grid"><div class="field"><label>Issue category</label><select name="category" required><option>Litter / dumping</option><option>Overflowing bin</option><option>Missed collection</option><option>Drain / water concern</option><option>Other cleanliness issue</option></select></div><div class="field"><label>Gram Panchayat</label><select name="gp">${gpOptions()}</select></div><div class="field"><label>Area / lane</label><input name="area" required placeholder="Select or name an area"></div><div class="field"><label>Location description</label><input name="location" placeholder="Landmark or manual description"></div><div class="field full"><label>Describe the issue</label><textarea name="description" required maxlength="500" placeholder="Share a concise description"></textarea></div><div class="field full"><label>Demonstration image (optional)</label><input name="image" type="file" accept="image/*"><small>Prototype stores only the file name; image upload/storage is not implemented.</small></div><div class="form-actions"><button class="btn primary">Submit report</button><span class="subtle">Reporter identity stays private in public feeds.</span></div></form>`)}
      ${card("Public issue feed", `<div>${publicIssues()}</div>`)}</div>`;
  }
  function citizenProfile() {
    const h = household("HH-S-002") || activeHouseholds()[0];
    if (!h) return citizenEmptyState("Profile", "No active household profile is available.");
    return `${heading("Profile", "Basic household profile information for this demonstration account.")}${card("Household details", `<div class="table-wrap"><table><tbody><tr><th>Household ID</th><td>${esc(h.id)}</td></tr><tr><th>Household name</th><td>${esc(h.name)}</td></tr><tr><th>Gram Panchayat</th><td>${esc(h.gp)}</td></tr><tr><th>Area</th><td>${esc(h.area)}</td></tr><tr><th>Collection cluster</th><td>Cluster ${esc(h.cluster)}</td></tr><tr><th>QR identifier</th><td>${esc(h.qr)} <span class="subtle">(demonstration identifier only)</span></td></tr></tbody></table></div><p class="subtle">Private details are not displayed in public community pages. No real contact information is stored in this prototype.</p>`)}`;
  }

  function collectorHome() {
    const route = routeHouseholds();
    const done = route.filter(h => state.visits[visitKey(h.id)]).length;
    const pendingRequests = state.requests.filter(r => r.kind.toLowerCase().includes("sell") || r.kind.toLowerCase().includes("both")).length;
    const today = todaySchedule();
    const cluster = todayCluster();
    const routeLabel = cluster ? `Cluster ${cluster}` : "Separate buy-back / donation route";
    return `${heading("Collector dashboard", "Route-day workflow for ordinary household visits, separate buy-back records and voluntary donation offers.")}<div class="notice warn">Demonstration route only. Ordinary collection is free; do not weigh household ordinary waste or record payments. Sunday is not a routine ordinary collection day. Households outside today's cluster require a labelled follow-up with a reason.</div>
      <div class="card-grid grid-4" style="margin-top:15px">${metric("Assigned Gram Panchayat", "Siwalibari South", "Pilot planning area · illustrative", "⌖")}${metric("Today's route", esc(routeLabel), `${esc(today)} · ${cluster ? `Cluster ${esc(cluster)} assigned households` : "buy-back / donation only"}`, "▦")}${metric("Assigned households", route.length, cluster ? `Today's Cluster ${esc(cluster)} route` : "No routine ordinary route today", "⌂")}${metric("Visits recorded today", `${done} / ${route.length}`, "Route progress saved locally", "✓")}</div>
      <div class="split">${card("Visit progress", `<div class="metric-value">${done} of ${route.length}</div><div class="progress-track"><div class="progress-fill" style="width:${route.length ? Math.round(done/route.length*100) : 0}%"></div></div><p class="subtle">${cluster ? `${Math.max(0, route.length-done)} household visit(s) remaining on today's Cluster ${esc(cluster)} route.` : "No routine ordinary collection today. Use the separate buy-back or donation workflow."}</p><button class="btn primary" data-nav="households">Open today's route</button>`)}
      ${card("Separate buy-back and donation", `<p class="subtle">Buy-back is recorded separately from free ordinary collection. Household value accumulates in a monthly account; no immediate payment option is available to collectors.</p><div class="button-row"><button class="btn soft" data-nav="buyback">Record buy-back</button><button class="btn" data-nav="donations">Record donation offer</button></div><p class="subtle" style="margin-top:14px">${pendingRequests} advance notice(s) in demo data.</p>`)}</div>`;
  }
  function collectorHouseholds() {
    const cluster = todayCluster();
    const route = routeHouseholds();
    const allInGp = activeHouseholds().filter(h => h.gp === GPs[0]);
    const followUpCandidates = allInGp.filter(h => !route.some(r => r.id === h.id));
    const areas = [...new Set(route.map(h => h.area))];
    const todayKeySuffix = `|${localDateISO()}`;
    const followUps = Object.entries(state.visits).filter(([key, visit]) => key.endsWith(todayKeySuffix) && visit.followUp);
    const routeSection = cluster ? `<div class="notice info">Today is ${esc(todaySchedule())}; the ordinary route is Cluster ${esc(cluster)}. Only those ${route.length} household(s) appear in the ordinary visit form.</div>
      <div class="card" style="margin-top:14px"><div class="inline-form"><div class="field"><label>Search today's route</label><input id="householdSearch" placeholder="ID or name"></div><div class="field"><label>Visit status</label><select id="visitFilter"><option value="all">All route households</option><option value="pending">Pending</option><option value="completed">Completed</option></select></div><button class="btn" id="clearHouseholdFilters" type="button">Clear filters</button></div></div>
      <div id="householdAreas" style="margin-top:12px">${areas.map(area => `<section class="area-block" data-area="${esc(area)}"><button class="area-toggle" type="button" data-toggle-area="${esc(area)}"><span>${esc(area)} <small class="subtle">· ${route.filter(h=>h.area===area).length} route household(s)</small></span><span>⌄</span></button><div class="area-content">${route.filter(h=>h.area===area).map(h=>householdRouteRow(h)).join("")}</div></section>`).join("")}</div>
      <div class="section-title"><h2>Record a household visit · today's ordinary route</h2></div>${route.length ? visitForm() : card("Visit record", empty("No households are assigned to today's ordinary route."))}
      <div class="section-title"><h2>Follow-up visit · outside today's route</h2></div>${followUpForm(followUpCandidates)}`
      : `<div class="notice warn">Sunday has no routine ordinary collection. The collector may still use the separate buy-back or donation workflow.</div>${card("Ordinary visit", empty("No ordinary collection route is scheduled today."))}${card("Follow-up visit", empty("Ordinary follow-up collection is also blocked on Sunday. Use buy-back or donation instead."))}`;
    const followUpHistory = followUps.length ? card("Follow-up visits recorded today", `<div class="table-wrap"><table><thead><tr><th>Household</th><th>Outcome</th><th>Reason</th><th>Note</th></tr></thead><tbody>${followUps.map(([, v]) => `<tr><td>${esc(v.householdId)}</td><td>${statusBadge(v.status)}</td><td>${esc(v.followUpReason || "—")}</td><td>${esc(v.note || "—")}</td></tr>`).join("")}</tbody></table></div>`) : "";
    return `${heading("Household route list", "Today's assigned route, visit outcomes, and the separate labelled follow-up workflow for out-of-route households.")}<div class="notice info">Ordinary collection is free. No QR scan, household weighing or payment is required. Individual weights are recorded only for separately measured buy-back material.</div>${routeSection}${followUpHistory}`;
  }
  function householdRouteRow(h) {
    const v = state.visits[visitKey(h.id)];
    return `<div class="household-row" data-household-row data-id="${esc(h.id)}" data-name="${esc(h.name.toLowerCase())}" data-status="${v ? "completed" : "pending"}"><div><strong>${esc(h.id)}</strong><div class="subtle">${esc(h.name)} · Cluster ${esc(h.cluster)}</div></div><div>${v ? statusBadge(v.status) : badge("Pending", "amber")}</div><button class="btn small" type="button" data-prefill-visit="${esc(h.id)}">Record visit</button></div>`;
  }
  function visitForm() {
    return card("Visit record", `<form id="visitForm" class="form-grid"><div class="field"><label>Household · today's route only</label><select name="householdId" required>${householdOptions("", routeHouseholds())}</select></div><div class="field"><label>Visit outcome</label><select name="status" id="visitStatus" required><option>Collected</option><option>No waste available</option><option>Household unavailable</option><option>Collection missed</option></select></div><div class="field" id="missedReasonField" hidden><label>Reason for missed collection</label><select name="reason"><option>Access problem</option><option>Vehicle/equipment problem</option><option>Safety issue</option><option>Other</option></select></div><div class="field"><label>Optional note</label><input name="note" maxlength="160" placeholder="Optional route note"></div><div class="notice info full">The visit automatically records household ID, collector, timestamp and area. No waste-weight fields or payment fields are used for ordinary collection.</div><div class="form-actions"><button class="btn primary">Save visit</button></div></form>`);
  }
  function followUpForm(households) {
    if (!households.length) return card("Follow-up visit", empty("No out-of-route household is available for a follow-up today."));
    return card("Follow-up visit · outside today's route", `<form id="followUpForm" class="form-grid"><div class="field"><label>Household · out-of-route</label><select name="householdId" required>${householdOptions("", households)}</select></div><div class="field"><label>Visit outcome</label><select name="status" required><option>Collected</option><option>No waste available</option><option>Household unavailable</option><option>Collection missed</option></select></div><div class="field"><label>Follow-up reason</label><select name="followUpReason" required><option>Missed earlier collection</option><option>Household request</option><option>Safety follow-up</option><option>Other documented reason</option></select></div><div class="field"><label>Optional note</label><input name="note" maxlength="160" placeholder="Document the follow-up"></div><div class="notice warn full">A follow-up is labelled separately, requires a reason, and does not change today's ordinary route count. Ordinary collection is still free and unpaid.</div><div class="form-actions"><button class="btn primary">Save follow-up visit</button></div></form>`);
  }
  function collectorBuyback() {
    const id = activeHouseholds()[0]?.id || "";
    return `${heading("Record buy-back materials", "Enter actual measured weight for accepted materials. Value is credited to the household's monthly account; no payment is made here.")}<div class="notice warn">Rates below are illustrative and controlled by the coordinator. Do not enter unmeasured estimates. No UPI, cash or payment method is collected in this screen.</div>
      <div class="split">${card("New measured transaction", `<form id="buybackForm" class="form-grid"><div class="field"><label>Household</label><select name="householdId" required>${householdOptions(id)}</select></div><div class="field"><label>Collector</label><input value="Collector — demo" disabled></div><div class="field full"><label>Material entries</label><div id="materialRows"></div><button class="btn small" type="button" id="addMaterialRow">＋ Add another material</button></div><div class="notice full">Illustrative rates: ${MATERIALS.map(m=>`${esc(m)} ${money(state.rates[m])}/kg`).join(" · ")}. The rate used is saved with each transaction.</div><div class="form-actions"><button class="btn primary">Save to monthly account</button></div></form>`)}
      ${card("Recent buy-back entries", state.buybacks.length ? `<div class="table-wrap"><table><thead><tr><th>Date</th><th>Household</th><th>Material entries</th><th>Accrued value</th><th>Account</th></tr></thead><tbody>${state.buybacks.slice().reverse().slice(0,8).map(t=>`<tr><td>${dateLabel(t.timestamp)}</td><td>${esc(t.householdId)}</td><td>${t.items.map(i=>`${esc(i.material)} ${weight(i.weight)}`).join("<br>")}</td><td>${money(t.total)}</td><td>${badge("Monthly accrual","blue")}</td></tr>`).join("")}</tbody></table></div>` : empty("No transactions recorded yet."))}</div>`;
  }
  function donationForm() {
    return `<form id="donationForm" class="form-grid"><div class="field"><label>Household</label><select name="householdId" required>${householdOptions()}</select></div><div class="field"><label>Item category</label><select name="category">${DONATION_CATEGORIES.map(c=>`<option>${esc(c)}</option>`).join("")}</select></div><div class="field"><label>Quantity</label><input type="number" name="quantity" min="1" step="1" required></div><div class="field"><label>Reported condition</label><select name="condition">${DONATION_CONDITIONS.map(c=>`<option>${esc(c)}</option>`).join("")}</select></div><div class="field"><label>Offer source</label><select name="offeredVia">${DONATION_SOURCES.map(c=>`<option>${esc(c)}</option>`).join("")}</select></div><div class="field"><label>Description</label><input name="description" required maxlength="180"></div><div class="notice full">Donation is voluntary and unpaid. The RRC operator must inspect before anything enters the separate donation inventory.</div><div class="form-actions"><button class="btn primary">Record offer for inspection</button></div></form>`;
  }
  function collectorDonations() {
    return `${heading("Donation offers", "Record voluntary items offered by households. The RRC operator makes the later inspection decision.")}<div class="split">${card("Record a donation offer", donationForm())}${card("Recent offers", donationList(false))}</div>`;
  }
  function donationList(rrc = true) {
    const items = state.donations.slice().reverse();
    if (!items.length) return empty("No donation offers have been recorded.");
    return `<div class="timeline">${items.map(d => `<div class="timeline-item"><span class="timeline-dot"></span><div><strong>${esc(d.category)} · ${esc(d.quantity)} item(s)</strong><small>${esc(d.householdId)} · ${esc(d.description)}<br>${esc(d.condition)} · ${esc(d.offeredVia)} · ${dateLabel(d.offeredAt)}</small>${statusBadge(d.status)}${rrc && ["Pending inspection", "On hold"].includes(d.status) ? `<form class="inspection-form inline-form" data-donation="${esc(d.id)}" style="margin-top:9px"><div class="field"><label>${d.status === "On hold" ? "Re-inspection decision" : "Inspection decision"}</label><select name="decision"><option>Accepted</option><option>Rejected</option><option>On hold</option></select></div><div class="field"><label>Inspection note</label><input name="note" required placeholder="Reason / condition"></div><button class="btn small primary">Save inspection</button></form>` : d.inspectionNote ? `<div class="subtle">Inspection: ${esc(d.inspectionNote)}${d.inspectedAt ? ` · ${dateTimeLabel(d.inspectedAt)}` : ""}</div>` : ""}</div></div>`).join("")}</div>`;
  }
  function collectorRegister() {
    return `${heading("Submit household registration", "Field staff submit new records for coordinator review. The submitter cannot approve their own registration.")}<div class="notice info">After approval, the prototype assigns a unique household ID and a demonstration QR identifier. This QR value is not a live code or a required collection step.</div>
      <div class="split">${card("Registration form", `<form id="registrationForm" class="form-grid"><div class="field"><label>Household contact name</label><input name="name" required maxlength="80"></div><div class="field"><label>Gram Panchayat</label><select name="gp">${gpOptions()}</select></div><div class="field"><label>Area / lane</label><input name="area" required></div><div class="field"><label>Collection cluster</label><select name="cluster"><option>A</option><option>B</option></select></div><div class="field full"><label>Notes for coordinator</label><textarea name="notes"></textarea></div><div class="field"><label>Submitted by</label><input value="Field staff — demo" disabled></div><div class="field"><label>Review step</label><input value="Coordinator must approve, reject or return" disabled></div><div class="form-actions"><button class="btn primary">Submit for review</button></div></form>`)}
      ${card("Recent submissions", state.registrations.length ? `<div class="timeline">${state.registrations.slice().reverse().map(r=>`<div class="timeline-item"><span class="timeline-dot"></span><div><strong>${esc(r.name)} · ${esc(r.id)}</strong><small>${esc(r.gp)} · ${esc(r.area)} · submitted by ${esc(r.submittedBy)} · ${dateTimeLabel(r.submittedAt)}</small>${statusBadge(r.status)}${r.reviewNote?`<div class="subtle">${esc(r.reviewNote)}</div>`:""}</div></div>`).join("")}</div>` : empty("No registration submissions."))}</div>`;
  }

  function rrcHome() {
    const pending = state.donations.filter(d=>["Pending inspection","On hold"].includes(d.status)).length;
    const stock = stockByMaterial();
    const dispatch = state.dispatches.length;
    return `${heading("RRC operator dashboard", "Inspect voluntary donations, manage dry-waste stock and record dispatch separately from recycler verification.")}<div class="notice warn">The common RRC is proposed for Siwalibari North; site approval and permission are not confirmed. All RRC and inventory records are fictional. Wet waste is intended to bypass RRC storage for direct delivery to a confirmed processor; no destination is configured. Residual waste requires an authorised disposal destination; sanitary and special-care waste require appropriate confirmed handling channels. None are configured here.</div>
      <div class="card-grid grid-4" style="margin-top:15px">${metric("Pending donation inspections", pending, "Needs operator decision", "♧")}${metric("Dry-waste stock", weight(Object.values(stock).reduce((a,b)=>a+b,0)), "Synthetic demo stock", "▤")}${metric("Material categories in stock", Object.keys(stock).filter(m=>stock[m]>0).length, "Available after dispatches", "◫")}${metric("Dispatch records", dispatch, "Not equivalent to confirmed recycling", "↗")}</div>
      <div class="split">${card("Donation inspections", donationList(true), "")}${card("Current stock summary", stockTable(), "")}</div>`;
  }
  function donationInventoryTable() {
    if (!state.donationInventory.length) return empty("No accepted donations in the separate inventory.");
    return `<div class="table-wrap"><table><thead><tr><th>Category</th><th>Description</th><th>Received</th><th>Distributed</th><th>Remaining</th><th>Inspection</th><th>Partner</th></tr></thead><tbody>${state.donationInventory.map(d=>{ const distributed = Number(d.quantity || 0) - donationRemaining(d); return `<tr><td>${esc(d.category)}</td><td>${esc(d.description)}</td><td>${esc(d.quantity)}</td><td>${esc(distributed)}</td><td><strong>${esc(donationRemaining(d))}</strong></td><td>${dateLabel(d.inspectedAt)}</td><td>${badge("Not configured","amber")}</td></tr>`; }).join("")}</tbody></table></div>`;
  }
  function donationDistributionHistory() {
    if (!state.donationDistributions.length) return empty("No donation distributions recorded.");
    return `<div class="table-wrap"><table><thead><tr><th>Date</th><th>Category</th><th>Quantity</th><th>Illustrative recipient</th><th>Recorded by</th><th>Note</th></tr></thead><tbody>${state.donationDistributions.slice().reverse().map(d=>`<tr><td>${dateLabel(d.date)}</td><td>${esc(d.category)}</td><td>${esc(d.quantity)}</td><td>${esc(d.recipient)}</td><td>${esc(d.recordedBy)}</td><td>${esc(d.note || "—")}</td></tr>`).join("")}</tbody></table></div>`;
  }
  function donationDistributionMarkup() {
    const available = state.donationInventory.filter(item => donationRemaining(item) > 0);
    const options = available.map(item => `<option value="${esc(item.id)}">${esc(item.category)} · ${esc(item.description)} · ${donationRemaining(item)} remaining</option>`).join("");
    const form = available.length ? `<form id="donationDistributionForm" class="form-grid"><div class="field"><label>Accepted inventory item</label><select name="inventoryId" required>${options}</select></div><div class="field"><label>Quantity to distribute</label><input name="quantity" type="number" min="1" step="1" required></div><div class="field"><label>Demo recipient / partner</label><select name="recipient" required>${DEMO_RECIPIENTS.map(r=>`<option>${esc(r)}</option>`).join("")}</select></div><div class="field"><label>Distribution date</label><input name="date" type="date" value="${localDateISO()}" max="${localDateISO()}" required></div><div class="field full"><label>Optional note</label><input name="note" maxlength="160" placeholder="Optional distribution note"></div><div class="notice warn full">Recipients are fictional and illustrative. No NGO, school, SHG or distribution event is confirmed. Distribution does not create money or buy-back value.</div><div class="form-actions"><button class="btn primary">Record distribution</button></div></form>` : empty("No accepted donation inventory is available to distribute.");
    return `${form}<div class="section-title"><h2>Remaining donation inventory</h2></div>${donationInventoryTable()}<div class="section-title"><h2>Distribution history</h2></div>${donationDistributionHistory()}`;
  }
  function rrcDonations() {
    return `${heading("Donation inspections", "Inspect each voluntary offer and accept, reject or hold it with an operator note. Held items can be re-inspected later.")}<div class="notice info">Accepted items enter a separate donation inventory. No NGO, school, SHG or community partner is confirmed; any destination in sample records is illustrative only. Distribution is coordinator-controlled.</div>${card("Recorded offers", donationList(true))}${card("Accepted donation inventory", donationInventoryTable())}${card("Donation distribution history · illustrative", donationDistributionHistory())}`;
  }
  function coordinatorDonations() {
    return `${heading("Donation distribution", "Coordinator-controlled transfer records for accepted voluntary donations. All recipients and distributions remain illustrative.")}<div class="notice warn">No NGO, school, SHG or household recipient is confirmed. Recording a distribution in this prototype does not represent a real transfer or partnership.</div>${card("Distribution inventory & history", donationDistributionMarkup())}`;
  }
  function stockByMaterial() {
    const result = {};
    for (const r of state.dryReceipts) {
      const material = normalizeMaterialName(r.material) || "Unspecified dry material";
      result[material] = (result[material] || 0) + Number(r.weight);
    }
    for (const d of state.dispatches) {
      const material = normalizeMaterialName(d.material) || "Unspecified dry material";
      result[material] = (result[material] || 0) - Number(d.weight);
    }
    return result;
  }
  function stockTable() {
    const stock = stockByMaterial();
    const rows = Object.entries(stock).map(([m,n])=>`<tr><td>${esc(m)}</td><td>${weight(Math.max(0,n))}</td><td>${n<0?badge(`Ledger discrepancy · ${weight(Math.abs(n))} over-dispatched`,"red"):n>0?badge("Available","green"):badge("Zero stock")}</td></tr>`).join("");
    return rows ? `<div class="table-wrap"><table><thead><tr><th>Material</th><th>Available stock</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table></div>` : empty("No dry-waste stock recorded.");
  }
  function rrcInventory() {
    return `${heading("Dry-waste inventory", "Track actual received weights and dates; dispatched quantities reduce available stock. The demo figures are synthetic.")}
      <div class="notice">Dry waste is sorted and temporarily stored at the RRC before suitable dispatch. Residual waste must not accumulate indefinitely. Wet waste does not enter this inventory.</div>
      <div class="split">${card("Receive dry waste", `<form id="dryReceiptForm" class="form-grid">
        <div class="field"><label>Material category</label><input name="material" required placeholder="e.g. accepted plastics; known names are normalized"></div>
        <div class="field"><label>Actual received weight (kg)</label><input name="weight" type="number" min="0.01" step="0.01" required></div>
        <div class="field"><label>Date received</label><input name="date" type="date" value="${localDateISO()}" max="${localDateISO()}" required></div>
        <div class="field"><label>Source note</label><input name="note" placeholder="Demonstration receipt / batch"></div>
        <div class="form-actions"><button class="btn primary">Record receipt</button></div>
      </form>`)}
      ${card("Available stock", stockTable())}</div>
      <div class="section-title"><h2>Inventory movement ledger</h2></div>
      ${card("Received quantities", state.dryReceipts.length ? `<div class="table-wrap"><table><thead><tr><th>Material</th><th>Actual received</th><th>Date</th><th>Record</th><th>Note</th></tr></thead><tbody>${state.dryReceipts.slice().reverse().map(r=>`<tr><td>${esc(r.material)}</td><td>${weight(r.weight)}</td><td>${dateLabel(r.date)}</td><td>${esc(r.id)}</td><td>${esc(r.note)}</td></tr>`).join("")}</tbody></table></div>` : empty("No stock receipts yet."))}`;
  }
  function rrcDispatch() {
    const stock = stockByMaterial();
    const options = Object.keys(stock).filter(m=>stock[m]>0).map(m=>`<option value="${esc(m)}">${esc(m)} · ${weight(stock[m])} available</option>`).join("");
    return `${heading("Dispatch dry waste", "Record a dispatch and destination. A dispatch is not confirmation that the material was sold, received or recycled.")}<div class="notice warn">Do not dispatch more than available stock. Use Coordinator → Recycler verification to record sale quantity, revenue and actual money received as separate events.</div>
      <div class="split">${card("New dispatch", `<form id="dispatchForm" class="form-grid"><div class="field"><label>Material</label><select name="material" required>${options || "<option disabled selected>No stock available</option>"}</select></div><div class="field"><label>Actual dispatch weight (kg)</label><input name="weight" type="number" min="0.01" step="0.01" required></div><div class="field"><label>Dispatch date</label><input name="date" type="date" value="${localDateISO()}" max="${localDateISO()}" required></div><div class="field"><label>Buyer / destination</label><input name="destination" required placeholder="Name or not-yet-confirmed destination"></div><div class="field"><label>Reference number</label><input name="reference" required placeholder="Dispatch reference"></div><div class="form-actions"><button class="btn primary" ${options ? "" : "disabled"}>Record dispatch</button></div></form>`)}
      ${card("Dispatch history", state.dispatches.length ? `<div class="table-wrap"><table><thead><tr><th>Material</th><th>Weight</th><th>Date</th><th>Destination</th><th>Reference</th><th>Dispatch status</th></tr></thead><tbody>${state.dispatches.slice().reverse().map(d=>`<tr><td>${esc(d.material)}</td><td>${weight(d.weight)}</td><td>${dateLabel(d.date)}</td><td>${esc(d.destination)}</td><td>${esc(d.reference)}</td><td>${statusBadge(d.status)}</td></tr>`).join("")}</tbody></table></div>` : empty("No dispatches recorded."))}</div>`;
  }

  function coordinatorHome() {
    const accrued = state.buybacks.reduce((s,t)=>s+t.total,0);
    const balance = activeHouseholds().reduce((s,h)=>s+balanceFor(h.id),0);
    const allocated = state.settlements.flatMap(s => s.allocations || []).reduce((sum, allocation) => sum + Number(allocation.amount), 0);
    const unapplied = state.settlements.reduce((sum, settlement) => sum + Number(settlement.unallocatedAmount || 0), 0);
    const issues = state.issues.filter(i=>!["Resolved","Rejected"].includes(i.status)).length;
    const pendingReg = state.registrations.filter(r=>r.status==="Pending coordinator review"||r.status==="Returned for correction").length;
    const pendingDon = state.donations.filter(d=>["Pending inspection","On hold"].includes(d.status)).length;
    const pendingSettlements = activeHouseholds().filter(h=>balanceFor(h.id)>0).length;
    return `${heading("Coordinator dashboard", "Review registrations, oversee routes, verify monthly household accounts and manage public community reports.")}<div class="notice warn">All data and amounts are fictional. Buy-back accrual is a liability, not revenue. There are no confirmed grants, partners, buyers or disposal/processing destinations configured.</div>
      <div class="card-grid grid-4" style="margin-top:15px">${metric("Registered demo households", activeHouseholds().length, "Across pilot sample records", "⌂")}${metric("Pending approvals", pendingReg, "Maker-checker review required", "✓")}${metric("Accrued household liability", money(balance), `${pendingSettlements} household account(s) with unpaid balance`, "₹")}${metric("Open community reports", issues, `${pendingDon} donation inspection(s) pending`, "◎")}</div>
      <div class="split">${card("Coordinator actions", `<div class="button-row"><button class="btn soft" data-nav="approvals">Review registrations</button><button class="btn soft" data-nav="settlements">Monthly settlements</button><button class="btn" data-nav="issues">Manage community reports</button><button class="btn" data-nav="finance">Recycler verification</button></div><p class="subtle">Illustrative staffing: 3 collectors, 1 separate driver, 1 experienced RRC operator, 1 trainee and 1 coordinator. Area assignments are available under Routes.</p><p class="subtle">Total buy-back value ever recorded: ${money(accrued)}. Allocated settlements: ${money(allocated)}. Outstanding across demo accounts: ${money(balance)}.${unapplied > 0 ? ` Unapplied legacy amount: ${money(unapplied)}.` : ""}</p><p class="subtle">Donation offers awaiting inspection: ${pendingDon}; accepted donation inventory items: ${state.donationInventory.length}; recorded distributions: ${state.donationDistributions.length}. Recipients remain fictional and illustrative.</p>`)}
      ${card("Recent audit history", `<div class="audit-list">${state.audit.slice(0,6).map(a=>`<div class="audit-item"><strong>${esc(a.action)}</strong><small>${esc(a.actor)} · ${dateTimeLabel(a.at)}</small></div>`).join("")}</div>`)}</div>
      <div class="section-title"><h2>Donation inventory &amp; distribution</h2></div>
      ${card("Coordinator-controlled donation distribution (illustrative)", donationDistributionMarkup())}`;
  }
  function coordinatorApprovals() {
    const regs = state.registrations.slice().reverse();
    return `${heading("Household registration approvals", "Use maker-checker review: field staff submit; a coordinator reviews and approves, rejects or returns the record.")}<div class="notice info">The submitter and coordinator are separate demo roles. Approving generates a unique household ID and demo QR identifier. All decisions are added to audit history.</div>
      <div class="card-grid grid-2" style="margin-top:14px">${regs.map(r=>card(`${esc(r.name)} · ${esc(r.id)}`, `<p class="subtle">${esc(r.gp)} · ${esc(r.area)} · Cluster ${esc(r.cluster)}</p><p>${esc(r.notes || "No note provided.")}</p><p class="subtle">Submitted by ${esc(r.submittedBy)} · ${dateTimeLabel(r.submittedAt)}</p><p>${statusBadge(r.status)}</p>${["Pending coordinator review","Returned for correction"].includes(r.status) ? `<form class="registration-review form-grid" data-registration="${esc(r.id)}"><div class="field"><label>Decision</label><select name="decision"><option>Approve</option><option>Reject</option><option>Return for correction</option></select></div><div class="field"><label>Review note</label><input name="note" required></div><div class="form-actions"><button class="btn primary">Record decision</button></div></form>` : `<p class="subtle">${esc(r.reviewNote || "")}${r.generatedId?` · New ID: ${esc(r.generatedId)} · QR: ${esc(r.qr)}`:""}</p>`}`)).join("") || card("No registrations", empty("No pending household registrations."))}</div>`;
  }
  function coordinatorSettlements() {
    if (!periodOptions().includes(settlementPeriod)) settlementPeriod = periodOptions()[0];
    const accounts = activeHouseholds().map(h => ({ h, summary: accountFor(h.id, settlementPeriod) })).filter(({ h }) => state.buybacks.some(tx => tx.householdId === h.id) || state.settlements.some(s => s.householdId === h.id));
    const rows = accounts.map(({ h, summary }) => {
      const periodTx = summary.transactions;
      const unverified = periodTx.filter(tx => !tx.verified);
      const settleable = settleableFor(h.id, settlementPeriod);
      const closed = isPeriodClosed(h.id, settlementPeriod);
      const currentOutstanding = verifiedOutstandingFor(h.id);
      const verifiedMaterialSummary = MATERIALS.filter(m => summary.qty[m]).map(material => {
        const txItems = periodTx.flatMap(tx => tx.items.filter(item => item.material === material));
        const rates = [...new Set(txItems.map(item => Number(item.rate)))].map(rate => `${money(rate)}/kg`).join(", ");
        return `${esc(material)}: ${weight(summary.qty[material])} · ${rates} · ${money(summary.values[material])}`;
      }).join("<br>") || "No material transactions this month.";
      const selectedPeriodPayments = state.settlements.filter(s => s.householdId === h.id && s.month === settlementPeriod);
      const lifetimeLedger = state.buybacks.filter(tx => tx.householdId === h.id).sort((a,b)=>a.month.localeCompare(b.month)||String(a.timestamp).localeCompare(String(b.timestamp))).map(tx => {
        const allocated = transactionSettled(tx.id);
        const txState = tx.verified ? `Verified · unsettled ${money(transactionOutstanding(tx))}` : "Unverified · not eligible for settlement";
        const allocationHistory = state.settlements.flatMap(s=>(s.allocations||[]).filter(a=>a.transactionId===tx.id).map(a=>`${monthLabel(s.month)}: ${money(a.amount)}`)).join(", ");
        return `<tr><td>${esc(monthLabel(tx.month))}</td><td>${esc(tx.id)}</td><td>${tx.items.map(i=>`${esc(i.material)} ${weight(i.weight)} @ ${money(i.rate)}/kg`).join("<br>")}</td><td>${money(tx.total)}</td><td>${statusBadge(txState)}${tx.verified?`<br><small>${esc(tx.verifiedBy)} · ${dateTimeLabel(tx.verifiedAt)}</small>`:""}</td><td>${money(allocated)}${allocationHistory?`<br><small>${esc(allocationHistory)}</small>`:""}</td></tr>`;
      }).join("");
      const settlementHistory = state.settlements.filter(s=>s.householdId===h.id).sort((a,b)=>String(a.recordedAt).localeCompare(String(b.recordedAt))).map(s=>`<tr><td>${esc(monthLabel(s.month))}${s.correction?" · correction":""}</td><td>${dateLabel(s.recordedAt)}</td><td>${money(s.amount)}</td><td>${(s.allocations||[]).map(a=>`${esc(a.transactionId)} ${money(a.amount)}`).join("<br>") || "Unallocated legacy record"}${s.unallocatedAmount?`<br><small>Unapplied: ${money(s.unallocatedAmount)}</small>`:""}${s.correctionReason?`<br><small>Reason: ${esc(s.correctionReason)}</small>`:""}</td><td>${esc(s.recordedBy||"")}</td></tr>`).join("");
      return `<tr>
        <td><strong>${esc(h.id)}</strong><br>${esc(h.name)}<details class="ledger-details"><summary>Lifetime ledger (${state.buybacks.filter(tx=>tx.householdId===h.id).length} transactions)</summary><div class="table-wrap"><table><thead><tr><th>Accrual month</th><th>Transaction</th><th>Material · weight · saved rate</th><th>Accrued</th><th>Review status</th><th>Settled allocation</th></tr></thead><tbody>${lifetimeLedger}</tbody></table></div><h4>Settlement history</h4><div class="table-wrap"><table><thead><tr><th>Payment month</th><th>Recorded date</th><th>Paid</th><th>Allocation</th><th>Recorded by</th></tr></thead><tbody>${settlementHistory||"<tr><td colspan='5'>No settlements.</td></tr>"}</tbody></table></div></details></td>
        <td>${verifiedMaterialSummary}</td>
        <td>${money(summary.openingBalance)}</td>
        <td>${money(summary.verifiedAccrued)}<br><small class="subtle">Unverified: ${money(summary.unverifiedAccrued)}</small></td>
        <td>${money(summary.periodSettlements)}</td>
        <td><strong>${money(summary.closingBalance)}</strong><br><small class="subtle">month-end · current ${money(currentOutstanding)}</small></td>
        <td>${unverified.length ? `<button type="button" class="btn small soft" data-verify-household="${esc(h.id)}" data-verify-period="${esc(settlementPeriod)}">Verify ${unverified.length} · ${money(unverified.reduce((s,tx)=>s+tx.total,0))}</button>` : badge("No pending review","green")}</td>
        <td>${settleable > 0 ? (closed ? `<details class="ledger-details"><summary>Period closed · correction workflow</summary><div class="notice warn">A later-month settlement exists. Normal settlement is locked; an earlier-period correction needs an explicit reason and cannot exceed the current unsettled balance for this period.</div><form class="correction-form inline-form" data-household="${esc(h.id)}" data-period="${esc(settlementPeriod)}"><div class="field"><label>Correction amount (₹) · max ${money(settleable)}</label><input name="amount" type="number" min="0.01" max="${settleable}" step="0.01" required></div><div class="field"><label>Correction date · ${esc(settlementPeriod)}</label><input name="date" type="date" value="${settlementDateDefault(settlementPeriod)}" required></div><div class="field"><label>Correction reason (required)</label><input name="reason" required placeholder="Document the earlier-period correction"></div><div class="field"><label>Record note</label><input name="note" required placeholder="Confirm correction record"></div><button class="btn small primary">Record correction</button></form></details>` : `<form class="settlement-form inline-form" data-household="${esc(h.id)}" data-period="${esc(settlementPeriod)}"><div class="field"><label>Settlement actually made (₹) · max ${money(settleable)}</label><input name="amount" type="number" min="0.01" max="${settleable}" step="0.01" required></div><div class="field"><label>Settlement date · ${esc(settlementPeriod)}</label><input name="date" type="date" value="${settlementDateDefault(settlementPeriod)}" required></div><div class="field"><label>Record note</label><input name="note" required placeholder="Confirm settlement actually made"></div><button class="btn small primary">Record settlement</button></form>`) : (closed ? badge("Closed · no outstanding balance","green") : "—")}</td>
      </tr>`;
    }).join("");
    return `${heading("Monthly buy-back settlement", "Select an account period, verify that household's transactions for that period, then record actual settlements against the current verified unsettled value.")}<div class="notice warn">Review is not payment. Unverified transactions cannot be settled. Settlements apply oldest verified outstanding transactions first; unpaid verified amounts carry forward. A period is locked once a later-month settlement exists; an earlier-period correction needs an explicit audit reason and cannot exceed the current unsettled balance. This prototype does not transfer money.</div>
      <div class="card" style="margin-top:14px"><div class="inline-form"><div class="field"><label>Settlement account period</label><select id="settlementPeriod">${periodOptions().map(p=>`<option value="${esc(p)}" ${p===settlementPeriod?"selected":""}>${esc(monthLabel(p))}</option>`).join("")}</select></div><span class="subtle">Bulk review is per household for this selected accrual month only.</span></div></div>
      ${card(`Household accounts · ${esc(monthLabel(settlementPeriod))}`, rows ? `<div class="table-wrap"><table><thead><tr><th>Household & lifetime ledger</th><th>Selected month material summary · weights, saved rates, accrued</th><th>Opening verified balance</th><th>New verified accrual<br>unverified shown separately</th><th>Settlements paid this month</th><th>Closing verified balance<br>(month-end / current)</th><th>Review selected month</th><th>Record settlement or correction</th></tr></thead><tbody>${rows}</tbody></table></div>` : empty("No buy-back account balances."))}
      ${card("Settlement history · all households", state.settlements.length?`<div class="table-wrap"><table><thead><tr><th>Date</th><th>Household</th><th>Payment month</th><th>Amount</th><th>Applied to transaction(s)</th><th>Recorded by</th><th>Note</th></tr></thead><tbody>${state.settlements.slice().sort((a,b)=>String(b.recordedAt).localeCompare(String(a.recordedAt))).map(s=>`<tr><td>${dateLabel(s.recordedAt)}</td><td>${esc(s.householdId)}</td><td>${esc(monthLabel(s.month))}</td><td>${money(s.amount)}</td><td>${(s.allocations||[]).map(a=>`${esc(a.transactionId)}: ${money(a.amount)}`).join("<br>") || "Unallocated legacy record"}</td><td>${esc(s.recordedBy||"")}</td><td>${esc(s.note||"")}</td></tr>`).join("")}</tbody></table></div>`:empty("No settlement records."))}`;
  }
  function settlementDateDefault(period) {
    if (period === monthKey(nowISO())) return localDateISO();
    return `${period}-01`;
  }
  function coordinatorRoutes() {
    return `${heading("Routes, staff & illustrative rates", "Review area assignments and collection days. Rates are coordinator-controlled; changes affect new buy-back transactions only.")}<div class="notice info">Cluster A: Monday, Wednesday and Friday. Cluster B: Tuesday, Thursday and Saturday. Sunday: no routine ordinary collection; separate buy-back/donation route. Route boundaries and staff availability need local confirmation.</div>
      <div class="split">${card("Area assignments", `<div class="table-wrap"><table><thead><tr><th>Area / lane</th><th>Cluster</th><th>Assigned collector</th><th>Collection days</th></tr></thead><tbody>${Object.entries(state.routes).map(([area,route])=>`<tr><td>${esc(area)}</td><td>Cluster ${esc(route.cluster)}</td><td>${esc(route.collector)}</td><td>${route.cluster==="A"?"Mon · Wed · Fri":"Tue · Thu · Sat"}</td></tr>`).join("")}</tbody></table></div><form id="routeForm" class="form-grid" style="margin-top:15px"><div class="field"><label>Area</label><select name="area">${Object.keys(state.routes).map(a=>`<option>${esc(a)}</option>`).join("")}</select></div><div class="field"><label>Collector</label><select name="collector"><option>Collector A — demo</option><option>Collector B — demo</option><option>Collector C — demo</option></select></div><div class="field"><label>Cluster</label><select name="cluster"><option>A</option><option>B</option></select></div><div class="form-actions"><button class="btn primary">Save route assignment</button></div></form>`)}
      ${card("Buy-back rates", `<form id="ratesForm" class="form-grid">${MATERIALS.map(m=>`<div class="field"><label>${esc(m)} · ₹/kg</label><input type="number" min="0" step="0.01" name="${esc(m)}" value="${esc(state.rates[m])}" required></div>`).join("")}<div class="notice full">Current rates are illustrative and not officially adopted. The collector cannot change rates. Each saved transaction retains the rate used at acceptance.</div><div class="form-actions"><button class="btn primary">Save coordinator rates</button></div></form>`)}</div>`;
  }
  function coordinatorIssues() {
    const items = state.issues.slice().reverse();
    return `${heading("Community issue management", "Verify, assign and track reports through the stated status flow. Public views never expose reporter identity.")}<div class="notice">Allowed progression: Reported → Verified → Assigned → In Progress → Resolved. A report can be rejected with a reason. Resolution requires a resolution note; after-evidence reference is optional.</div>
      <div class="card-grid grid-2" style="margin-top:14px">${items.map(i=>card(`${esc(i.id)} · ${esc(i.category)}`, `<div class="issue-head"><div><strong>${esc(i.gp)} · ${esc(i.area)}</strong><div class="issue-meta">${dateTimeLabel(i.submittedAt)} · location: ${esc(i.location||"—")}</div></div>${statusBadge(i.status)}</div><p>${esc(i.description)}</p><p class="subtle">Reporter: private (internal household reference ${esc(i.reporterHouseholdId || "not provided")})</p>${i.resolutionNote?`<div class="notice">${esc(i.resolutionNote)} ${i.afterEvidence?`· Evidence reference: ${esc(i.afterEvidence)}`:""}</div>`:""}
        ${i.status!=="Resolved"&&i.status!=="Rejected"?`<form class="issue-action form-grid" data-issue="${esc(i.id)}"><div class="field"><label>Next status</label><select name="status">${nextIssueStatuses(i.status).map(s=>`<option>${esc(s)}</option>`).join("")}</select></div><div class="field"><label>Assign responsibility</label><input name="assignee" value="${esc(i.assignee||"")}" placeholder="Team / role"></div><div class="field full"><label>${i.status==="In Progress"?"Resolution note (required to resolve)":"Coordinator note"}</label><textarea name="note" ${nextIssueStatuses(i.status).includes("Resolved")?"":"required"}></textarea></div><div class="field full"><label>After-resolution evidence reference (optional)</label><input name="evidence"></div><div class="form-actions"><button class="btn primary">Update report</button></div></form>`:"<p class='subtle'>This report is closed.</p>"}`)).join("")||card("No reports",empty("No community reports have been submitted."))}</div>`;
  }
  function nextIssueStatuses(status) {
    const flow = { "Reported": ["Verified", "Rejected"], "Verified": ["Assigned", "Rejected"], "Assigned": ["In Progress", "Rejected"], "In Progress": ["Resolved", "Rejected"] };
    return flow[status] || [];
  }
  function coordinatorFinance() {
    const rows = state.dispatches.map(dispatch => {
      const sold = remainingSold(dispatch.id);
      const remaining = remainingToSell(dispatch);
      const saleForm = remaining > 0 ? `<form class="sale-form inline-form" data-dispatch="${esc(dispatch.id)}"><div class="field"><label>New verified sale quantity (kg) · max ${weight(remaining)}</label><input name="quantity" type="number" min="0.01" max="${remaining}" step="0.01" required></div><div class="field"><label>Sale revenue (₹)</label><input name="amount" type="number" min="0.01" step="0.01" required></div><div class="field"><label>Buyer / unique sale reference</label><input name="reference" required></div><button class="btn small primary">Record verified sale</button></form>` : badge("Dispatch fully sold","green");
      const dispatchRow = `<tr><td><strong>${esc(dispatch.id)}</strong><br>${esc(dispatch.reference)}</td><td>${esc(dispatch.material)}</td><td>${weight(dispatch.weight)}</td><td>${weight(sold)}</td><td><strong>${weight(remaining)}</strong></td><td>${esc(dispatch.destination)}</td><td colspan="3">${saleForm}</td></tr>`;
      const saleRows = state.sales.filter(sale => sale.dispatchId === dispatch.id).map(sale => {
        const received = amountReceived(sale.id);
        const receivable = remainingReceivable(sale);
        const receiptForm = receivable > 0 ? `<form class="receipt-form inline-form" data-sale="${esc(sale.id)}"><div class="field"><label>Actual receipt (₹) · max ${money(receivable)}</label><input name="amount" type="number" min="0.01" max="${receivable}" step="0.01" required></div><div class="field"><label>Unique receipt reference</label><input name="reference" required></div><button class="btn small primary">Record receipt</button></form>` : badge("Sale fully received","green");
        return `<tr class="sub-ledger-row"><td colspan="2"><strong>Sale ${esc(sale.id)}</strong><br>${esc(sale.reference)}</td><td>${weight(sale.quantity)}</td><td>${money(sale.amount)} sale revenue</td><td>—</td><td colspan="2">${money(received)} received<br><strong>${money(receivable)} outstanding</strong></td><td colspan="2">${receiptForm}</td></tr>`;
      }).join("");
      return dispatchRow + saleRows;
    }).join("");
    return `${heading("Recycler sale & receipt verification", "Keep dispatch, verified sale, revenue recognition and actual cash receipt as separate recorded events.")}<div class="notice warn">Dispatch is not a sale. A sale record is not proof of money received. No buyer or payment is assumed; record only verified evidence. The destination shown on dispatch may be illustrative or unconfirmed.</div>
      <div class="card-grid grid-3" style="margin:14px 0">${metric("Dispatch records", state.dispatches.length, "Weight leaves demo stock", "↗")}${metric("Sale-verified records", state.sales.length, "Quantity and revenue entered separately", "✓")}${metric("Actual receipt records", state.receipts.length, "Money received entered separately", "₹")}</div>
      ${card("Dispatch, sale quantity and buyer receipts", rows?`<div class="table-wrap"><table><thead><tr><th>Dispatch / reference</th><th>Material</th><th>Dispatched</th><th>Previously sold</th><th>Remaining unsold</th><th>Buyer / destination</th><th colspan="3">Record sale or receipt</th></tr></thead><tbody>${rows}</tbody></table></div>`:empty("No dispatch records yet."))}`;
  }

  function render() {
    navMarkup();
    $("#mainContent").innerHTML = pageContent();
    if (role === "collector" && page === "buyback") refreshMaterialRows();
    if (role === "collector" && page === "households") applyHouseholdFilters();
  }
  function switchPage(next) { page = next; render(); $("#mainContent").focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function switchRole(next) {
    role = next;
    page = NAV[next][0][0];
    render();
  }
  function refreshMaterialRows() {
    const holder = $("#materialRows");
    if (!holder) return;
    if (!holder.children.length) holder.innerHTML = materialRow(0);
    calculateBuybackTotal();
  }
  function materialRow(index) {
    return `<div class="material-row" data-material-row><div class="field"><label>Accepted material</label><select name="material">${acceptedMaterialOptions()}</select></div><div class="field"><label>Actual measured weight (kg)</label><input name="weight" type="number" min="0.01" step="0.01" required></div><div class="material-value" data-line-value>Value: ${money(0)}<br><small class="subtle">Rate saved at transaction</small></div><button type="button" class="btn small danger" data-remove-material aria-label="Remove material row">Remove</button></div>`;
  }
  function calculateBuybackTotal() {
    $$("#materialRows [data-material-row]").forEach(row => {
      const material = $("[name=material]", row)?.value;
      const weightValue = Number($("[name=weight]", row)?.value || 0);
      const value = weightValue * Number(state.rates[material] || 0);
      $("[data-line-value]", row).innerHTML = `Value: ${money(value)}<br><small class="subtle">${money(state.rates[material] || 0)}/kg · illustrative</small>`;
    });
  }
  function applyHouseholdFilters() {
    const search = ($("#householdSearch")?.value || "").trim().toLowerCase();
    const filter = $("#visitFilter")?.value || "all";
    $$("[data-household-row]").forEach(row => {
      const searchMatch = !search || row.dataset.id.toLowerCase().includes(search) || row.dataset.name.includes(search);
      const statusMatch = filter === "all" || row.dataset.status === filter;
      row.hidden = !(searchMatch && statusMatch);
    });
    $$("[data-area]").forEach(area => { area.hidden = !$$("[data-household-row]:not([hidden])", area).length; });
  }
  function formError(form, message) {
    let node = $(".form-error", form);
    if (!node) { node = document.createElement("div"); node.className = "form-error"; form.append(node); }
    node.textContent = message;
  }
  function formValues(form) { return Object.fromEntries(new FormData(form).entries()); }
  function handleSubmit(event) {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    const id = form.id;
    if (!id && !form.matches("[data-donation],[data-registration],[data-household],[data-issue],[data-dispatch],[data-sale]")) return;
    event.preventDefault();
    const data = formValues(form);
    if (id === "visitForm" || id === "followUpForm") {
      const isFollowUp = id === "followUpForm";
      const h = household(data.householdId);
      if (!h || h.status !== "Active" || !/^HH-[SNEM]-\d{3,}$/.test(h.id)) return formError(form, "Select a valid active demo household ID.");
      if (h.gp !== GPs[0]) return formError(form, "This household is outside the assigned demonstration Gram Panchayat.");
      if (todayCluster() === null) return formError(form, "Ordinary collection is not scheduled on Sunday. Use the separate buy-back or donation workflow.");
      if (!isFollowUp) {
        if (h.cluster !== todayCluster()) return formError(form, `This household is outside today's Cluster ${todayCluster()} route. Use the labelled follow-up workflow with a reason.`);
      } else if (!String(data.followUpReason || "").trim()) {
        return formError(form, "A reason is required for a follow-up visit outside today's route.");
      }
      const vKey = visitKey(h.id);
      const reason = data.status === "Collection missed" ? data.reason : "";
      state.visits[vKey] = { householdId: h.id, collector: actorName(), timestamp: nowISO(), area: h.area, status: data.status, reason, note: data.note || "", followUp: isFollowUp, followUpReason: isFollowUp ? String(data.followUpReason || "").trim() : "" };
      recordAudit(`Visit recorded for ${h.id}: ${data.status}${reason ? ` (${reason})` : ""}${isFollowUp ? ` · follow-up: ${String(data.followUpReason || "").trim()}` : ""}.`);
      if (!save()) return;
      render(); notify(isFollowUp ? "Follow-up visit saved with a reason. Ordinary collection remains free and unpaid." : "Visit saved. Ordinary collection is free; no weight or payment was recorded.");
    } else if (id === "buybackForm") {
      const selectedHousehold = household(data.householdId);
      if (!selectedHousehold || selectedHousehold.status !== "Active" || !/^HH-[SNEM]-\d{3,}$/.test(selectedHousehold.id)) return formError(form, "Select a valid active household ID.");
      const rows = $$("[data-material-row]", form);
      const enteredRows = rows.filter(row => $("[name=weight]", row).value.trim() !== "");
      const items = enteredRows.map(row => {
        const material = $("[name=material]", row).value;
        const quantity = Number($("[name=weight]", row).value);
        const rate = Number(state.rates[material]);
        return { material, weight: quantity, rate, value: roundMoney(quantity * rate) };
      });
      if (!items.length || items.some(item => !MATERIALS.includes(item.material) || !Number.isFinite(item.weight) || item.weight <= 0 || !Number.isFinite(item.rate) || item.rate < 0 || !Number.isFinite(item.value))) return formError(form, "Enter valid positive actual measured weights for accepted materials only.");
      const total = roundMoney(items.reduce((sum,item)=>sum+item.value,0));
      state.buybacks.push({ id:newId("BB"), householdId:data.householdId, collector:actorName(), timestamp:nowISO(), month:monthKey(nowISO()), items, total, verified:false });
      recordAudit(`Buy-back ${items.map(i=>`${i.material} ${i.weight}kg`).join(", ")} recorded for ${data.householdId}; ${money(total)} accrued.`);
      if (!save()) return;
      render(); notify(`${money(total)} added to the household's monthly accrued account. No payment made.`);
    } else if (id === "donationForm") {
      const h = household(data.householdId);
      const quantity = Number(data.quantity);
      const description = String(data.description || "").trim();
      if (!h || h.status !== "Active" || !DONATION_CATEGORIES.includes(data.category) || !Number.isInteger(quantity) || quantity <= 0 || !description || !DONATION_CONDITIONS.includes(data.condition) || !DONATION_SOURCES.includes(data.offeredVia)) return formError(form, "Select a valid household and category, enter a positive whole-number quantity and description.");
      state.donations.push({ id:newId("DON"), householdId:data.householdId, category:data.category, description, quantity, condition:data.condition, offeredVia:data.offeredVia, offeredAt:nowISO(), status:"Pending inspection", inspectionNote:"" });
      recordAudit(`Donation offer recorded for ${data.householdId}; pending RRC inspection.`);
      if (!save()) return;
      render(); notify("Donation offer saved for RRC inspection; no payment or partner assumed.");
    } else if (id === "registrationForm") {
      const name = data.name.trim(), area = data.area.trim();
      if (!name || !area || !GPs.includes(data.gp) || !["A", "B"].includes(data.cluster)) return formError(form, "Enter a valid name, area, Gram Panchayat and collection cluster.");
      if (duplicateRegistration(name, data.gp, area)) return formError(form, "A household with this name and area already exists or has a pending registration.");
      const reg = { id:newId("REG"), name, gp:data.gp, area, cluster:data.cluster, submittedBy:"Field staff — demo", submittedAt:nowISO(), status:"Pending coordinator review", notes:data.notes.trim(), reviewNote:"" };
      state.registrations.push(reg);
      recordAudit(`Household registration ${reg.id} submitted by ${reg.submittedBy}; awaiting coordinator.`);
      if (!save()) return;
      render(); notify(`Registration ${reg.id} submitted. It cannot be approved by its submitter.`);
    } else if (id === "requestForm") {
      state.requests.push({ id:newId("REQ"), householdId:"HH-S-002", kind:data.kind, createdAt:nowISO(), note:data.note.trim() });
      recordAudit(`Optional advance notice (${data.kind}) recorded for household HH-S-002.`);
      if (!save()) return;
      render(); notify("Optional notice saved. You may still tell the collector during a regular visit.");
    } else if (id === "issueForm") {
      const category = String(data.category || "").trim();
      const area = String(data.area || "").trim();
      const description = String(data.description || "").trim();
      if (!ISSUE_CATEGORIES.includes(category) || !GPs.includes(data.gp) || !area || !description || description.length > 500) return formError(form, "Select a valid category and Gram Panchayat, and enter an area and description (up to 500 characters).");
      const image = form.querySelector('[name="image"]').files?.[0]?.name || "";
      const issue = { id:newId("ISS"), category, description, gp:data.gp, area, location:String(data.location || "").trim(), reporterHouseholdId:"HH-S-002", submittedAt:nowISO(), status:"Reported", assignee:"", resolutionNote:"", beforeEvidence:image, afterEvidence:"" };
      state.issues.push(issue);
      recordAudit(`Public community report ${issue.id} submitted; reporter identity remains private in public view.`);
      if (!save()) return;
      render(); notify(`Report submitted. Tracking ID: ${issue.id}`);
    } else if (id === "dryReceiptForm") {
      const quantity = Number(data.weight), material = normalizeMaterialName(data.material);
      if (!material || !Number.isFinite(quantity) || quantity <= 0 || !validDate(data.date) || isFutureDate(data.date)) return formError(form, "Enter a material, positive measured weight and a valid receipt date that is not in the future.");
      state.dryReceipts.push({ id:newId("DRY"), material, weight:quantity, date:data.date, note:data.note.trim() || "Prototype entry." });
      recordAudit(`Dry-waste receipt recorded: ${material}, ${data.weight}kg.`);
      if (!save()) return;
      render(); notify("Actual received quantity added to dry-waste stock.");
    } else if (id === "dispatchForm") {
      const material = normalizeMaterialName(data.material);
      const stock = stockByMaterial()[material] || 0;
      const qty = Number(data.weight), reference = data.reference.trim();
      if (!state.dryReceipts.some(receipt => normalizeMaterialName(receipt.material) === material) || !Number.isFinite(stock) || stock <= 0) return formError(form, "Selected material has no valid available stock.");
      if (!Number.isFinite(qty) || qty <= 0 || !validDate(data.date) || isFutureDate(data.date)) return formError(form, "Enter a positive dispatch weight and a valid dispatch date that is not in the future.");
      if (qty > stock + 0.000001) return formError(form, `Cannot dispatch ${weight(qty)}; only ${weight(stock)} is available for this material.`);
      if (!data.destination.trim() || !validReference(reference) || referenceExists(reference)) return formError(form, "Enter a destination and a unique valid reference (3–64 letters, numbers, dots, underscores, slashes or hyphens).");
      state.dispatches.push({ id:newId("DSP"), material, weight:qty, date:data.date, destination:data.destination.trim(), reference:data.reference.trim(), status:"Dispatched" });
      recordAudit(`Dispatch ${material}, ${qty}kg recorded; recycling not confirmed.`);
      if (!save()) return;
      render(); notify("Dispatch recorded; this is not marked as a sale or recycling.");
    } else if (id === "ratesForm") {
      for (const m of MATERIALS) {
        const value = Number(data[m]);
        if (!Number.isFinite(value) || value < 0) return formError(form, "Enter valid non-negative rates.");
      }
      state.rates = Object.fromEntries(MATERIALS.map(m=>[m,Number(data[m])]));
      recordAudit("Coordinator updated illustrative buy-back rates; existing transactions retain saved rates.");
      if (!save()) return;
      render(); notify("Rates saved for future transactions. Existing transaction rates are unchanged.");
    } else if (id === "routeForm") {
      state.routes[data.area] = { collector:data.collector, cluster:data.cluster };
      recordAudit(`Route assignment updated for ${data.area}: ${data.collector}, Cluster ${data.cluster}.`);
      if (!save()) return;
      render(); notify("Area route assignment saved.");
    } else if (form.matches(".inspection-form")) {
      const donation = state.donations.find(d=>d.id===form.dataset.donation);
      if (!donation || !["Pending inspection", "On hold"].includes(donation.status)) return formError(form,"This donation is not available for inspection or re-inspection.");
      if (!["Accepted", "Rejected", "On hold"].includes(data.decision)) return formError(form,"Choose a valid inspection decision.");
      donation.status = data.decision;
      donation.inspectionNote = data.note.trim();
      donation.inspectedAt = nowISO();
      if (donation.status === "Accepted") {
        const existing = state.donationInventory.find(item => item.id === donation.id);
        if (existing) Object.assign(existing, donation, { partner: existing.partner || "Not configured" });
        else state.donationInventory.push({ ...donation, partner:"Not configured" });
      } else if (donation.status === "Rejected") {
        state.donationInventory = state.donationInventory.filter(item => item.id !== donation.id);
      }
      recordAudit(`Donation ${donation.id} ${donation.status === "On hold" ? "held for later re-inspection" : `inspected: ${donation.status}`}.`);
      if (!save()) return;
      render(); notify(`Donation marked ${donation.status.toLowerCase()}.`);
    } else if (form.matches(".registration-review")) {
      const reg = state.registrations.find(r=>r.id===form.dataset.registration);
      if (!reg || reg.submittedBy === actorName()) return formError(form,"Maker-checker rule: submitter cannot approve this registration.");
      if (data.decision === "Approve" && duplicateRegistration(reg.name, reg.gp, reg.area, reg.id)) return formError(form,"A matching household now exists. Return this registration for correction or reject the duplicate.");
      reg.reviewNote = data.note.trim();
      reg.reviewedAt = nowISO();
      reg.reviewedBy = actorName();
      if (data.decision === "Approve") {
        reg.status = "Approved";
        reg.generatedId = nextHouseholdId(reg.gp);
        if (!/^HH-[SNEM]-\d{3,}$/.test(reg.generatedId) || state.households.some(h=>h.id===reg.generatedId)) return formError(form,"Could not generate a unique valid household ID.");
        reg.qr = `DEMO-${reg.generatedId}`;
        state.households.push({ id:reg.generatedId, name:reg.name, gp:reg.gp, area:reg.area, cluster:reg.cluster, phone:"Not shown in public view", status:"Active", qr:reg.qr, approvedAt:nowISO() });
      } else if (data.decision === "Reject") reg.status = "Rejected";
      else reg.status = "Returned for correction";
      recordAudit(`Registration ${reg.id} ${reg.status.toLowerCase()} by ${reg.reviewedBy}${reg.generatedId?`; created ${reg.generatedId}`:""}.`);
      if (!save()) return;
      render(); notify(reg.generatedId ? `Approved. Generated household ID ${reg.generatedId}.` : `Registration ${reg.status.toLowerCase()}.`);
    } else if (form.matches(".settlement-form, .correction-form")) {
      const isCorrection = form.matches(".correction-form");
      const hId = form.dataset.household;
      const amount = roundMoney(Number(data.amount));
      const period = form.dataset.period;
      if (!household(hId) || !validMonthKey(period) || period !== settlementPeriod || !validDate(data.date) || monthKey(data.date) !== period || isFutureDate(data.date)) return formError(form, "Choose a valid household account period and a settlement date within that period and not in the future.");
      if (isCorrection) {
        if (!isPeriodClosed(hId, period)) return formError(form, "This period is not closed; use the normal settlement form.");
        if (!String(data.reason || "").trim()) return formError(form, "A reason is required for an earlier-period correction.");
      } else if (isPeriodClosed(hId, period)) {
        return formError(form, "This settlement period is closed because a later-month settlement exists. Use the earlier-period correction workflow with an audit reason.");
      }
      const settleable = settleableFor(hId, period);
      if (!Number.isFinite(amount) || amount <= 0 || amount > settleable) return formError(form, `Settlement must be positive and no more than the verified, unsettled balance of ${money(settleable)} for this period.`);
      const allocation = allocateSettlement(hId, period, amount);
      if (allocation.unallocated > 0.000001 || !allocation.allocations.length) return formError(form, "This amount cannot be allocated to verified transactions. Verify eligible transactions first.");
      state.settlements.push({ id:newId("SET"), householdId:hId, amount, month:period, recordedAt:new Date(`${data.date}T12:00:00`).toISOString(), recordedBy:actorName(), note:data.note.trim(), allocations:allocation.allocations, correction:isCorrection, correctionReason:isCorrection ? String(data.reason || "").trim() : "" });
      recordAudit(`Settlement ${money(amount)} recorded for ${hId} in ${monthLabel(period)} and allocated to ${allocation.allocations.map(a=>a.transactionId).join(", ")}.${isCorrection ? ` Correction reason: ${String(data.reason || "").trim()}.` : ""}`);
      if (!save()) return;
      render(); notify(`Settlement record saved. Current verified outstanding: ${money(verifiedOutstandingFor(hId))}.`);
    } else if (form.matches(".issue-action")) {
      const issue = state.issues.find(i=>i.id===form.dataset.issue);
      if (!issue) return formError(form,"Report not found.");
      const allowed = nextIssueStatuses(issue.status);
      if (!allowed.includes(data.status)) return formError(form,`Invalid transition from ${issue.status}.`);
      if (data.status === "Resolved" && !data.note.trim()) return formError(form,"A resolution note is required before resolving.");
      if (data.status === "Assigned" && !data.assignee.trim()) return formError(form,"Assign a responsible team or role before marking assigned.");
      issue.status = data.status;
      issue.assignee = data.assignee.trim() || issue.assignee;
      if (data.status === "Resolved") {
        issue.resolutionNote = data.note.trim();
        issue.afterEvidence = data.evidence.trim();
        issue.resolvedAt = nowISO();
      } else issue.coordinatorNote = data.note.trim();
      recordAudit(`Community report ${issue.id} moved to ${issue.status}${issue.assignee?` and assigned to ${issue.assignee}`:""}.`);
      if (!save()) return;
      render(); notify(`Report ${issue.id} updated: ${issue.status}.`);
    } else if (id === "donationDistributionForm") {
      if (role !== "coordinator") return formError(form, "Only the coordinator can record donation distribution.");
      const item = state.donationInventory.find(i=>i.id===data.inventoryId);
      const quantity = Number(data.quantity);
      const recipient = String(data.recipient || "").trim();
      if (!item) return formError(form, "Select a valid accepted donation inventory item.");
      if (!Number.isInteger(quantity) || quantity <= 0) return formError(form, "Enter a positive whole-number quantity to distribute.");
      const remaining = donationRemaining(item);
      if (quantity > remaining) return formError(form, `Cannot distribute ${quantity}; only ${remaining} unit(s) remain in this donation inventory item.`);
      if (!DEMO_RECIPIENTS.includes(recipient)) return formError(form, "Select an illustrative demo recipient.");
      if (!validDate(data.date) || isFutureDate(data.date)) return formError(form, "Enter a valid distribution date that is not in the future.");
      state.donationDistributions.push({ id:newId("DDIST"), inventoryId:item.id, category:item.category, description:item.description, quantity, recipient, date:data.date, recordedBy:actorName(), note:String(data.note || "").trim(), recordedAt:nowISO() });
      recordAudit(`Donation distribution recorded: ${quantity} ${item.category} item(s) to ${recipient} (illustrative).`);
      if (!save()) return;
      render(); notify(`Distribution recorded. Remaining for this item: ${donationRemaining(item)} unit(s).`);
    } else if (form.matches(".sale-form")) {
      const dispatch = state.dispatches.find(d=>d.id===form.dataset.dispatch);
      const quantity = Number(data.quantity);
      const amount = roundMoney(Number(data.amount));
      const reference = data.reference.trim();
      const remaining = dispatch ? remainingToSell(dispatch) : 0;
      if (!dispatch || !state.dispatches.includes(dispatch) || !dispatch.id || !dispatch.material || !Number.isFinite(Number(dispatch.weight)) || Number(dispatch.weight) <= 0 || !Number.isFinite(quantity) || quantity <= 0 || quantity > remaining + 0.000001) return formError(form,`Sale quantity must be positive and no more than the ${weight(remaining)} remaining on this valid dispatch.`);
      if (!Number.isFinite(amount) || amount <= 0) return formError(form,"Sale revenue must be a positive valid amount.");
      if (!validReference(reference) || referenceExists(reference)) return formError(form,"Enter a unique valid sale reference (3–64 letters, numbers, dots, underscores, slashes or hyphens).");
      state.sales.push({ id:newId("SALE"), dispatchId:dispatch.id, material:dispatch.material, quantity, amount:roundMoney(amount), reference, verifiedAt:nowISO(), verifiedBy:actorName() });
      recordAudit(`Verified sale recorded for ${dispatch.id}: ${quantity}kg, ${money(amount)} revenue; cash receipt not yet recorded.`);
      if (!save()) return;
      render(); notify("Sale and revenue recorded separately; not marked as received.");
    } else if (form.matches(".receipt-form")) {
      const sale = state.sales.find(s=>s.id===form.dataset.sale);
      const amount = roundMoney(Number(data.amount));
      const reference = data.reference.trim();
      const outstanding = sale ? remainingReceivable(sale) : 0;
      if (!sale || !state.dispatches.some(dispatch => dispatch.id === sale.dispatchId && Number.isFinite(Number(dispatch.weight)) && Number(dispatch.weight) > 0) || !Number.isFinite(Number(sale.amount)) || Number(sale.amount) <= 0 || !Number.isFinite(amount) || amount <= 0 || amount > outstanding) return formError(form,`Receipt must be positive and no greater than the ${money(outstanding)} receivable balance for a valid sale.`);
      if (!validReference(reference) || referenceExists(reference)) return formError(form,"Enter a unique valid receipt reference (3–64 letters, numbers, dots, underscores, slashes or hyphens).");
      state.receipts.push({ id:newId("RCPT"), saleId:sale.id, amount:roundMoney(amount), reference, receivedAt:nowISO(), recordedBy:actorName() });
      recordAudit(`Actual buyer receipt of ${money(amount)} recorded against sale ${sale.id}.`);
      if (!save()) return;
      render(); notify("Actual money receipt recorded separately from the sale.");
    }
  }

  function resetDemoData() {
    if (!confirm("Reset all locally saved demo changes and restore the fictional sample dataset?")) return;
    state = makeSeed();
    if (!save()) return;
    switchRole("citizen");
    notify("Demo data reset.");
  }
  document.addEventListener("click", event => {
    const nav = event.target.closest("[data-nav]");
    if (nav) { event.preventDefault(); switchPage(nav.dataset.nav); return; }
    const prefill = event.target.closest("[data-prefill-visit]");
    if (prefill) {
      switchPage("households");
      const select = $('#visitForm [name="householdId"]');
      if (select) select.value = prefill.dataset.prefillVisit;
      $("#visitForm")?.scrollIntoView({ behavior:"smooth", block:"center" });
      return;
    }
    const remove = event.target.closest("[data-remove-material]");
    if (remove) {
      const rows = $$("#materialRows [data-material-row]");
      if (rows.length === 1) return notify("At least one material row is required.");
      remove.closest("[data-material-row]").remove(); calculateBuybackTotal(); return;
    }
    if (event.target.closest("#addMaterialRow")) {
      $("#materialRows").insertAdjacentHTML("beforeend", materialRow(Date.now()));
      return;
    }
    const toggle = event.target.closest("[data-toggle-area]");
    if (toggle) {
      const content = toggle.nextElementSibling;
      content.hidden = !content.hidden;
      toggle.lastElementChild.textContent = content.hidden ? "›" : "⌄";
      return;
    }
    if (event.target.closest("#clearHouseholdFilters")) {
      $("#householdSearch").value = ""; $("#visitFilter").value = "all"; applyHouseholdFilters(); return;
    }
    const verifyButton = event.target.closest("[data-verify-household]");
    if (verifyButton) {
      const hId = verifyButton.dataset.verifyHousehold;
      const period = verifyButton.dataset.verifyPeriod;
      if (role !== "coordinator" || page !== "settlements" || period !== settlementPeriod || !household(hId)) return notify("The selected household or account period is no longer active.");
      const pending = state.buybacks.filter(tx => tx.householdId === hId && tx.month === period && !tx.verified);
      if (!pending.length) return notify("No unverified transactions remain for this household and period.");
      const amount = pending.reduce((sum, tx) => sum + Number(tx.total), 0);
      const prompt = `Verify ${pending.length} transaction(s) for ${hId} in ${monthLabel(period)}, total ${money(amount)}? No other household or month will be changed.`;
      if (!confirm(prompt)) return;
      const verifiedAt = nowISO(), verifiedBy = actorName();
      pending.forEach(tx => { tx.verified = true; tx.verifiedAt = verifiedAt; tx.verifiedBy = verifiedBy; });
      recordAudit(`${pending.length} buy-back transaction(s) totaling ${money(amount)} verified for ${hId} in ${monthLabel(period)} by ${verifiedBy}.`);
      if (!save()) return;
      render(); notify(`${pending.length} transaction(s) verified for ${hId} · ${monthLabel(period)}.`);
      return;
    }
    if (event.target.closest("#resetDemo") || event.target.closest("[data-reset-demo]")) {
      resetDemoData();
    }
  });
  document.addEventListener("change", event => {
    if (event.target.id === "roleSwitcher") { switchRole(event.target.value); return; }
    if (event.target.id === "settlementPeriod") {
      const selected = event.target.value;
      if (!periodOptions().includes(selected)) return notify("Select an available account period.");
      settlementPeriod = selected;
      render();
      return;
    }
    if (event.target.id === "visitStatus") {
      const field = $("#missedReasonField");
      if (field) field.hidden = event.target.value !== "Collection missed";
      return;
    }
    if (event.target.matches("#materialRows select,#materialRows input")) calculateBuybackTotal();
    if (event.target.matches("#householdSearch,#visitFilter")) applyHouseholdFilters();
  });
  document.addEventListener("input", event => {
    if (event.target.matches("#materialRows input,#materialRows select")) calculateBuybackTotal();
    if (event.target.matches("#householdSearch,#visitFilter")) applyHouseholdFilters();
  });
  document.addEventListener("submit", handleSubmit);

  render();
})();
