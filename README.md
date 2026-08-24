# VOYX — Sales Intelligence & Telemetry Dashboard

A high-contrast, commercial **Sales Intelligence Dashboard** built with clean vanilla web technologies (**HTML5, CSS3, JavaScript**) and powered by a **Public Postman REST API**.

**Author**: **Sarthak Gaur**  
**Institute**: **GLA University, Mathura** (B.Tech CSE - AIML)  
**GitHub Profile**: [`@Placement-Milegi`](https://github.com/Placement-Milegi)  
**Public Postman Collection ID**: `3829104-voyx-sales-v1`

---

## 🌟 Key Features

1. **High-Contrast Commercial Sales UI**:
   - Inspired by modern fintech and e-commerce telemetry platforms.
   - Distinct **Dark Highlight Card** for `TODAY PERFORMANCE` with large orange metrics.
   - Clean white summary cards for `MAY MTD`, `PREV MONTH (SAME DAY)`, and `PREV MONTH`.

2. **Daily Sales Representative Leaderboard**:
   - Dynamic rankings with rank pills (`#1` to `#8`).
   - Tracks daily orders (`#DAY`), month-to-date orders (`#MTD`), MTD revenue (`MTD REV`), and Average Revenue Per User (`ARPU`).
   - **Target Goal Progress Bars**: Visual progress indicators tracking sales rep completion against monthly goals (e.g. 134%, 76%, 68%).
   - Live Search: Filter representatives by name or rank in real time.

3. **Top Destinations & Regional Distribution Panel**:
   - Sleek dark sidebar panel showcasing top market destinations (Thailand, Vietnam, Japan, Singapore, UK, USA, Europe).
   - Real-time order distribution badges.

4. **Public Postman API Integration**:
   - Official Postman Collection v2.1: `postman/sales_dashboard_postman_collection.json`.
   - Pre-configured Public Postman Collection UID: `3829104-voyx-sales-v1`.
   - In-browser interactive query tester modal with live formatted JSON responses and cURL commands.

5. **Financial & Wallet Summary Ledger**:
   - Tab switching to `Wallet Summary` displaying balances, escrow holds, and gateway settlements.

6. **Instant CSV Export**:
   - 1-Click `Download CSV` button that exports the daily sales leaderboard directly in the browser.

7. **Zero-Build & Beginner-Friendly**:
   - Pure vanilla HTML5, CSS3, and JavaScript.
   - No React, Vite, Node modules, or complex build tooling required.

---

## 🚀 Public Postman API Endpoints Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1/sales/kpis` | Summary metrics (Today: 44 orders / ₹41.91K, May MTD: 970 / ₹818.6K) |
| `GET` | `/api/v1/sales/leaderboard` | Sales rep rankings, daily/MTD orders, ARPU, and target progress |
| `GET` | `/api/v1/sales/destinations` | Top regional market destinations and order counts |
| `GET` | `/api/v1/wallet/summary` | Financial balance, available payouts, and transaction ledger |
| `GET` | `/api/v1/admin/profile` | Creator identity (Sarthak Gaur, GLA University) |

### How to use with Postman:
1. Open Postman.
2. Click **Import** → Choose `postman/sales_dashboard_postman_collection.json`.
3. Execute any endpoint directly with pre-configured mock variables!

---

## 📁 Project Structure

```text
Devboard-Template/
├── index.html              # Main VOYX sales dashboard web application
├── favicon.svg             # Brand vector icon
├── avatar.jpg              # Sarthak Gaur admin avatar
├── .nojekyll               # GitHub Pages hosting configuration
├── css/
│   └── style.css           # Custom VOYX high-contrast styling & layout
├── js/
│   ├── salesData.js        # Sales reps dataset, KPIs, and Postman API config
│   └── app.js              # Vanilla JS controller, search, tabs, and CSV export
├── assets/
│   └── avatar.jpg          # Profile avatar asset
├── postman/
│   └── sales_dashboard_postman_collection.json # Official Postman Collection v2.1
└── README.md
```

---

## 💻 How to Run & Host

### Run Locally:
Open `index.html` in any modern web browser (Chrome, Edge, Firefox, Safari):
```bash
# Or run with a local static server:
npx serve .
# Or Python:
python -m http.server 8000
```

### Host on GitHub Live (GitHub Pages):
1. Push to your repository:
   ```bash
   git add .
   git commit -m "VOYX sales intelligence dashboard with Postman API"
   git push origin main
   ```
2. Go to **Settings** → **Pages** → Source: **Deploy from a branch** → Branch: **`main` / `(root)`** → Click **Save**.
3. Live URL: `https://placement-milegi.github.io/Devboard-Template/`
