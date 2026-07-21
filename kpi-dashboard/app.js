(function () {
  "use strict";

  const RANGES = [
    { key: "30", label: "30 Days", days: 30 },
    { key: "60", label: "60 Days", days: 60 },
    { key: "90", label: "90 Days", days: 90 },
    { key: "all", label: "All", days: null },
  ];
  let activeRange = "all";

  const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
  const pct = (n) => Math.round(n * 100) + "%";

  function realLeads(list) {
    return list.filter((l) => !l.isTest);
  }

  function inRange(lead) {
    const r = RANGES.find((x) => x.key === activeRange);
    if (!r.days) return true;
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - r.days);
    return new Date(lead.date) >= cutoff;
  }

  function stageOf(lead) {
    if (!lead.disposition) return "New";
    return DISPOSITION_STAGE[lead.disposition] || "New";
  }

  function renderRangeRow() {
    const el = document.getElementById("rangeRow");
    el.innerHTML = "";
    RANGES.forEach((r) => {
      const btn = document.createElement("button");
      btn.textContent = r.label;
      if (r.key === activeRange) btn.classList.add("active");
      btn.addEventListener("click", () => {
        activeRange = r.key;
        renderAll();
      });
      el.appendChild(btn);
    });
  }

  function renderKpis(leads) {
    const total = leads.length;
    const worked = leads.filter((l) => l.disposition !== null).length;
    const won = leads.filter((l) => stageOf(l) === "Won").length;
    const activePipeline = leads.filter((l) =>
      ["Appointment", "Offer / Negotiation", "Contract"].includes(stageOf(l))
    ).length;
    const disqualified = leads.filter((l) => stageOf(l) === "Disqualified").length;

    const tiles = [
      { label: "Total Leads", value: total, note: "Test leads excluded" },
      { label: "Worked / Dispositioned", value: `${worked} (${total ? pct(worked / total) : "0%"})` },
      { label: "In Active Pipeline", value: activePipeline, note: "Appointment, Offer, or Contract stage" },
      { label: "Disqualified", value: `${disqualified} (${total ? pct(disqualified / total) : "0%"})` },
      { label: "Deals Won", value: won },
    ];

    const el = document.getElementById("kpiRow");
    el.innerHTML = "";
    tiles.forEach((t) => {
      const div = document.createElement("div");
      div.className = "tile";
      div.innerHTML = `<div class="label">${t.label}</div><div class="value">${t.value}</div>${
        t.note ? `<div class="note">${t.note}</div>` : ""
      }`;
      el.appendChild(div);
    });
  }

  function renderFunnel(leads) {
    const counts = {};
    STAGE_ORDER.forEach((s) => (counts[s] = 0));
    leads.forEach((l) => {
      counts[stageOf(l)] += 1;
    });
    const max = Math.max(1, ...Object.values(counts));

    const el = document.getElementById("funnel");
    el.innerHTML = "";
    STAGE_ORDER.forEach((stage) => {
      const count = counts[stage];
      const status = STAGE_STATUS[stage];
      const row = document.createElement("div");
      row.className = "funnel-row";
      row.innerHTML = `
        <div class="stage-name"><span class="dot ${status}"></span>${stage}</div>
        <div class="bar-track"><div class="bar-fill" style="width:${(count / max) * 100}%"></div></div>
        <div class="count">${count}</div>
      `;
      el.appendChild(row);
    });
  }

  let showAllDispositions = false;

  function renderDispositionTable(leads) {
    const counts = {};
    REI_BLACKBOOK_DISPOSITIONS.forEach((d) => (counts[d] = 0));
    leads.forEach((l) => {
      if (l.disposition) counts[l.disposition] += 1;
    });
    const max = Math.max(1, ...Object.values(counts));

    const rows = REI_BLACKBOOK_DISPOSITIONS.map((d) => ({ d, count: counts[d] }))
      .filter((r) => showAllDispositions || r.count > 0)
      .sort((a, b) => b.count - a.count);

    const tbody = document.getElementById("dispositionBody");
    tbody.innerHTML = "";
    if (!rows.length) {
      tbody.innerHTML = `<tr><td colspan="4" class="empty-note">No dispositions recorded in this range.</td></tr>`;
      return;
    }
    rows.forEach((r) => {
      const tr = document.createElement("tr");
      const stage = DISPOSITION_STAGE[r.d];
      tr.innerHTML = `
        <td>${r.d}</td>
        <td><span class="badge"><span class="dot ${STAGE_STATUS[stage]}"></span>${stage}</span></td>
        <td class="num">${r.count}</td>
        <td><span class="mini-bar-track"><span class="mini-bar-fill" style="width:${(r.count / max) * 100}%"></span></span></td>
      `;
      tbody.appendChild(tr);
    });
  }

  function renderRevenue() {
    const el = document.getElementById("revenueRow");
    el.innerHTML = "";
    AD_SPEND_BY_MONTH.forEach((m, i) => {
      const total = m.google + m.facebook;
      const prev = AD_SPEND_BY_MONTH[i - 1];
      let deltaHtml = "—";
      if (prev) {
        const prevTotal = prev.google + prev.facebook;
        const change = (total - prevTotal) / prevTotal;
        const arrow = change >= 0 ? "▲" : "▼";
        // Cost metric: spend going down is good (class "up" = green), spend going up costs more (class "down" = red).
        const colorClass = change <= 0 ? "up" : "down";
        deltaHtml = `<span class="delta ${colorClass}">${arrow} ${pct(Math.abs(change))}</span>`;
      }
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${m.label}</td>
        <td class="num">${money(m.google)}</td>
        <td class="num">${money(m.facebook)}</td>
        <td class="num"><strong>${money(total)}</strong></td>
        <td class="num">${deltaHtml}</td>
      `;
      el.appendChild(tr);
    });
  }

  function populateFilterOptions(leads) {
    const dispSel = document.getElementById("dispositionFilter");
    const srcSel = document.getElementById("sourceFilter");
    const currentDisp = dispSel.value;
    const currentSrc = srcSel.value;

    const dispositions = Array.from(new Set(leads.map((l) => l.disposition || "New"))).sort();
    dispSel.innerHTML = '<option value="">All dispositions</option>' +
      dispositions.map((d) => `<option value="${d}">${d}</option>`).join("");
    dispSel.value = currentDisp;

    const sources = Array.from(new Set(leads.map((l) => l.source))).sort();
    srcSel.innerHTML = '<option value="">All sources</option>' +
      sources.map((s) => `<option value="${s}">${s}</option>`).join("");
    srcSel.value = currentSrc;
  }

  function renderLeadsTable(leads) {
    const search = document.getElementById("searchBox").value.trim().toLowerCase();
    const dispFilter = document.getElementById("dispositionFilter").value;
    const srcFilter = document.getElementById("sourceFilter").value;

    const filtered = leads.filter((l) => {
      const disp = l.disposition || "New";
      if (dispFilter && disp !== dispFilter) return false;
      if (srcFilter && l.source !== srcFilter) return false;
      if (search) {
        const hay = [l.name, l.address, l.phone, l.email, l.notes].join(" ").toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });

    const tbody = document.getElementById("leadsBody");
    const emptyNote = document.getElementById("leadsEmpty");
    tbody.innerHTML = "";
    emptyNote.style.display = filtered.length ? "none" : "block";

    filtered
      .slice()
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .forEach((l) => {
        const stage = stageOf(l);
        const status = STAGE_STATUS[stage];
        const dispLabel = l.disposition || "New";
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${new Date(l.date).toLocaleString("en-US", { month: "numeric", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" })}</td>
          <td>${l.name || ""}${l.isTest ? '<span class="test-tag">TEST</span>' : ""}</td>
          <td>${l.address || ""}</td>
          <td>${l.phone || ""}</td>
          <td>${l.email || ""}</td>
          <td><span class="badge"><span class="dot ${status}"></span>${dispLabel}</span></td>
          <td>${l.source || ""}</td>
          <td>${l.campaign || ""}</td>
          <td>${l.notes || ""}</td>
        `;
        tbody.appendChild(tr);
      });

    const testCount = leads.filter((l) => l.isTest).length;
    document.getElementById("leadsSub").textContent =
      `Showing ${filtered.length} of ${leads.length} leads in this range` +
      (testCount ? ` (includes ${testCount} test lead, excluded from KPIs above).` : ".");
  }

  function renderAll() {
    renderRangeRow();
    const inRangeLeads = LEADS.filter(inRange);
    const real = realLeads(inRangeLeads);

    renderKpis(real);
    renderFunnel(real);
    renderDispositionTable(real);
    renderRevenue();
    populateFilterOptions(inRangeLeads);
    renderLeadsTable(inRangeLeads);
  }

  document.getElementById("toggleZero").addEventListener("click", (e) => {
    showAllDispositions = !showAllDispositions;
    e.target.textContent = showAllDispositions ? "Hide zero-count dispositions" : "Show all 40 (incl. zero-count)";
    renderAll();
  });
  document.getElementById("searchBox").addEventListener("input", renderAll);
  document.getElementById("dispositionFilter").addEventListener("change", renderAll);
  document.getElementById("sourceFilter").addEventListener("change", renderAll);

  renderAll();
})();
