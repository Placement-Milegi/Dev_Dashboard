/**
 * VOYX Sales Intelligence Dashboard - Dataset & Public Postman API
 * Author: Sarthak Gaur (GLA University | GitHub: Placement-Milegi)
 * Public Postman ID: 3829104-voyx-sales-v1
 */

const POSTMAN_CONFIG = {
  collectionId: "3829104-voyx-sales-v1",
  mockServerUrl: "http://127.0.0.1:8000/api/analytics/sales-by-date?date=2026-05-25",
  apiBaseUrl: "http://127.0.0.1:8000",
  activeDate: "2026-05-25",
  status: "Active (REST API Live)"
};

// Creator / Admin Profile
const ADMIN_PROFILE = {
  name: "Sarthak Gaur",
  role: "Sales Systems Admin & Developer",
  university: "GLA University, Mathura",
  department: "CSE (AIML)",
  batch: "2024–2028",
  github: "https://github.com/Placement-Milegi",
  avatarUrl: "assets/avatar.jpg"
};

// Core KPI Summaries for Date 2026-05-25 (Supports INR and USD)
const SALES_METRICS = {
  activeDate: "2026-05-25",
  today: {
    orders: 44,
    revenueINR: 41910,
    revenueUSD: 504.90,
    growth: "+18.4%"
  },
  mayMTD: {
    orders: 970,
    revenueINR: 818600,
    revenueUSD: 9862.65,
    growth: "+24.8%"
  },
  prevMonthSameDay: {
    orders: 673,
    revenueINR: 479500,
    revenueUSD: 5777.10,
    growth: "+12.1%"
  },
  prevMonthTotal: {
    orders: 673,
    revenueINR: 479500,
    revenueUSD: 5777.10,
    growth: "+8.5%"
  }
};

// Daily Sales Representatives Leaderboard
const SALES_REPS_DATA = [
  {
    rank: 1,
    name: "Faizan",
    dayOrders: 10,
    dayRevenueINR: 12530,
    mtdOrders: 267,
    mtdRevenueINR: 218500,
    arpuINR: 818,
    targetOrders: 200,
    targetPercent: 134,
    prevMonthOrders: 162,
    status: "Top Performer"
  },
  {
    rank: 2,
    name: "Prabhat",
    dayOrders: 6,
    dayRevenueINR: 4570,
    mtdOrders: 152,
    mtdRevenueINR: 126500,
    arpuINR: 832,
    targetOrders: 200,
    targetPercent: 76,
    prevMonthOrders: 80,
    status: "On Track"
  },
  {
    rank: 3,
    name: "Bhageshri",
    dayOrders: 9,
    dayRevenueINR: 6860,
    mtdOrders: 135,
    mtdRevenueINR: 109800,
    arpuINR: 813,
    targetOrders: 200,
    targetPercent: 68,
    prevMonthOrders: 111,
    status: "Consistent"
  },
  {
    rank: 4,
    name: "Talha",
    dayOrders: 6,
    dayRevenueINR: 5250,
    mtdOrders: 130,
    mtdRevenueINR: 121200,
    arpuINR: 933,
    targetOrders: 200,
    targetPercent: 65,
    prevMonthOrders: 108,
    status: "High ARPU"
  },
  {
    rank: 5,
    name: "Sanika",
    dayOrders: 4,
    dayRevenueINR: 2780,
    mtdOrders: 128,
    mtdRevenueINR: 103100,
    arpuINR: 806,
    targetOrders: 200,
    targetPercent: 64,
    prevMonthOrders: 56,
    status: "Steady"
  },
  {
    rank: 6,
    name: "Nidhi",
    dayOrders: 9,
    dayRevenueINR: 8910,
    mtdOrders: 103,
    mtdRevenueINR: 92200,
    arpuINR: 895,
    targetOrders: 200,
    targetPercent: 52,
    prevMonthOrders: 76,
    status: "Accelerating"
  },
  {
    rank: 7,
    name: "Karishma",
    dayOrders: 0,
    dayRevenueINR: 0,
    mtdOrders: 54,
    mtdRevenueINR: 46310,
    arpuINR: 858,
    targetOrders: 200,
    targetPercent: 27,
    prevMonthOrders: 77,
    status: "Pipeline Building"
  },
  {
    rank: 8,
    name: "Rohan",
    dayOrders: 5,
    dayRevenueINR: 4120,
    mtdOrders: 48,
    mtdRevenueINR: 39800,
    arpuINR: 829,
    targetOrders: 200,
    targetPercent: 24,
    prevMonthOrders: 42,
    status: "Active"
  }
];

// Top Global Destinations & Product Channels
const TOP_DESTINATIONS = [
  { flag: "🇹🇭", name: "Thailand [True]", orders: 328, share: "33.8%" },
  { flag: "🇹🇭", name: "Thailand (Standard)", orders: 268, share: "27.6%" },
  { flag: "🇻🇳", name: "Vietnam", orders: 62, share: "6.4%" },
  { flag: "🇯🇵", name: "Japan", orders: 44, share: "4.5%" },
  { flag: "🇸🇬", name: "Singapore, Malaysia", orders: 40, share: "4.1%" },
  { flag: "🇮🇩", name: "Singapore, Malaysia, Indonesia", orders: 29, share: "3.0%" },
  { flag: "🇬🇧", name: "United Kingdom", orders: 18, share: "1.9%" },
  { flag: "🇺🇸", name: "United States of America", orders: 16, share: "1.6%" },
  { flag: "🇪🇺", name: "Europe Pass", orders: 14, share: "1.4%" },
  { flag: "🇦🇺", name: "Australia & NZ", orders: 11, share: "1.1%" }
];

// Wallet & Financial Overview Data
const WALLET_SUMMARY = {
  accountBalanceINR: "₹1,452,800",
  availablePayoutINR: "₹384,200",
  escrowHoldINR: "₹92,500",
  commissionPaidINR: "₹118,650",
  transactions: [
    { id: "TXN-8841", type: "Commission Payout", rep: "Faizan", amountINR: "₹28,500", date: "2026-05-30", status: "Processed" },
    { id: "TXN-8840", type: "Gateway Settlement", rep: "Razorpay / Stripe", amountINR: "₹184,200", date: "2026-05-29", status: "Settled" },
    { id: "TXN-8839", type: "Commission Payout", rep: "Prabhat", amountINR: "₹14,200", date: "2026-05-28", status: "Processed" },
    { id: "TXN-8838", type: "Commission Payout", rep: "Talha", amountINR: "₹12,800", date: "2026-05-28", status: "Processed" }
  ]
};

// Live REST API Endpoints (FastAPI + SQLite Backend)
const PUBLIC_API_ENDPOINTS = [
  {
    method: "GET",
    endpoint: "/api/analytics/sales-by-date?date=2026-05-25",
    description: "Returns performance telemetry, revenue, and rep rankings for date 2026-05-25",
    sampleResponse: { status: "success", selected_date: "2026-05-25", data: SALES_METRICS }
  },
  {
    method: "GET",
    endpoint: "/api/destinations?active_only=1",
    description: "Returns active travel destinations and regional flag configurations",
    sampleResponse: { status: "success", count: TOP_DESTINATIONS.length, data: TOP_DESTINATIONS }
  },
  {
    method: "GET",
    endpoint: "/api/products?simMode=2&validity=7",
    description: "Returns 7-Day eSIM products with coverage mapping and prices",
    sampleResponse: { status: "success", filter: "simMode=2&validity=7" }
  },
  {
    method: "GET",
    endpoint: "/api/orders?limit=10",
    description: "Returns customer orders joined with user profiles and data plans",
    sampleResponse: { status: "success", count: 10 }
  },
  {
    method: "GET",
    endpoint: "/api/analytics/summary?date=2026-05-25",
    description: "Returns executive KPI summary for date 2026-05-25",
    sampleResponse: { status: "success", selected_date: "2026-05-25", data: SALES_METRICS }
  }
];
