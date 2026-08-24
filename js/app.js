/**
 * VOYX Sales Intelligence Dashboard - Vanilla JS Controller
 * Author: Sarthak Gaur (GLA University | GitHub: Placement-Milegi)
 */

let currentCurrency = "INR"; // "INR" or "USD"
let activeTab = "dashboard";
const ACTIVE_DATE = "2026-05-25";

document.addEventListener("DOMContentLoaded", () => {
  renderKPIs();
  renderLeaderboard(SALES_REPS_DATA);
  renderDestinations(TOP_DESTINATIONS);
  setupListeners();
  fetchLiveData();
});

async function fetchLiveData() {
  try {
    const res = await fetch(`http://127.0.0.1:8000/api/analytics/sales-by-date?date=${ACTIVE_DATE}`);
    if (res.ok) {
      const data = await res.json();
      if (data && data.kpis) {
        SALES_METRICS.today.orders = data.kpis.today_orders;
        SALES_METRICS.today.revenueINR = data.kpis.today_revenue_inr;
        SALES_METRICS.today.revenueUSD = data.kpis.today_revenue_usd;
        SALES_METRICS.mayMTD.orders = data.kpis.may_mtd_orders;
        SALES_METRICS.mayMTD.revenueINR = data.kpis.may_mtd_revenue_inr;
        SALES_METRICS.mayMTD.revenueUSD = data.kpis.may_mtd_revenue_usd;
        renderKPIs();
      }
      if (data && data.sales_representatives) {
        renderLeaderboard(data.sales_representatives);
      }
    }
  } catch (err) {
    console.log("Local API server offline, using static dataset fallback for 2026-05-25.");
  }
}

/**
 * 1. Format Currency Values
 */
function formatMoney(amountINR) {
  if (currentCurrency === "USD") {
    const usd = (amountINR / 83).toFixed(2);
    if (usd >= 1000) {
      return "$" + (usd / 1000).toFixed(1) + "K";
    }
    return "$" + usd;
  }

  // INR Formatting
  if (amountINR >= 100000) {
    return "₹" + (amountINR / 1000).toFixed(1) + "K";
  } else if (amountINR >= 1000) {
    return "₹" + (amountINR / 1000).toFixed(2) + "K";
  }
  return "₹" + amountINR.toLocaleString();
}

/**
 * 2. Render KPI Summary Cards
 */
function renderKPIs() {
  const m = SALES_METRICS;
  
  // Today's Performance
  document.getElementById("kpi-today-orders").textContent = m.today.orders;
  document.getElementById("kpi-today-rev").textContent = `${formatMoney(m.today.revenueINR)} Revenue`;

  // May MTD
  document.getElementById("kpi-mtd-orders").textContent = m.mayMTD.orders;
  document.getElementById("kpi-mtd-rev").textContent = `${formatMoney(m.mayMTD.revenueINR)} Revenue`;

  // Prev Month Same Day
  document.getElementById("kpi-prev-sameday-orders").textContent = m.prevMonthSameDay.orders;
  document.getElementById("kpi-prev-sameday-rev").textContent = `${formatMoney(m.prevMonthSameDay.revenueINR)} Revenue`;

  // Prev Month Total
  document.getElementById("kpi-prev-month-orders").textContent = m.prevMonthTotal.orders;
  document.getElementById("kpi-prev-month-rev").textContent = `${formatMoney(m.prevMonthTotal.revenueINR)} Revenue`;
}

/**
 * 3. Render Daily Leaderboard Table
 */
function renderLeaderboard(data) {
  const tbody = document.getElementById("leaderboard-tbody");
  if (!tbody) return;

  if (data.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="8" class="text-center py-4 text-muted">
          No sales representatives found matching your search.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = data.map((rep) => {
    const isTopThree = rep.rank <= 3;
    const rankClass = isTopThree ? "rank-badge" : "rank-badge rank-badge-gray";
    const progressWidth = Math.min(rep.targetPercent, 100);

    return `
      <tr>
        <td>
          <span class="${rankClass}">${rep.rank}</span>
        </td>
        <td>
          <span class="rep-name">${escapeHtml(rep.name)}</span>
        </td>
        <td>
          <span class="val-orange-bold">${rep.dayOrders}</span>
          <span class="val-orange-sub">${formatMoney(rep.dayRevenueINR)}</span>
        </td>
        <td>
          <span class="val-orange-bold">${rep.mtdOrders}</span>
        </td>
        <td>
          <span class="fw-semibold">${formatMoney(rep.mtdRevenueINR)}</span>
        </td>
        <td>
          <span class="text-muted">${formatMoney(rep.arpuINR)}</span>
        </td>
        <td>
          <div class="target-bar-wrap">
            <span class="target-pct">${rep.targetPercent}%</span>
            <div class="progress-track">
              <div class="progress-fill" style="width: ${progressWidth}%;"></div>
            </div>
            <span class="target-goal">${rep.targetOrders}</span>
          </div>
        </td>
        <td>
          <span class="text-muted fw-semibold">${rep.prevMonthOrders}</span>
        </td>
      </tr>
    `;
  }).join("");
}

/**
 * 4. Render Top Destinations Panel
 */
function renderDestinations(destinations) {
  const container = document.getElementById("destinations-list-container");
  if (!container) return;

  container.innerHTML = destinations.map((d) => `
    <div class="destination-item">
      <div class="destination-name">
        <span>${d.flag}</span>
        <span>${escapeHtml(d.name)}</span>
      </div>
      <span class="destination-count">${d.orders}</span>
    </div>
  `).join("");
}

/**
 * 5. Setup Listeners (Search, CSV, Currency, Tabs)
 */
function setupListeners() {
  // Real-time Search
  const searchInput = document.getElementById("rep-search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const term = e.target.value.toLowerCase().trim();
      const filtered = SALES_REPS_DATA.filter((r) =>
        r.name.toLowerCase().includes(term) ||
        r.status.toLowerCase().includes(term) ||
        r.rank.toString() === term
      );
      renderLeaderboard(filtered);
    });
  }

  // Date Dropdown change
  const dateSelector = document.getElementById("date-selector");
  if (dateSelector) {
    dateSelector.addEventListener("change", (e) => {
      const selected = e.target.value;
      // Recalculate or animate
      renderKPIs();
      renderLeaderboard(SALES_REPS_DATA);
    });
  }

  // Download CSV
  const downloadCsvBtn = document.getElementById("download-csv-btn");
  if (downloadCsvBtn) {
    downloadCsvBtn.addEventListener("click", exportLeaderboardToCSV);
  }

  // Postman Download
  const postmanBtn = document.getElementById("postman-download-btn");
  if (postmanBtn) {
    postmanBtn.addEventListener("click", downloadPostmanJson);
  }
}

/**
 * 6. Tab Navigation Switcher
 */
function switchTab(tabName) {
  activeTab = tabName;
  
  const dashBtn = document.getElementById("tab-dashboard-btn");
  const walletBtn = document.getElementById("tab-wallet-btn");
  const apiBtn = document.getElementById("tab-api-btn");

  const dashSection = document.getElementById("dashboard-section");
  const walletSection = document.getElementById("wallet-section");
  const apiSection = document.getElementById("api-section");

  // Reset classes
  [dashBtn, walletBtn, apiBtn].forEach(b => {
    if (b) {
      b.className = "nav-tab-btn nav-tab-inactive";
    }
  });

  if (dashSection) dashSection.style.display = "none";
  if (walletSection) walletSection.style.display = "none";
  if (apiSection) apiSection.style.display = "none";

  if (tabName === "dashboard") {
    if (dashBtn) dashBtn.className = "nav-tab-btn nav-tab-active";
    if (dashSection) dashSection.style.display = "grid";
  } else if (tabName === "wallet") {
    if (walletBtn) walletBtn.className = "nav-tab-btn nav-tab-active";
    if (walletSection) {
      walletSection.style.display = "block";
      renderWalletSummary();
    }
  } else if (tabName === "api") {
    if (apiBtn) apiBtn.className = "nav-tab-btn nav-tab-active";
    if (apiSection) {
      apiSection.style.display = "block";
      renderApiEndpointsExplorer();
    }
  }
}

/**
 * 7. Render Wallet Section
 */
function renderWalletSummary() {
  const container = document.getElementById("wallet-transactions-tbody");
  if (!container) return;

  container.innerHTML = WALLET_SUMMARY.transactions.map(t => `
    <tr>
      <td class="font-monospace fw-bold text-primary">${t.id}</td>
      <td>${escapeHtml(t.type)}</td>
      <td><strong>${escapeHtml(t.rep)}</strong></td>
      <td class="fw-bold text-success">${t.amountINR}</td>
      <td><span class="badge bg-success-subtle text-success">${t.status}</span></td>
      <td class="text-muted small">${t.date}</td>
    </tr>
  `).join("");
}

/**
 * 8. Render Public Postman API Explorer
 */
function renderApiEndpointsExplorer() {
  const container = document.getElementById("api-explorer-list");
  if (!container) return;

  container.innerHTML = PUBLIC_API_ENDPOINTS.map((ep, idx) => `
    <div class="card bg-body-tertiary border mb-3">
      <div class="card-body p-3">
        <div class="d-flex align-items-center justify-content-between mb-2">
          <div class="d-flex align-items-center gap-2">
            <span class="badge bg-danger font-monospace px-2 py-1">${ep.method}</span>
            <span class="font-monospace fw-semibold small text-body">${ep.endpoint}</span>
          </div>
          <button class="btn btn-sm btn-outline-danger py-0 px-2" onclick="testPostmanEndpoint(${idx})">
            <i class="fas fa-play me-1"></i>Run Query
          </button>
        </div>
        <p class="text-muted small mb-0">${ep.description}</p>
      </div>
    </div>
  `).join("");
}

function testPostmanEndpoint(idx) {
  const ep = PUBLIC_API_ENDPOINTS[idx];
  const modalOutput = document.getElementById("postman-response-json");
  const modalCurl = document.getElementById("postman-curl-snippet");

  if (!modalOutput) return;

  modalCurl.textContent = `curl -X GET "${POSTMAN_CONFIG.mockServerUrl}${ep.endpoint}" -H "x-api-key: PMAK-public-demo-key"`;
  modalOutput.textContent = JSON.stringify(ep.sampleResponse, null, 2);

  const modalEl = document.getElementById("postmanTestModal");
  if (modalEl && window.bootstrap) {
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
  }
}

/**
 * 9. Export to CSV File
 */
function exportLeaderboardToCSV() {
  const headers = ["Rank", "Sales Rep", "Day Orders", "Day Revenue (INR)", "MTD Orders", "MTD Revenue (INR)", "ARPU (INR)", "Target Goal", "Target %", "Prev Month Orders"];
  const rows = SALES_REPS_DATA.map((r) => [
    r.rank,
    `"${r.name}"`,
    r.dayOrders,
    r.dayRevenueINR,
    r.mtdOrders,
    r.mtdRevenueINR,
    r.arpuINR,
    r.targetOrders,
    `"${r.targetPercent}%"`,
    r.prevMonthOrders
  ]);

  const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `voyx_sales_leaderboard_${new Date().toISOString().split("T")[0]}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * 10. Download Postman Collection JSON
 */
function downloadPostmanJson() {
  const collection = {
    info: {
      _postman_id: POSTMAN_CONFIG.collectionId,
      name: "VOYX — Sales Intelligence API",
      description: "Official Public Postman Collection for VOYX Sales Intelligence Dashboard by Sarthak Gaur (GLA University | @Placement-Milegi).",
      schema: "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
    },
    variable: [
      { key: "postmanMockUrl", value: POSTMAN_CONFIG.mockServerUrl, type: "string" },
      { key: "collectionId", value: POSTMAN_CONFIG.collectionId, type: "string" }
    ],
    item: PUBLIC_API_ENDPOINTS.map((ep) => ({
      name: ep.endpoint,
      request: {
        method: ep.method,
        header: [{ key: "Accept", value: "application/json" }],
        url: {
          raw: `{{postmanMockUrl}}${ep.endpoint}`,
          host: ["{{postmanMockUrl}}"],
          path: ep.endpoint.replace(/^\//, "").split("/")
        },
        description: ep.description
      },
      response: [
        {
          name: "200 OK Response",
          status: "OK",
          code: 200,
          _postman_previewlanguage: "json",
          body: JSON.stringify(ep.sampleResponse, null, 2)
        }
      ]
    }))
  };

  const blob = new Blob([JSON.stringify(collection, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "voyx_sales_api_postman_collection.json";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
