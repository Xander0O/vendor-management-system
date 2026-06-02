/**
 * NexusProcure Pro - Public Ticket Form & Admin Portal Core Engine
 * Manages persisted databases (localStorage v4 namespace), public-ticket submission,
 * direct manager signoffs, B2B quotations, and two-sided vendor portals.
 */

// ==========================================================================
// 1. RELATIONAL DATABASE SEEDING CONFIG (VERSION 4)
// ==========================================================================

const DEFAULT_DEPARTMENTS = [
    { id: "DEP-FOREX", name: "Equity and Forex Department", budgetLimit: 1000000.00, active: true },
    { id: "DEP-SALES", name: "Sales Department", budgetLimit: 1200000.00, active: true },
    { id: "DEP-ANKIT", name: "Ankit Sir Department", budgetLimit: 1500000.00, active: true },
    { id: "DEP-PRANAV", name: "Pranav Sir Department", budgetLimit: 1800000.00, active: true }
];

const DEFAULT_USERS = [
    { username: "admin", password: "SGC-ADMIN-2026", name: "Kshitiz Agarwal", email: "kshitiz.agarwal@sgc.com", departmentId: "ALL", role: "Head Admin" },
    { username: "forex", password: "EQFX-MGR-2026", name: "Equity & Forex Admin", email: "forex.mgr@sgc.com", departmentId: "DEP-FOREX", role: "Department Admin" },
    { username: "sales", password: "SALE-MGR-2026", name: "Sales Admin", email: "sales.mgr@sgc.com", departmentId: "DEP-SALES", role: "Department Admin" },
    { username: "ankit", password: "ANKT-MGR-2026", name: "Ankit Sir Admin", email: "ankit.mgr@sgc.com", departmentId: "DEP-ANKIT", role: "Department Admin" },
    { username: "pranav", password: "PRNV-MGR-2026", name: "Pranav Sir Admin", email: "pranav.mgr@sgc.com", departmentId: "DEP-PRANAV", role: "Department Admin" }
];

const DEFAULT_VENDORS = [
    { id: "v1", name: "Bisleri Mineral Water", category: "Water Supply", status: "Active", email: "bisleri.procure@gmail.com", phone: "+91 98765 00001", gstin: "27AAACB1234A1Z1", payout: "bisleri.pay@okaxis", contactPerson: "Ramesh Chauhan", address: "Plot 14, MIDC Industrial Area, Andheri East", city: "Mumbai", state: "Maharashtra", pan: "AAACB1234A", bankAccount: "91203456001", ifscCode: "HDFC0001234", registeredDate: "2024-01-15" },
    { id: "v2", name: "AquaPure Delivery", category: "Water Supply", status: "Active", email: "aquapure.bulk@gmail.com", phone: "+91 98765 00002", gstin: "27AAACB1234A1Z2", payout: "aquapure.pay@okaxis", contactPerson: "Suresh Menon", address: "B-12, Sector 63, Noida", city: "Noida", state: "Uttar Pradesh", pan: "AAACB1235B", bankAccount: "91203456002", ifscCode: "ICIC0005678", registeredDate: "2024-02-20" },
    { id: "v3", name: "Kinley Water Supplies", category: "Water Supply", status: "Active", email: "kinley.order@gmail.com", phone: "+91 98765 00003", gstin: "27AAACB1234A1Z3", payout: "kinley.pay@okaxis", contactPerson: "Deepak Verma", address: "Unit 7, Coca-Cola Industrial Complex, Whitefield", city: "Bangalore", state: "Karnataka", pan: "AAACB1236C", bankAccount: "91203456003", ifscCode: "SBIN0009012", registeredDate: "2024-03-10" },
    
    { id: "v4", name: "Croma Electronics", category: "Electronics", status: "Active", email: "croma.b2b@gmail.com", phone: "+91 98765 00004", gstin: "27AAACB1234A1Z4", payout: "croma.pay@okaxis", contactPerson: "Anil Kapoor", address: "Infiniti Mall, 1st Floor, Link Road, Malad West", city: "Mumbai", state: "Maharashtra", pan: "AABCC4567D", bankAccount: "91203456004", ifscCode: "UTIB0002345", registeredDate: "2023-11-05" },
    { id: "v5", name: "Reliance Digital", category: "Electronics", status: "Active", email: "reliancedigital.supply@gmail.com", phone: "+91 98765 00005", gstin: "27AAACB1234A1Z5", payout: "reliance.pay@okaxis", contactPerson: "Vikram Joshi", address: "Jio World Centre, BKC", city: "Mumbai", state: "Maharashtra", pan: "AABCR5678E", bankAccount: "91203456005", ifscCode: "HDFC0003456", registeredDate: "2023-08-18" },
    { id: "v6", name: "Abacus IT Systems", category: "Electronics", status: "Active", email: "abacus.hardware@gmail.com", phone: "+91 98765 00006", gstin: "27AAACB1234A1Z6", payout: "abacus.pay@okaxis", contactPerson: "Priya Nair", address: "Tech Park, Hinjewadi Phase 2", city: "Pune", state: "Maharashtra", pan: "AABCA6789F", bankAccount: "91203456006", ifscCode: "ICIC0006789", registeredDate: "2024-01-22" },
    
    { id: "v7", name: "Delhivery Logistics", category: "Logistics", status: "Active", email: "delhivery.corp@gmail.com", phone: "+91 98765 00007", gstin: "27AAACB1234A1Z7", payout: "delhivery.pay@okaxis", contactPerson: "Sahil Barua", address: "Plot 5, Sector 44, Gurgaon", city: "Gurgaon", state: "Haryana", pan: "AABCD7890G", bankAccount: "91203456007", ifscCode: "HDFC0004567", registeredDate: "2023-06-14" },
    { id: "v8", name: "Blue Dart Express", category: "Logistics", status: "Active", email: "bluedart.dispatch@gmail.com", phone: "+91 98765 00008", gstin: "27AAACB1234A1Z8", payout: "bluedart.pay@okaxis", contactPerson: "Rajesh Kumar", address: "Blue Dart Centre, Sahar Airport Road", city: "Mumbai", state: "Maharashtra", pan: "AABCB8901H", bankAccount: "91203456008", ifscCode: "SBIN0001234", registeredDate: "2023-04-25" },
    { id: "v9", name: "DTDC Couriers", category: "Logistics", status: "Active", email: "dtdc.procure@gmail.com", phone: "+91 98765 00009", gstin: "27AAACB1234A1Z9", payout: "dtdc.pay@okaxis", contactPerson: "Subhasish Chakraborty", address: "36, Infantry Road", city: "Bangalore", state: "Karnataka", pan: "AABCD9012I", bankAccount: "91203456009", ifscCode: "CNRB0005678", registeredDate: "2023-09-30" },
    
    { id: "v10", name: "Tata Power", category: "Electricity", status: "Active", email: "tatapower.industrial@gmail.com", phone: "+91 98765 00010", gstin: "27AAACB1234A1Z0", payout: "tatapower.pay@okaxis", contactPerson: "Praveer Sinha", address: "Bombay House, 24 Homi Mody Street, Fort", city: "Mumbai", state: "Maharashtra", pan: "AABCT0123J", bankAccount: "91203456010", ifscCode: "HDFC0005678", registeredDate: "2022-12-01" },
    { id: "v11", name: "Adani Electricity", category: "Electricity", status: "Active", email: "adani.utility@gmail.com", phone: "+91 98765 00011", gstin: "27AAACB1234A1ZA", payout: "adani.pay@okaxis", contactPerson: "Karan Adani", address: "Adani House, Shantigram, Near Vaishno Devi Circle", city: "Ahmedabad", state: "Gujarat", pan: "AABCA1234K", bankAccount: "91203456011", ifscCode: "UTIB0003456", registeredDate: "2023-02-17" },
    { id: "v12", name: "BESCOM", category: "Electricity", status: "Active", email: "bescom.commercial@gmail.com", phone: "+91 98765 00012", gstin: "27AAACB1234A1ZB", payout: "bescom.pay@okaxis", contactPerson: "Mahantesh Bilgi", address: "K.R. Circle, Bangalore", city: "Bangalore", state: "Karnataka", pan: "AABCB2345L", bankAccount: "91203456012", ifscCode: "SBIN0002345", registeredDate: "2023-05-08" },
    
    { id: "v13", name: "Staples India", category: "Office Supplies", status: "Active", email: "staples.bulk@gmail.com", phone: "+91 98765 00013", gstin: "27AAACB1234A1ZC", payout: "staples.pay@okaxis", contactPerson: "Nitin Agarwal", address: "DLF Cyber City, Phase 3", city: "Gurgaon", state: "Haryana", pan: "AABCS3456M", bankAccount: "91203456013", ifscCode: "ICIC0007890", registeredDate: "2024-04-12" },
    { id: "v14", name: "Oddy Stationery", category: "Office Supplies", status: "Active", email: "oddy.sales@gmail.com", phone: "+91 98765 00014", gstin: "27AAACB1234A1ZD", payout: "oddy.pay@okaxis", contactPerson: "Manish Gupta", address: "A-1/5, GIDC Industrial Estate, Vapi", city: "Vapi", state: "Gujarat", pan: "AABCO4567N", bankAccount: "91203456014", ifscCode: "HDFC0006789", registeredDate: "2024-05-03" },
    { id: "v15", name: "Sitaram Stationers", category: "Office Supplies", status: "Active", email: "sitaram.stationery@gmail.com", phone: "+91 98765 00015", gstin: "27AAACB1234A1ZE", payout: "sitaram.pay@okaxis", contactPerson: "Sitaram Jain", address: "42, Chandni Chowk", city: "New Delhi", state: "Delhi", pan: "AABCS5678O", bankAccount: "91203456015", ifscCode: "PUNB0001234", registeredDate: "2023-07-20" },
    
    { id: "v16", name: "Sodexo Celebration Catering", category: "Occasionals", status: "Active", email: "sodexo.catering@gmail.com", phone: "+91 98765 00016", gstin: "27AAACB1234A1ZF", payout: "sodexo.pay@okaxis", contactPerson: "Denis Machuel", address: "Tower B, DLF Infinity, DLF Phase 2", city: "Gurgaon", state: "Haryana", pan: "AABCS6789P", bankAccount: "91203456016", ifscCode: "CITI0000001", registeredDate: "2023-10-11" },
    { id: "v17", name: "Ferns N Petals", category: "Occasionals", status: "Active", email: "fernsnpetals.corp@gmail.com", phone: "+91 98765 00017", gstin: "27AAACB1234A1ZG", payout: "fernsnpetals.pay@okaxis", contactPerson: "Vikaas Gutgutia", address: "A-130, Sector 2, Noida", city: "Noida", state: "Uttar Pradesh", pan: "AABCF7890Q", bankAccount: "91203456017", ifscCode: "HDFC0007890", registeredDate: "2024-02-14" },
    { id: "v18", name: "Taj Banquets", category: "Occasionals", status: "Active", email: "tajbanquets.events@gmail.com", phone: "+91 98765 00018", gstin: "27AAACB1234A1ZH", payout: "tajbanquets.pay@okaxis", contactPerson: "Puneet Chhatwal", address: "Apollo Bunder, Colaba", city: "Mumbai", state: "Maharashtra", pan: "AABCT8901R", bankAccount: "91203456018", ifscCode: "ICIC0008901", registeredDate: "2023-03-28" },
    
    { id: "v19", name: "Urban Company Maintenance", category: "Others", status: "Active", email: "urbancompany.facility@gmail.com", phone: "+91 98765 00019", gstin: "27AAACB1234A1ZI", payout: "urbancompany.pay@okaxis", contactPerson: "Abhiraj Bhal", address: "Plot 62, Sector 44, Gurgaon", city: "Gurgaon", state: "Haryana", pan: "AABCU9012S", bankAccount: "91203456019", ifscCode: "HDFC0008901", registeredDate: "2024-06-01" },
    { id: "v20", name: "Local Supplier", category: "Others", status: "Active", email: "localsupplier.procure@gmail.com", phone: "+91 98765 00020", gstin: "27AAACB1234A1ZJ", payout: "localsupplier.pay@okaxis", contactPerson: "Ravi Prasad", address: "Shop 15, Main Market, Connaught Place", city: "New Delhi", state: "Delhi", pan: "AABCL0123T", bankAccount: "91203456020", ifscCode: "SBIN0003456", registeredDate: "2024-03-05" },
    { id: "v21", name: "General Retailer", category: "Others", status: "Active", email: "generalretailer.order@gmail.com", phone: "+91 98765 00021", gstin: "27AAACB1234A1ZK", payout: "generalretailer.pay@okaxis", contactPerson: "Manoj Tiwari", address: "12, MG Road, Camp", city: "Pune", state: "Maharashtra", pan: "AABCG1234U", bankAccount: "91203456021", ifscCode: "CNRB0006789", registeredDate: "2024-01-30" }
];

const DEFAULT_BILLS = [
    {
        id: "TKT-482019",
        billNumber: "TKT-482019",
        employeeName: "Rahul Sharma",
        departmentId: "DEP-SALES",
        category: "Electronics",
        vendorName: "Croma Electronics",
        vendorEmail: "croma.b2b@gmail.com",
        vendorPhone: "+91 98765 00004",
        vendorGstin: "27AAACB1234A1Z4",
        vendorPayout: "croma.pay@okaxis",
        amount: 175000.00,
        totalBillAmount: null,
        matchingOrderRef: "Electronics (Rahul Sharma)",
        status: "Paid",
        description: "Requisition Particulars:\n• Dell Latitude Laptop (Qty: 2)\n• Logitech Wireless Mouse (Qty: 2)\n• USB-C Hub (Qty: 2)",
        items: [
            { name: "Dell Latitude Laptop", quantity: 2 },
            { name: "Logitech Wireless Mouse", quantity: 2 },
            { name: "USB-C Hub", quantity: 2 }
        ],
        attachedFile: "dell_purchase_receipt.pdf",
        createdAt: "2026-05-28",
        history: [
            { step: "Ticket Filed", user: "Rahul Sharma", time: "2026-05-28 10:15", desc: "Public request filed under Category \"Electronics\"." },
            { step: "PO Approved & Dispatched", user: "Sales Admin", time: "2026-05-28 11:30", desc: "Approved purchase order details confirmed and registered for Croma Electronics." }
        ]
    },
    {
        id: "TKT-710492",
        billNumber: "TKT-710492",
        employeeName: "Concerned Person (Forex)",
        departmentId: "DEP-FOREX",
        category: "Water Supply",
        vendorName: "Bisleri Mineral Water",
        vendorEmail: "bisleri.procure@gmail.com",
        vendorPhone: "+91 98765 00001",
        vendorGstin: "27AAACB1234A1Z1",
        vendorPayout: "bisleri.pay@okaxis",
        amount: 4500.00,
        totalBillAmount: null,
        matchingOrderRef: "Water Supply (Concerned Person (Forex))",
        status: "Paid",
        description: "Requisition Particulars:\n• Bisleri 20L Water Jars (Qty: 15)",
        items: [
            { name: "Bisleri 20L Water Jars", quantity: 15 }
        ],
        attachedFile: "bisleri_bulk_invoice.pdf",
        createdAt: "2026-05-29",
        history: [
            { step: "Ticket Filed", user: "Concerned Person (Forex)", time: "2026-05-29 09:00", desc: "Public request filed under Category \"Water Supply\"." },
            { step: "PO Approved & Dispatched", user: "Forex Admin", time: "2026-05-29 09:45", desc: "Approved purchase order details confirmed and registered for Bisleri Mineral Water." }
        ]
    },
    {
        id: "TKT-194028",
        billNumber: "TKT-194028",
        employeeName: "Ankit Sharma",
        departmentId: "DEP-ANKIT",
        category: "Office Supplies",
        vendorName: "Staples India",
        vendorEmail: "staples.bulk@gmail.com",
        vendorPhone: "+91 98765 00013",
        vendorGstin: "27AAACB1234A1ZC",
        vendorPayout: "staples.pay@okaxis",
        amount: 8500.00,
        totalBillAmount: null,
        matchingOrderRef: "Office Supplies (Ankit Sharma)",
        status: "Paid",
        description: "Requisition Particulars:\n• A4 Printing Paper Reams (Qty: 10)\n• Whiteboard Markers Pack (Qty: 5)\n• Sticky Notes (Qty: 20)",
        items: [
            { name: "A4 Printing Paper Reams", quantity: 10 },
            { name: "Whiteboard Markers Pack", quantity: 5 },
            { name: "Sticky Notes", quantity: 20 }
        ],
        attachedFile: "stationery_quote.pdf",
        createdAt: "2026-05-30",
        history: [
            { step: "Ticket Filed", user: "Ankit Sharma", time: "2026-05-30 08:30", desc: "Public request filed under Category \"Office Supplies\"." },
            { step: "PO Approved & Dispatched", user: "Ankit Sir Admin", time: "2026-05-30 09:15", desc: "Approved purchase order details confirmed and registered for Staples India." }
        ]
    },
    {
        id: "TKT-829104",
        billNumber: "TKT-829104",
        employeeName: "Rahul Sharma",
        departmentId: "DEP-PRANAV",
        category: "Water Supply",
        vendorName: "",
        amount: 0.00,
        totalBillAmount: null,
        matchingOrderRef: "Water Supply (Rahul Sharma)",
        status: "Pending Department Admin Review",
        description: "Office drinking water supply request.\n\nItems Requested:\n• AquaPure Water Jars (Qty: 10)",
        items: [
            { name: "AquaPure Water Jars", quantity: 10 }
        ],
        attachedFile: "water_supply_request.pdf",
        createdAt: "2026-05-30",
        history: [
            { step: "Ticket Filed", user: "Rahul Sharma", time: "2026-05-30 11:20", desc: "Public request filed under Category \"Water Supply\"." }
        ]
    }
];

const DEFAULT_OUTBOX = [];

const DEFAULT_QUOTATIONS = [];

// Helper to get or initialize state in LocalStorage (v5)
function getDbState(key, fallback) {
    const data = localStorage.getItem(`sgc_procure_v5_${key}`);
    if (data) {
        return JSON.parse(data);
    }
    localStorage.setItem(`sgc_procure_v5_${key}`, JSON.stringify(fallback));
    return fallback;
}

function setDbState(key, value) {
    localStorage.setItem(`sgc_procure_v5_${key}`, JSON.stringify(value));
}

// Relational database cached arrays
if (!localStorage.getItem("sgc_procure_v5_fresh_reset_v25")) {
    localStorage.removeItem("sgc_procure_v5_bills");
    localStorage.removeItem("sgc_procure_v5_departments");
    localStorage.removeItem("sgc_procure_v5_quotations");
    localStorage.removeItem("sgc_procure_v5_users");
    localStorage.removeItem("sgc_procure_v5_vendors");
    localStorage.removeItem("sgc_procure_v5_outbox");
    sessionStorage.removeItem("sgc_v5_session");
    localStorage.setItem("sgc_procure_v5_fresh_reset_v25", "true");
}
let departments = getDbState("departments", DEFAULT_DEPARTMENTS);
let users = getDbState("users", DEFAULT_USERS).filter(u => u.role !== "Vendor");
let vendors = getDbState("vendors", DEFAULT_VENDORS);
let bills = getDbState("bills", DEFAULT_BILLS);
let quotations = getDbState("quotations", DEFAULT_QUOTATIONS);
let outbox = getDbState("outbox", DEFAULT_OUTBOX);

// Bulletproof self-healing checks to seed fallback arrays if storage values are ever parsed as empty
if (!vendors || vendors.length === 0) {
    vendors = DEFAULT_VENDORS;
    setDbState("vendors", vendors);
}
if (!bills || bills.length === 0) {
    bills = DEFAULT_BILLS;
    setDbState("bills", bills);
}
if (!outbox || outbox.length === 0) {
    outbox = DEFAULT_OUTBOX;
    setDbState("outbox", outbox);
}

// Force purge vendor accounts from users array in storage
setDbState("users", users);

// Self-healing check to merge missing DEFAULT_USERS/DEFAULT_DEPARTMENTS/DEFAULT_VENDORS into localStorage
let dbRepaired = false;
DEFAULT_USERS.forEach(u => {
    const existing = users.find(x => x.username.toLowerCase() === u.username.toLowerCase());
    if (!existing) {
        users.push(u);
        dbRepaired = true;
    } else {
        // Force update the Head Admin name and email to Kshitiz Agarwal if they were previously Carol
        if (u.username === "admin" && existing.name !== "Kshitiz Agarwal") {
            existing.name = "Kshitiz Agarwal";
            existing.email = "kshitiz.agarwal@sgc.com";
            dbRepaired = true;
        }
    }
});
if (dbRepaired) setDbState("users", users);

DEFAULT_DEPARTMENTS.forEach(d => {
    if (!departments.some(x => x.id === d.id)) {
        departments.push(d);
        setDbState("departments", departments);
    }
});

DEFAULT_VENDORS.forEach(v => {
    const existing = vendors.find(x => x.id === v.id);
    if (!existing) {
        vendors.push(v);
        setDbState("vendors", vendors);
    } else {
        // Force update email address, phone numbers, GSTIN, and payout for direct dispatches
        if (existing.email !== v.email || !existing.phone || !existing.gstin || !existing.payout) {
            existing.email = v.email;
            existing.phone = v.phone || "+91 98765 00001";
            existing.gstin = v.gstin || "27AAACB1234A1Z1";
            existing.payout = v.payout || `${v.name.toLowerCase().replace(/[^a-z0-9]/g, "")}@okaxis`;
            setDbState("vendors", vendors);
        }
    }
});

// Session details
let currentUser = null;
let pendingRedirectScreen = null;
let attachedFileName = "";
let attachedFileDataUrl = ""; // Holds base64 upload content
let selectedCategoryFilter = null; // Dashboard click filter
let isPwaOffline = false; // Offline toggler state
let offlineSyncQueue = []; // Offline queue = "";
let currentDashboardDeptFilter = "ALL"; // Head Admin department view filter

// ==========================================================================
// 2. SESSION CONTROL AND BOOTSTRAPING
// ==========================================================================

function bootstrapApp() {
    // Statically initialize public requisition form fields and a default item row
    initPublicTicketForm();

    // 1. Session Validator
    const activeSession = sessionStorage.getItem("sgc_v5_session");
    if (activeSession) {
        currentUser = JSON.parse(activeSession);
        loginSuccess();
    } else {
        logout();
    }

    setupEventListeners();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrapApp);
} else {
    bootstrapApp();
}

function loginWithCredentials(username, password) {
    const userClean = username.trim().toLowerCase();
    const passClean = password.trim();
    const user = users.find(u => u.username.toLowerCase() === userClean && u.password === passClean);
    if (user) {
        currentUser = user;
        sessionStorage.setItem("sgc_v5_session", JSON.stringify(user));
        loginSuccess();
        showToast(`Authenticated! Welcome back, ${user.name}`);
    } else {
        // Check if username exists but password is wrong
        const userExists = users.find(u => u.username.toLowerCase() === userClean);
        if (userExists) {
            showToast("Access Denied: Incorrect password. Please try again.");
        } else {
            showToast("Access Denied: Username not found. Please check your credentials.");
        }
    }
}

// Backward-compatible wrapper
function loginWithAccessCode(accessCode) {
    const codeClean = accessCode.trim().toUpperCase();
    const user = users.find(u => u.password.toUpperCase() === codeClean);
    if (user) {
        currentUser = user;
        sessionStorage.setItem("sgc_v5_session", JSON.stringify(user));
        loginSuccess();
        showToast(`Authenticated! Welcome back, ${user.name}`);
    } else {
        showToast("Access Denied: Invalid credentials.");
    }
}

function loginSuccess() {
    document.body.classList.remove("logged-out");
    
    // Inject role class on body
    const parsedRole = `role-${currentUser.role.toLowerCase().replace(" ", "-")}`;
    document.body.className = parsedRole;

    updateSessionUi();
    
    // Auto switch screen or handle redirect
    if (pendingRedirectScreen) {
        const dest = pendingRedirectScreen;
        pendingRedirectScreen = null;
        switchScreen(dest);
    } else {
        switchScreen("dashboard");
    }
}

function logout() {
    currentUser = null;
    sessionStorage.removeItem("sgc_v5_session");
    document.body.className = "role-guest";
    pendingRedirectScreen = null;
    
    // Re-initialize dropdown selections on public form
    initPublicTicketForm();
    updateSessionUi();
    showToast("Signed out successfully. Session securely closed.");
    switchScreen("public-hub");
}

function updateSessionUi() {
    const badge = document.getElementById("active-role-badge");
    const avatar = document.getElementById("user-avatar");
    const nameEl = document.getElementById("user-display-name");
    const deptEl = document.getElementById("user-display-dept");
    const btnSignIn = document.getElementById("btn-sign-in");
    const btnSignOut = document.getElementById("btn-sign-out");

    const navPublic = document.getElementById("nav-public-hub");
    const navDashboard = document.getElementById("nav-dashboard");
    const navInbox = document.getElementById("nav-inbox");
    const navVendors = document.getElementById("nav-vendors");
    const navSettings = document.getElementById("nav-settings");

    if (!currentUser) {
        if (badge) badge.innerText = "Guest";
        if (avatar) avatar.innerText = "G";
        if (nameEl) nameEl.innerText = "Public Guest";
        if (deptEl) deptEl.innerText = "Requisition Filing Portal";
        if (btnSignIn) btnSignIn.style.display = "inline-block";
        if (btnSignOut) btnSignOut.style.display = "none";
        
        const pwaWidget = document.querySelector(".pwa-network-widget");
        if (pwaWidget) pwaWidget.style.display = "none";

        // Guest visibility: Public form only
        if (navPublic) navPublic.style.display = "flex";
        if (navDashboard) navDashboard.style.display = "none";
        if (navInbox) navInbox.style.display = "none";
        if (navVendors) navVendors.style.display = "none";
        if (navSettings) navSettings.style.display = "none";
    } else {
        if (badge) badge.innerText = currentUser.role;
        if (nameEl) nameEl.innerText = currentUser.name;

        if (currentUser.role === "Head Admin") {
            if (deptEl) deptEl.innerText = "Master Control Panel";
            if (avatar) avatar.innerText = "KA";

            // Head Admin visibility: all screens except manager review inbox (pure watcher)
            if (navPublic) navPublic.style.display = "flex";
            if (navDashboard) navDashboard.style.display = "flex";
            if (navInbox) navInbox.style.display = "none";
            if (navVendors) navVendors.style.display = "flex";
            if (navSettings) navSettings.style.display = "flex";
        } else {
            const dObj = departments.find(d => d.id === currentUser.departmentId);
            if (deptEl) deptEl.innerText = dObj ? dObj.name.replace(" Department", "") : currentUser.departmentId;
            if (avatar) avatar.innerText = "DA";

            // Manager visibility: Public form, dashboard, inbox, vendors directory, NO settings
            if (navPublic) navPublic.style.display = "flex";
            if (navDashboard) navDashboard.style.display = "flex";
            if (navInbox) navInbox.style.display = "flex";
            if (navVendors) navVendors.style.display = "flex";
            if (navSettings) navSettings.style.display = "none";
        }

        if (btnSignIn) btnSignIn.style.display = "none";
        if (btnSignOut) btnSignOut.style.display = "inline-block";

        const pwaWidget = document.querySelector(".pwa-network-widget");
        if (pwaWidget) {
            pwaWidget.style.display = currentUser.role === "Head Admin" ? "flex" : "none";
        }
    }

    // Show/hide Excel download buttons based on login
    const btnExcelDashboard = document.getElementById("btn-download-excel");
    const btnExcelInbox = document.getElementById("btn-download-excel-inbox");
    if (currentUser) {
        if (btnExcelDashboard) btnExcelDashboard.style.display = "flex";
        if (btnExcelInbox) btnExcelInbox.style.display = "inline-flex";
    } else {
        if (btnExcelDashboard) btnExcelDashboard.style.display = "none";
        if (btnExcelInbox) btnExcelInbox.style.display = "none";
    }

    updateInboxCountBadge();
}

function updateInboxCountBadge() {
    const badge = document.getElementById("inbox-count-badge");
    let count = 0;

    if (currentUser) {
        if (currentUser.role === "Department Admin") {
            count = bills.filter(b => b.departmentId === currentUser.departmentId && b.status === "Pending Department Admin Review").length;
        } else if (currentUser.role === "Head Admin") {
            count = 0;
        }
    }

    if (badge) {
        badge.innerText = count;
        badge.style.display = count > 0 ? "inline-block" : "none";
    }
}

// ==========================================================================
// 3. NAVIGATION ROUTER
// ==========================================================================

function switchScreen(screenId) {
    if (!currentUser && ["dashboard", "inbox", "vendors", "settings"].includes(screenId)) {
        pendingRedirectScreen = screenId;
        showToast("Access Restricted: Please sign in to access this screen.");
        const alertEl = document.getElementById("login-restricted-alert");
        if (alertEl) alertEl.classList.remove("hidden");
        switchScreen("login");
        return;
    }

    if (currentUser) {
        if (screenId === "settings" && currentUser.role !== "Head Admin") {
            showToast("Access Denied: Settings panel restricted to Head Admin.");
            return;
        }
        if (screenId === "inbox" && currentUser.role === "Head Admin") {
            showToast("Access Denied: Requisition review inbox is restricted to Department heads.");
            return;
        }
    }

    if (screenId !== "login") {
        const alertEl = document.getElementById("login-restricted-alert");
        if (alertEl) alertEl.classList.add("hidden");
    }

    document.querySelectorAll(".nav-item").forEach(btn => {
        if (btn.dataset.screen === screenId) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });

    document.querySelectorAll(".screen-view").forEach(view => {
        if (view.id === `screen-${screenId}`) {
            view.classList.add("active");
        } else {
            view.classList.remove("active");
        }
    });

    // Auto-populate default item row if empty when switching to the public form screen
    if (screenId === "public-hub") {
        const container = document.getElementById("public-ticket-items-container");
        if (container && container.children.length === 0) {
            initPublicTicketForm();
        }
    }

    renderCurrentScreen();
}
function renderZapierSettings() {
    const deptsList = ["DEP-FOREX", "DEP-SALES", "DEP-ANKIT", "DEP-PRANAV"];
    deptsList.forEach(deptId => {
        const embedInput = document.getElementById(`sheet-embed-${deptId}`);
        const webhookInput = document.getElementById(`sheet-webhook-${deptId}`);
        if (embedInput) {
            embedInput.value = localStorage.getItem(`sgc_procure_v5_sheet_embed_${deptId}`) || "";
        }
        if (webhookInput) {
            webhookInput.value = localStorage.getItem(`sgc_procure_v5_sheet_webhook_${deptId}`) || "";
        }
    });

    const gmailInput = document.getElementById("gmail-webhook-url");
    if (gmailInput) {
        gmailInput.value = localStorage.getItem("sgc_procure_v5_gmail_webhook") || "";
    }

    const emailJsServiceInput = document.getElementById("emailjs-service-id");
    const emailJsTemplateInput = document.getElementById("emailjs-template-id");
    const emailJsPublicKeyInput = document.getElementById("emailjs-public-key");
    if (emailJsServiceInput) {
        emailJsServiceInput.value = localStorage.getItem("sgc_procure_v5_emailjs_service_id") || "";
    }
    if (emailJsTemplateInput) {
        emailJsTemplateInput.value = localStorage.getItem("sgc_procure_v5_emailjs_template_id") || "";
    }
    if (emailJsPublicKeyInput) {
        emailJsPublicKeyInput.value = localStorage.getItem("sgc_procure_v5_emailjs_public_key") || "";
    }
}

function saveZapierWebhook() {
    const deptsList = ["DEP-FOREX", "DEP-SALES", "DEP-ANKIT", "DEP-PRANAV"];
    deptsList.forEach(deptId => {
        const embedInput = document.getElementById(`sheet-embed-${deptId}`);
        const webhookInput = document.getElementById(`sheet-webhook-${deptId}`);
        if (embedInput) {
            localStorage.setItem(`sgc_procure_v5_sheet_embed_${deptId}`, embedInput.value.trim());
        }
        if (webhookInput) {
            localStorage.setItem(`sgc_procure_v5_sheet_webhook_${deptId}`, webhookInput.value.trim());
        }
    });

    const gmailInput = document.getElementById("gmail-webhook-url");
    if (gmailInput) {
        localStorage.setItem("sgc_procure_v5_gmail_webhook", gmailInput.value.trim());
    }

    const emailJsServiceInput = document.getElementById("emailjs-service-id");
    const emailJsTemplateInput = document.getElementById("emailjs-template-id");
    const emailJsPublicKeyInput = document.getElementById("emailjs-public-key");
    if (emailJsServiceInput) {
        localStorage.setItem("sgc_procure_v5_emailjs_service_id", emailJsServiceInput.value.trim());
    }
    if (emailJsTemplateInput) {
        localStorage.setItem("sgc_procure_v5_emailjs_template_id", emailJsTemplateInput.value.trim());
    }
    if (emailJsPublicKeyInput) {
        localStorage.setItem("sgc_procure_v5_emailjs_public_key", emailJsPublicKeyInput.value.trim());
    }

    showToast("Success! Google Sheets, Webhook, and Email configurations saved.");
}

function testZapierWebhook() {
    // Determine the active or first department webhook to test
    const deptId = currentDashboardDeptFilter === "ALL" ? "DEP-SALES" : currentDashboardDeptFilter;
    const webhookUrl = localStorage.getItem(`sgc_procure_v5_sheet_webhook_${deptId}`);
    
    if (!webhookUrl || !webhookUrl.startsWith("http")) {
        showToast(`Error: Please input a valid webhook URL for ${deptId} under integration settings first.`);
        return;
    }
    
    const testPayload = {
        ticket_id: "TKT-TEST-99",
        vendor_name: "Croma Electronics",
        vendor_email: "croma.b2b@gmail.com",
        vendor_phone: "+91 98765 00004",
        vendor_gstin: "27AAACB1234A1Z4",
        vendor_payout: "croma.pay@okaxis",
        description: "Live spreadsheet connection verification from SGC integration panel.",
        department: deptId,
        employee: "Kshitiz Agarwal (Test)",
        category: "Electronics",
        amount: 2500,
        status: "Paid",
        timestamp: new Date().toISOString().replace("T", " ").substring(0, 16)
    };

    fetch(webhookUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(testPayload)
    })
    .then(() => {
        showToast(`Test payload dispatched to ${deptId} webhook! Inspect your Google Sheet.`);
    })
    .catch(err => {
        showToast("Webhook Dispatch Error. See console logs.");
        console.error(err);
    });
}

let isSpreadsheetVisible = false;

function toggleSpreadsheetView() {
    isSpreadsheetVisible = !isSpreadsheetVisible;
    const body = document.getElementById("dashboard-sheet-body");
    const btn = document.getElementById("btn-toggle-sheet");
    if (body) {
        body.style.display = isSpreadsheetVisible ? "block" : "none";
    }
    if (btn) {
        btn.innerText = isSpreadsheetVisible ? "🙈 Hide Live Spreadsheet View" : "👁 Toggle Live Spreadsheet View";
        if (isSpreadsheetVisible) {
            btn.style.background = "rgba(239,68,68,0.1)";
            btn.style.color = "#fca5a5";
            btn.style.borderColor = "rgba(239,68,68,0.3)";
        } else {
            btn.style.background = "rgba(52,211,153,0.1)";
            btn.style.color = "var(--accent-emerald)";
            btn.style.borderColor = "rgba(52,211,153,0.3)";
        }
    }
    if (isSpreadsheetVisible) {
        renderLiveSpreadsheet();
    }
}

function renderLiveSpreadsheet() {
    const container = document.getElementById("dashboard-sheet-frame-container");
    const titleEl = document.getElementById("dashboard-sheet-title");
    if (!container) return;

    const isMaster = currentUser.role === "Head Admin";
    let deptId = isMaster ? (currentDashboardDeptFilter === "ALL" ? "DEP-SALES" : currentDashboardDeptFilter) : currentUser.departmentId;
    
    const dObj = departments.find(d => d.id === deptId);
    const deptName = dObj ? dObj.name : deptId;
    if (titleEl) {
        titleEl.innerText = `Live Spreadsheet Portal: ${deptName}`;
    }

    const embedUrl = localStorage.getItem(`sgc_procure_v5_sheet_embed_${deptId}`);

    if (!embedUrl || !embedUrl.startsWith("http")) {
        container.innerHTML = `
            <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100%; padding:2rem; text-align:center; color:var(--text-secondary); background:rgba(0,0,0,0.25);">
                <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="var(--accent-purple)" stroke-width="1.5" style="margin-bottom:1rem;">
                    <rect x="3" y="3" width="18" height="18" rx="2" stroke-width="2"/>
                    <line x1="9" y1="3" x2="9" y2="21"/>
                    <line x1="15" y1="3" x2="15" y2="21"/>
                    <line x1="3" y1="9" x2="21" y2="9"/>
                    <line x1="3" y1="15" x2="21" y2="15"/>
                </svg>
                <h4 style="color:#fff; font-size:1rem; margin-bottom:0.5rem; font-family:'Outfit',sans-serif;">Google Sheet Integration Required</h4>
                <p style="font-size:0.8rem; max-width:340px; margin-bottom:1.25rem; line-height:1.4;">The active department <strong>(${deptId})</strong> does not have an online spreadsheet configured yet.</p>
                <button class="btn btn-primary btn-sm" onclick="switchScreen('settings')" style="font-size:0.75rem; padding:0.4rem 0.8rem;">Configure Google Sheet URL</button>
            </div>
        `;
        return;
    }

    // Embed the live Google Sheet in the iframe
    container.innerHTML = `
        <iframe src="${embedUrl}" style="width:100%; height:100%; border:none; background:#ffffff;" allowfullscreen></iframe>
    `;
}

function renderCurrentScreen() {
    const active = document.querySelector(".screen-view.active");
    if (!active) return;

    if (active.id === "screen-dashboard") {
        renderDashboard();
    } else if (active.id === "screen-inbox") {
        renderInboxQueue();
    } else if (active.id === "screen-settings") {
        renderUserSettings();
        renderDeptsSettings();
    } else if (active.id === "screen-vendors") {
        renderVendorsScreen();
    }
}

function renderVendorsScreen() {
    // Force a fresh direct sync from LocalStorage Vendors table database
    vendors = getDbState("vendors", DEFAULT_VENDORS);

    const body = document.getElementById("vendors-table-body");
    const badge = document.getElementById("vendors-list-count-badge");
    if (!body) return;
    body.innerHTML = "";
    
    if (badge) {
        badge.innerText = vendors.length;
    }

    vendors.forEach(v => {
        const tr = document.createElement("tr");
        tr.className = "animate-fade-in vendor-row";
        tr.innerHTML = `
            <td><strong>${v.name}</strong><br><span style="font-size:0.65rem; color:var(--text-muted);">${v.contactPerson || '\u2014'}</span></td>
            <td><span class="role-badge" style="background:rgba(255,255,255,0.05); padding:0.25rem 0.5rem; font-size:0.7rem; box-shadow:none; color:#fff; text-transform:none;">${v.category}</span></td>
            <td><code>${v.phone || '\u2014'}</code></td>
            <td><code>${v.email}</code></td>
            <td><code>${v.gstin || '\u2014'}</code></td>
            <td><code>${v.payout || '\u2014'}</code></td>
            <td style="text-align:right;">
                <button class="btn btn-secondary btn-sm" onclick="viewVendorDetails('${v.id}')" style="padding:0.25rem 0.5rem; font-size:0.7rem; margin-right:0.25rem; background:rgba(52,211,153,0.1); border-color:rgba(52,211,153,0.3); color:var(--accent-emerald);">View</button>
                <button class="btn btn-secondary btn-sm" onclick="openEditVendorModal('${v.id}')" style="padding:0.25rem 0.5rem; font-size:0.7rem; margin-right:0.25rem;">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="handleDeleteVendor('${v.id}')" style="padding:0.25rem 0.5rem; font-size:0.7rem;">Delete</button>
            </td>
        `;
        body.appendChild(tr);
    });
}

function handleAddVendorSubmit(e) {
    e.preventDefault();
    const name = document.getElementById("new-vendor-name").value.trim();
    const category = document.getElementById("new-vendor-cat").value;
    const phone = document.getElementById("new-vendor-phone").value.trim();
    const email = document.getElementById("new-vendor-email").value.trim();
    const gstin = document.getElementById("new-vendor-gstin").value.trim();
    const payout = document.getElementById("new-vendor-payout").value.trim();
    const contactPerson = document.getElementById("new-vendor-contact").value.trim();
    const address = document.getElementById("new-vendor-address").value.trim();
    const city = document.getElementById("new-vendor-city").value.trim();
    const state = document.getElementById("new-vendor-state").value.trim();
    const pan = document.getElementById("new-vendor-pan").value.trim();
    const bankAccount = document.getElementById("new-vendor-bank").value.trim();
    const ifscCode = document.getElementById("new-vendor-ifsc").value.trim();

    // Check if supplier name already exists
    if (vendors.some(v => v.name.toLowerCase() === name.toLowerCase())) {
        showToast("Error: A vendor with this name is already registered!");
        return;
    }

    const newVendor = {
        id: `v-dyn-${Date.now()}`,
        name,
        category,
        phone,
        email,
        gstin,
        payout,
        contactPerson,
        address,
        city,
        state,
        pan,
        bankAccount,
        ifscCode,
        registeredDate: new Date().toISOString().split('T')[0],
        status: "Active"
    };

    vendors.push(newVendor);
    setDbState("vendors", vendors);
    showToast(`Supplier "${name}" onboarded successfully!`);
    document.getElementById("add-vendor-form").reset();
    closeAddVendorModal();
    renderCurrentScreen();
}

function handleQuickAddVendorSubmit(e) {
    e.preventDefault();
    const name = document.getElementById("quick-vendor-name").value.trim();
    const category = document.getElementById("quick-vendor-cat").value;
    const phone = document.getElementById("quick-vendor-phone").value.trim();
    const email = document.getElementById("quick-vendor-email").value.trim();
    const gstin = document.getElementById("quick-vendor-gstin").value.trim();
    const payout = document.getElementById("quick-vendor-payout").value.trim();
    const contactPerson = document.getElementById("quick-vendor-contact").value.trim();
    const city = document.getElementById("quick-vendor-city").value.trim();

    // Check if supplier name already exists
    if (vendors.some(v => v.name.toLowerCase() === name.toLowerCase())) {
        showToast("Error: A vendor with this name is already registered!");
        return;
    }

    const newVendor = {
        id: `v-dyn-${Date.now()}`,
        name,
        category,
        phone,
        email,
        gstin,
        payout,
        contactPerson,
        city,
        address: "",
        state: "",
        pan: "",
        bankAccount: "",
        ifscCode: "",
        registeredDate: new Date().toISOString().split('T')[0],
        status: "Active"
    };

    vendors.push(newVendor);
    setDbState("vendors", vendors);
    showToast(`Supplier "${name}" onboarded successfully!`);
    document.getElementById("quick-add-vendor-form").reset();
    renderCurrentScreen();
}

function handleDeleteVendor(vendorId) {
    const target = vendors.find(v => v.id === vendorId);
    if (!target) return;
    
    vendors = vendors.filter(v => v.id !== vendorId);
    setDbState("vendors", vendors);
    showToast(`Supplier "${target.name}" catalog record removed.`);
    renderCurrentScreen();
}

// ==========================================================================
// 4. PUBLIC EMPLOYEE TICKET FLOWS (NO LOGIN REQUIRED)
// ==========================================================================

function initPublicTicketForm() {
    // Dynamic dropdown updates based on configured departments
    const deptSelect = document.getElementById("ticket-dept");
    deptSelect.innerHTML = `<option value="">Choose Department...</option>`;
    
    departments.filter(d => d.active).forEach(d => {
        const opt = document.createElement("option");
        opt.value = d.id;
        opt.innerText = d.name;
        deptSelect.appendChild(opt);
    });

    // Reset attachments
    attachedFileName = "";
    attachedFileDataUrl = "";
    document.getElementById("upload-status-text").innerText = "📎 Click to attach invoice copy";
    document.getElementById("public-ticket-form").reset();

    // Clear and initialize public items container
    const itemsContainer = document.getElementById("public-ticket-items-container");
    if (itemsContainer) {
        let qtyOptionsHtml = "";
        for (let i = 1; i <= 50; i++) {
            qtyOptionsHtml += `<option value="${i}" style="color:#000; background:#fff;">${i}</option>`;
        }
        itemsContainer.innerHTML = `
            <div class="public-ticket-item-row" style="display:flex; gap:0.5rem; align-items:center;">
                <input type="text" class="glass-input item-row-name" placeholder="Item Name (e.g. Bottled Water)" style="flex:1; height:34px; padding:0.5rem 0.75rem; font-size:0.85rem;" required>
                <select class="glass-input item-row-qty" style="width:80px; min-width:80px; height:34px; padding:0.5rem; font-size:0.85rem; color:#fff; background:var(--bg-deep-indigo);" required>
                    ${qtyOptionsHtml}
                </select>
                <div style="width:30px;"></div>
            </div>
        `;
    }
}

function addPublicTicketItemRow() {
    const container = document.getElementById("public-ticket-items-container");
    if (!container) return;
    
    // Enforce limit: max 5 items total can be added
    const existingRows = container.getElementsByClassName("public-ticket-item-row");
    if (existingRows.length >= 5) {
        const warning = document.getElementById("items-max-limit-warning");
        if (warning) {
            warning.style.display = "block";
            setTimeout(() => {
                warning.style.display = "none";
            }, 5000);
        }
        showToast("⚠️ Limit reached: You can add a maximum of 5 items.");
        return;
    }

    const rowId = `item-row-${Date.now()}`;
    const div = document.createElement("div");
    div.className = "public-ticket-item-row animate-fade-in";
    div.id = rowId;
    div.setAttribute("style", "display:flex; gap:0.5rem; align-items:center;");
    
    let qtyOptionsHtml = "";
    for (let i = 1; i <= 50; i++) {
        qtyOptionsHtml += `<option value="${i}" style="color:#000; background:#fff;">${i}</option>`;
    }
    
    div.innerHTML = `
        <input type="text" class="glass-input item-row-name" placeholder="Item Name (e.g. Printer Cartridge)" style="flex:1; height:34px; padding:0.5rem 0.75rem; font-size:0.85rem;" required>
        <select class="glass-input item-row-qty" style="width:80px; min-width:80px; height:34px; padding:0.5rem; font-size:0.85rem; color:#fff; background:var(--bg-deep-indigo);" required>
            ${qtyOptionsHtml}
        </select>
        <button type="button" class="btn btn-danger btn-sm" onclick="deletePublicTicketItemRow('${rowId}')" style="padding:0; width:30px; height:30px; border-radius:6px; display:flex; align-items:center; justify-content:center; font-size:0.75rem;">✖</button>
    `;
    container.appendChild(div);
}

function deletePublicTicketItemRow(rowId) {
    const row = document.getElementById(rowId);
    if (row) {
        row.remove();
    }
}

function handlePublicFileSelected(e) {
    const file = e.target.files[0];
    if (file) {
        attachedFileName = file.name;
        
        const reader = new FileReader();
        reader.onload = function(event) {
            attachedFileDataUrl = event.target.result;
            document.getElementById("upload-status-text").innerText = `✅ Attached: ${file.name}`;
            showToast(`Document "${file.name}" attached successfully!`);
        };
        reader.readAsDataURL(file);
    }
}

function viewAttachedFile(fileDataUrl, fileName, ticketId) {
    if (!fileDataUrl) {
        const ticket = bills.find(t => t.id === ticketId) || {};
        const itemsList = ticket.items ? ticket.items.map(it => `
            <tr>
                <td style="padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.05);">${it.name}</td>
                <td style="padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.05); text-align: right;">${it.quantity}</td>
                <td style="padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.05); text-align: right;">INR ${(ticket.amount / (ticket.items.length || 1)).toFixed(2)}</td>
                <td style="padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.05); text-align: right; color: #a855f7; font-weight: bold;">INR ${(ticket.amount / (ticket.items.length || 1) * it.quantity).toFixed(2)}</td>
            </tr>
        `).join('') : `
            <tr>
                <td style="padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.05);">General Procurement Charge</td>
                <td style="padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.05); text-align: right;">1</td>
                <td style="padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.05); text-align: right;">INR ${(ticket.amount || 0).toFixed(2)}</td>
                <td style="padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.05); text-align: right; color: #a855f7; font-weight: bold;">INR ${(ticket.amount || 0).toFixed(2)}</td>
            </tr>
        `;

        const mockWindow = window.open();
        if (mockWindow) {
            mockWindow.document.write(`
                <html>
                    <head>
                        <title>Seeded Invoice: ${fileName}</title>
                        <style>
                            :root {
                                --bg-indigo: #0b0b16;
                                --glass-card: rgba(30, 30, 50, 0.4);
                                --accent-purple: #a855f7;
                                --accent-blue: #3b82f6;
                                --accent-emerald: #10b981;
                                --text-primary: #f3f4f6;
                                --text-muted: #9ca3af;
                            }
                            body {
                                margin: 0;
                                padding: 2rem;
                                background: radial-gradient(circle at top right, #1a103c, var(--bg-indigo) 70%);
                                color: var(--text-primary);
                                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
                                display: flex;
                                justify-content: center;
                                align-items: center;
                                min-height: 100vh;
                                box-sizing: border-box;
                            }
                            .invoice-card {
                                background: var(--glass-card);
                                backdrop-filter: blur(20px);
                                border: 1px solid rgba(255,255,255,0.08);
                                border-radius: 20px;
                                width: 100%;
                                max-width: 700px;
                                padding: 3rem;
                                box-shadow: 0 20px 50px rgba(0,0,0,0.5);
                                position: relative;
                                overflow: hidden;
                            }
                            .invoice-card::before {
                                content: '';
                                position: absolute;
                                top: 0;
                                left: 0;
                                right: 0;
                                height: 5px;
                                background: linear-gradient(90deg, var(--accent-purple), var(--accent-blue));
                            }
                            .header-row {
                                display: flex;
                                justify-content: space-between;
                                align-items: flex-start;
                                margin-bottom: 2.5rem;
                            }
                            .company-info h1 {
                                margin: 0;
                                font-size: 1.8rem;
                                font-weight: 800;
                                background: linear-gradient(135deg, var(--text-primary), var(--text-muted));
                                -webkit-background-clip: text;
                                -webkit-text-fill-color: transparent;
                            }
                            .invoice-details {
                                text-align: right;
                            }
                            .invoice-title {
                                font-size: 2rem;
                                font-weight: 900;
                                color: var(--accent-purple);
                                margin: 0 0 0.5rem 0;
                                letter-spacing: 1px;
                            }
                            .details-grid {
                                display: grid;
                                grid-template-columns: 1fr 1fr;
                                gap: 2rem;
                                margin-bottom: 2.5rem;
                                background: rgba(255,255,255,0.02);
                                border: 1px solid rgba(255,255,255,0.05);
                                padding: 1.5rem;
                                border-radius: 12px;
                            }
                            .detail-section h3 {
                                margin: 0 0 0.5rem 0;
                                font-size: 0.85rem;
                                text-transform: uppercase;
                                color: var(--text-muted);
                                letter-spacing: 1px;
                            }
                            .detail-section p {
                                margin: 0;
                                font-size: 0.95rem;
                                line-height: 1.5;
                            }
                            table {
                                width: 100%;
                                border-collapse: collapse;
                                margin-bottom: 2.5rem;
                            }
                            th {
                                text-align: left;
                                padding: 12px 10px;
                                border-bottom: 2px solid rgba(255,255,255,0.1);
                                color: var(--text-muted);
                                font-size: 0.8rem;
                                text-transform: uppercase;
                                letter-spacing: 0.5px;
                            }
                            .total-box {
                                display: flex;
                                justify-content: flex-end;
                                border-top: 2px solid rgba(255,255,255,0.1);
                                padding-top: 1.5rem;
                            }
                            .total-table {
                                width: 300px;
                            }
                            .total-table td {
                                padding: 6px 0;
                                font-size: 0.9rem;
                            }
                            .badge {
                                display: inline-block;
                                padding: 6px 12px;
                                border-radius: 50px;
                                font-size: 0.75rem;
                                font-weight: 700;
                                text-transform: uppercase;
                                background: rgba(168,85,247,0.15);
                                color: var(--accent-purple);
                                border: 1px solid rgba(168,85,247,0.3);
                                margin-top: 0.5rem;
                            }
                            .watermark {
                                position: absolute;
                                bottom: -20px;
                                right: -20px;
                                font-size: 8rem;
                                font-weight: 900;
                                color: rgba(255,255,255,0.015);
                                pointer-events: none;
                                user-select: none;
                            }
                        </style>
                    </head>
                    <body>
                        <div class="invoice-card">
                            <div class="watermark">SEEDED</div>
                            <div class="header-row">
                                <div class="company-info">
                                    <h1>${ticket.vendorName || "MOCK SUPPLIER CO."}</h1>
                                    <p style="color: var(--text-muted); font-size: 0.85rem; margin: 0.5rem 0 0 0;">
                                        GSTIN: ${ticket.vendorGstin || "27AAACB1234A1Z1"}<br>
                                        Payout Ref: ${ticket.vendorPayout || "merchant@okaxis"}
                                    </p>
                                </div>
                                <div class="invoice-details">
                                    <h2 class="invoice-title">INVOICE</h2>
                                    <p style="margin: 0; font-size: 0.9rem; color: var(--text-muted);">
                                        Invoice Ref: <strong>${ticket.id || "MOCK-REF"}</strong><br>
                                        Date: <code>${ticket.createdAt || new Date().toISOString().split('T')[0]}</code>
                                    </p>
                                    <span class="badge">${ticket.status || "Pending"}</span>
                                </div>
                            </div>
                            
                            <div class="details-grid">
                                <div class="detail-section">
                                    <h3>Billed To:</h3>
                                    <p>
                                        <strong>SGC Procurement Ltd.</strong><br>
                                        Department: ${ticket.departmentId || "General"}<br>
                                        Filer: ${ticket.employeeName || "System Guest"}
                                    </p>
                                </div>
                                <div class="detail-section">
                                    <h3>Transaction Context:</h3>
                                    <p style="color: var(--text-muted); font-size: 0.85rem;">
                                        This is a secure offline-seeded mock document for the official PO audit. Custom uploaded documents will display their raw contents directly.
                                    </p>
                                </div>
                            </div>
                            
                            <table>
                                <thead>
                                    <tr>
                                        <th>Description</th>
                                        <th style="text-align: right;">Qty</th>
                                        <th style="text-align: right;">Unit Price</th>
                                        <th style="text-align: right;">Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${itemsList}
                                </tbody>
                            </table>
                            
                            <div class="total-box">
                                <table class="total-table">
                                    <tr>
                                        <td style="color: var(--text-muted);">Subtotal:</td>
                                        <td style="text-align: right; font-weight: 600;">INR ${(ticket.amount || 0).toFixed(2)}</td>
                                    </tr>
                                    <tr>
                                        <td style="color: var(--text-muted);">GST (Included):</td>
                                        <td style="text-align: right; font-weight: 600;">INR 0.00</td>
                                    </tr>
                                    <tr style="border-top: 1px solid rgba(255,255,255,0.05);">
                                        <td style="font-weight: 700; color: var(--accent-purple); font-size: 1.1rem; padding-top: 10px;">Total Bill:</td>
                                        <td style="text-align: right; font-weight: 800; color: var(--accent-purple); font-size: 1.1rem; padding-top: 10px;">INR ${(ticket.amount || 0).toFixed(2)}</td>
                                    </tr>
                                </table>
                            </div>
                        </div>
                    </body>
                </html>
            `);
            mockWindow.document.close();
        } else {
            alert(`Seeded Mock Invoice: ${fileName} (Real uploads are fully viewable in the system!)`);
        }
        return;
    }
    
    try {
        const parts = fileDataUrl.split(',');
        if (parts.length < 2) {
            window.open(fileDataUrl, '_blank');
            return;
        }
        const mimeMatch = parts[0].match(/:(.*?);/);
        const mime = mimeMatch ? mimeMatch[1] : 'application/octet-stream';
        const base64Data = parts[1];
        
        const binaryStr = atob(base64Data);
        const len = binaryStr.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
            bytes[i] = binaryStr.charCodeAt(i);
        }
        
        const blob = new Blob([bytes], { type: mime });
        const blobUrl = URL.createObjectURL(blob);
        
        const newWindow = window.open();
        if (newWindow) {
            newWindow.document.write(`
                <html>
                    <head>
                        <title>${fileName || "Attached Document"}</title>
                        <style>
                            body { margin: 0; padding: 0; background: #0b0b16; display: flex; justify-content: center; align-items: center; height: 100vh; font-family: sans-serif; }
                            iframe { border: none; width: 100%; height: 100%; }
                            img { max-width: 100%; max-height: 100%; object-fit: contain; }
                        </style>
                    </head>
                    <body>
                        ${mime.startsWith('image/') ? 
                            `<img src="${blobUrl}" alt="${fileName || "Attachment"}">` : 
                            `<iframe src="${blobUrl}"></iframe>`
                        }
                    </body>
                </html>
            `);
            newWindow.document.close();
        } else {
            const a = document.createElement('a');
            a.href = blobUrl;
            a.download = fileName || 'attachment';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        }
    } catch (e) {
        console.error(e);
        window.open(fileDataUrl, '_blank');
    }
}

function sendBulletproofEmail(emailAddress, payload) {
    // 1. EXTRACT DATA FOR DYNAMIC PO EMAIL TEMPLATE
    const deptName = payload["Requesting Department"] || "Procurement";
    const category = payload["Category Group"] || "General";
    const description = payload["PO Particulars"] || "";
    const ticketId = payload["Purchase Order Reference"] || "";
    const supplierName = payload["Supplier Name"] || "Vendor";
    const approvedAmount = payload["Approved Amount (INR)"] || "";
    const requiredItems = payload["Required Items"] || "";

    const emailSubject = `Official Purchase Order - ${deptName} (Ref Ticket: #${ticketId})`;
    const currentDate = new Date().toLocaleDateString('en-IN');
    const emailBody = `Dear ${supplierName},

Please find detailed below an official, approved Purchase Order from SGC Group India.

--------------------------------------------------
PURCHASE ORDER DETAILS
--------------------------------------------------

PO Reference : ${ticketId}
Date         : ${currentDate}
Department   : ${deptName}
Category     : ${category}

Items Requested:
${requiredItems}

Requirement Details:
${description}

--------------------------------------------------

Please acknowledge receipt of this purchase order by replying directly to this email with your delivery timeline and final billing details.

Regards,
Corporate Procurement Management Panel
SGC Group India`;

    // 2. GET GMAIL SMTP CREDENTIALS FROM LOCAL STORAGE
    const senderEmail = localStorage.getItem("sgc_smtp_sender_email");
    const senderPassword = localStorage.getItem("sgc_smtp_sender_password");

    if (!senderEmail || !senderPassword) {
        console.error("SMTP credentials not configured. Please set up Gmail in Settings > Email Configuration.");
        showToast("⚠️ Email not sent: Gmail credentials not configured. Go to Settings → Email Configuration.", 8000);
        return;
    }

    // 3. DISPATCH VIA LOCAL POWERSHELL SMTP SERVER
    console.log(`[EMAIL ENGINE] Sending PO email to: ${emailAddress} via localhost SMTP bridge...`);
    
    fetch("http://localhost:8090/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            sender_email: senderEmail,
            sender_password: senderPassword,
            recipient_email: emailAddress,
            subject: emailSubject,
            body: emailBody
        })
    })
    .then(response => response.json())
    .then(result => {
        if (result.success) {
            console.log(`[EMAIL ENGINE] ✅ SUCCESS: ${result.message}`);
            showToast(`✅ Email DELIVERED to ${emailAddress}!`);
        } else {
            console.error(`[EMAIL ENGINE] ❌ FAILED: ${result.message}`);
            showToast(`❌ Email FAILED: ${result.message}`, 8000);
        }
    })
    .catch(err => {
        console.error(`[EMAIL ENGINE] Network error:`, err);
        showToast(`❌ Email server unreachable. Is serve.ps1 running?`, 8000);
    });
}

function dispatchPublicTicketWebhooks(t) {
    // 1. Google Sheets Integration Webhook (Global or Department scoped)
    const sheetWebhookUrl = localStorage.getItem(`sgc_procure_v5_sheet_webhook_${t.departmentId}`) || localStorage.getItem(`sgc_procure_v5_sheet_webhook_global`);
    if (sheetWebhookUrl && sheetWebhookUrl.startsWith("http")) {
        fetch(sheetWebhookUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                date: t.createdAt,
                department: departments.find(d => d.id === t.departmentId)?.name || t.departmentId,
                category: t.category,
                description: t.description,
                employee: t.employeeName,
                status: t.status,
                ticket_id: t.id,
                attached_file: t.attachedFile || "invoice_copy.pdf"
            })
        })
        .then(() => console.log("Google Sheets log successful!"))
        .catch(err => console.error("Google Sheets Webhook failed:", err));
    }

    // 2. Gmail Manager Alert Webhook (or fallback to FormSubmit free direct mailer)
    const gmailWebhookUrl = localStorage.getItem("sgc_procure_v5_gmail_webhook");
    const mgrUser = users.find(u => u.departmentId === t.departmentId);
    const managerEmail = mgrUser ? mgrUser.email : "manager@sgc.com";
    const managerName = mgrUser ? mgrUser.name : "Department Manager";
    
    if (gmailWebhookUrl && gmailWebhookUrl.startsWith("http")) {
        fetch(gmailWebhookUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                ticket_id: t.id,
                department_name: departments.find(d => d.id === t.departmentId)?.name || t.departmentId,
                category: t.category,
                employee_name: t.employeeName,
                description: t.description,
                manager_email: managerEmail,
                manager_name: managerName,
                subject: `New Invoice Ticket raised for your review - ${t.id}`
            })
        })
        .then(() => console.log("Gmail Manager alert successful!"))
        .catch(err => console.error("Gmail Webhook failed:", err));
    } else {
        // Direct, zero-signup FormSubmit.co email integration via bulletproof form
        console.log(`No custom webhook saved. Dispatching direct notification to manager email: ${managerEmail}`);
        sendBulletproofEmail(managerEmail, {
            _subject: `[SGC Procurement Alert] New Ticket Raised - ${t.id}`,
            "Ticket Reference": t.id,
            "Requesting Employee": t.employeeName,
            "Assigned Department": departments.find(d => d.id === t.departmentId)?.name || t.departmentId,
            "Expense Category": t.category,
            "Expense Description": t.description,
            "Invoice Document": t.attachedFile || "invoice_copy.pdf",
            _honey: "",
            _captcha: "false"
        });
    }
}

function handlePublicTicketSubmit(e) {
    e.preventDefault();

    const deptId = document.getElementById("ticket-dept").value;
    const category = document.getElementById("ticket-cat").value;
    const empName = document.getElementById("ticket-emp-name").value;
    const rawDescription = document.getElementById("ticket-desc").value.trim() || "N/A";

    // Generate unique Ticket ID
    const ticketId = `TKT-${Math.floor(100000 + Math.random() * 900000)}`;

    // Extract items from DOM
    const items = [];
    const itemRows = document.querySelectorAll("#public-ticket-items-container .public-ticket-item-row");
    itemRows.forEach(row => {
        const nameInput = row.querySelector(".item-row-name");
        const qtySelect = row.querySelector(".item-row-qty");
        if (nameInput && nameInput.value.trim() && qtySelect) {
            items.push({
                name: nameInput.value.trim(),
                quantity: parseInt(qtySelect.value, 10) || 1
            });
        }
    });

    if (items.length === 0) {
        items.push({ name: "General Expense Requisition", quantity: 1 });
    }

    const newTicket = {
        id: ticketId,
        billNumber: ticketId, // Alias
        employeeName: empName,
        departmentId: deptId,
        category,
        vendorName: "",
        amount: 0.00,
        totalBillAmount: null,
        matchingOrderRef: `${category} (${empName})`,
        status: "Pending Department Admin Review",
        description: rawDescription,
        items: items,
        attachedFile: attachedFileName || "N/A",
        attachedFileData: attachedFileName ? attachedFileDataUrl : "",
        createdAt: new Date().toISOString().split("T")[0],
        history: [
            { step: "Ticket Filed", user: empName, time: new Date().toISOString().replace("T", " ").substring(0, 16), desc: `Public expense requisition filed under Category "${category}".` }
        ]
    };

    if (isPwaOffline) {
        offlineSyncQueue.push(newTicket);
        showToast(`Offline Mode: Ticket ${ticketId} stored locally. Sync pending connection...`);
    } else {
        bills.push(newTicket);
        setDbState("bills", bills);
        const deptObj = departments.find(d => d.id === deptId);
        showToast(`Ticket ${ticketId} successfully filed! Routed to ${deptObj ? deptObj.name : deptId} Admin Review.`);
        
        // Dispatch real-time integration webhooks
        dispatchPublicTicketWebhooks(newTicket);
    }

    // Clear public form
    initPublicTicketForm();
}



// ==========================================================================
// 5. REGULAR DASHBOARD RENDERER
// ==========================================================================

function renderDashboard() {
    const subtitleEl = document.getElementById("dashboard-subtitle");
    const isMaster = currentUser.role === "Head Admin";
    
    let deptFilter = isMaster ? (currentDashboardDeptFilter === "ALL" ? null : currentDashboardDeptFilter) : currentUser.departmentId;
    let visibleBills = bills;

    if (currentUser.role === "Department Admin") {
        visibleBills = bills.filter(b => b.departmentId === currentUser.departmentId);
    } else if (isMaster && currentDashboardDeptFilter !== "ALL") {
        visibleBills = bills.filter(b => b.departmentId === currentDashboardDeptFilter);
    } else if (currentUser.role === "Vendor") {
        visibleBills = bills.filter(b => b.vendorName === currentUser.name);
    }

    // Dynamic department selector for Head Admin
    let filterContainer = document.getElementById("dashboard-dept-filter-container");
    if (!filterContainer) {
        filterContainer = document.createElement("div");
        filterContainer.id = "dashboard-dept-filter-container";
        const header = document.querySelector("#screen-dashboard .screen-header");
        if (header) {
            header.parentNode.insertBefore(filterContainer, header.nextSibling);
        }
    }

    if (isMaster) {
        filterContainer.innerHTML = `
            <div class="dept-filter-row" style="margin-top: 1rem; margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.75rem; background: rgba(255,255,255,0.02); border: 1px solid var(--glass-border); padding: 0.75rem 1rem; border-radius: 14px; max-width: 420px; animation: fadeIn 0.3s ease;">
                <label style="font-size: 0.8rem; font-weight: 600; color: var(--text-secondary); white-space: nowrap;">Department Ledger View:</label>
                <select id="dashboard-dept-filter-select" onchange="handleDashboardDeptFilterChange(this.value)" class="glass-input" style="padding: 0.35rem 0.75rem; font-size: 0.85rem; height: 32px; color: #fff; background: var(--bg-deep-indigo); border: 1px solid var(--glass-border); border-radius: 8px; width: 100%;">
                    <option value="ALL" ${currentDashboardDeptFilter === "ALL" ? "selected" : ""}>All Departments (Auditor View)</option>
                    ${departments.map(d => `<option value="${d.id}" ${currentDashboardDeptFilter === d.id ? "selected" : ""}>${d.name}</option>`).join("")}
                </select>
            </div>
        `;
    } else {
        filterContainer.innerHTML = "";
    }

    // Count of tickets
    const countPaid = visibleBills.filter(b => b.status === "Paid" || b.status === "PO Emailed to Vendor").length;
    const countPending = visibleBills.filter(b => b.status === "Pending Department Admin Review").length;

    const metricsContainer = document.getElementById("quick-metrics");
    metricsContainer.innerHTML = `
        <div class="stat-pill">
            <span class="stat-pill-label">Settled POs Count</span>
            <span class="stat-pill-value" style="background:var(--primary-grad); -webkit-background-clip:text; -webkit-text-fill-color:transparent;">${countPaid}</span>
        </div>
        <div class="stat-pill">
            <span class="stat-pill-label">In-Review Queue</span>
            <span class="stat-pill-value" style="background:var(--primary-grad); -webkit-background-clip:text; -webkit-text-fill-color:transparent;">${countPending}</span>
        </div>
    `;

    if (isMaster) {
        if (currentDashboardDeptFilter === "ALL") {
            subtitleEl.innerText = "Master expenditures overview, department budget allocations, and disburse settles.";
        } else {
            const dObj = departments.find(d => d.id === currentDashboardDeptFilter);
            subtitleEl.innerText = `Ledger, category spending, and audit history for department: ${dObj ? dObj.name : currentDashboardDeptFilter}.`;
        }
    } else {
        const dObj = departments.find(d => d.id === currentUser.departmentId);
        subtitleEl.innerText = `Departmental ledgers, approval pipelines, and ticket logs for: ${dObj ? dObj.name : currentUser.departmentId}.`;
    }

    // Render Budgets progress bars
    renderBudgetProgressBars(deptFilter);

    // Render Category Spending Bifurcation
    renderCategoryBifurcation(deptFilter);

    // Render task items and recent activities list
    renderDashboardTasks(deptFilter);
    renderRecentTransactions(visibleBills);
}

function renderBudgetProgressBars(deptFilter) {
    const container = document.getElementById("budget-progress-container");
    container.innerHTML = "";

    const activeDepts = deptFilter ? departments.filter(d => d.id === deptFilter) : departments;

    if (activeDepts.length === 0) {
        container.innerHTML = `<div class="empty-state"><p>No department budget ledger matches filters.</p></div>`;
        return;
    }

    activeDepts.forEach(dept => {
        // Sum approved expenditures (Paid or PO Emailed status)
        const spent = bills
            .filter(b => b.departmentId === dept.id && (b.status === "Paid" || b.status === "PO Emailed to Vendor"))
            .reduce((acc, curr) => acc + curr.amount, 0);

        const percent = Math.min(Math.round((spent / dept.budgetLimit) * 100), 100);

        let colorGrad = "linear-gradient(90deg, #3b82f6, #8b5cf6)"; // Blue-Purple
        if (percent > 90) colorGrad = "linear-gradient(90deg, #ef4444, #f97316)"; // Red-Orange
        else if (percent > 70) colorGrad = "linear-gradient(90deg, #f59e0b, #eab308)"; // Orange-Yellow
        else if (percent > 0) colorGrad = "linear-gradient(90deg, #10b981, #3b82f6)"; // Green-Blue

        const div = document.createElement("div");
        div.className = "budget-item";
        div.innerHTML = `
            <div class="budget-meta">
                <span class="budget-title">${dept.name} <span class="budget-dept">(${dept.id})</span></span>
                <span class="budget-values">
                    <span class="budget-spent">₹${spent.toLocaleString('en-IN', {maximumFractionDigits:0})}</span>
                    <span class="budget-limit">/ ₹${dept.budgetLimit.toLocaleString('en-IN', {maximumFractionDigits:0})}</span>
                    <span class="budget-percent">(${percent}%)</span>
                </span>
            </div>
            <div class="meter-track">
                <div class="meter-fill" style="width: ${percent}%; background: ${colorGrad}"></div>
            </div>
        `;
        container.appendChild(div);
    });
}

function renderDashboardTasks(deptFilter) {
    const list = document.getElementById("task-list-container");
    const badge = document.getElementById("task-count-badge");
    list.innerHTML = "";

    let tasks = [];

    if (currentUser.role === "Department Admin") {
        // Review incoming departmental tickets
        const pendingTickets = bills.filter(b => b.departmentId === currentUser.departmentId && b.status === "Pending Department Admin Review");
        pendingTickets.forEach(t => {
            tasks.push({
                title: `Verify Ticket: ${t.id}`,
                subtitle: `Category: ${t.category} | Raised by: ${t.employeeName}`,
                actionHtml: `
                    <div class="task-actions">
                        <button class="btn btn-primary btn-sm" onclick="switchScreen('inbox')">Review & Signoff</button>
                    </div>
                `
            });
        });
    }

    badge.innerText = tasks.length;
    badge.style.display = tasks.length > 0 ? "inline-block" : "none";

    if (tasks.length === 0) {
        list.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" width="40" height="40" class="empty-icon"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" fill="none" stroke="currentColor" stroke-width="2"/><polyline points="22,4 12,14.01 9,11.01" fill="none" stroke="currentColor" stroke-width="2"/></svg>
                <p>Workflow pipelines cleared! All tickets reviewed successfully.</p>
            </div>
        `;
        return;
    }

    tasks.forEach(task => {
        const div = document.createElement("div");
        div.className = "task-item";
        div.innerHTML = `
            <div class="task-details">
                <span class="task-title">${task.title}</span>
                <span class="task-subtitle">${task.subtitle}</span>
            </div>
            ${task.actionHtml || ''}
        `;
        list.appendChild(div);
    });
}

function renderRecentTransactions(billsList) {
    const container = document.getElementById("recent-transactions-container");
    container.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; padding-bottom:0.5rem; border-bottom:1px solid rgba(255,255,255,0.05);">
            <span style="font-size:0.75rem; color:var(--text-muted); font-weight:600; letter-spacing:0.05em;">AUDIT MATRIX</span>
            <button class="btn btn-secondary btn-sm" onclick="exportAuditLedgerCsv()" style="font-size:0.7rem; padding:0.2rem 0.5rem; border-radius:6px; display:flex; align-items:center; gap:0.25rem;">
                📥 Export CSV Ledger
            </button>
        </div>
    `;

    const sorted = [...billsList].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);

    if (sorted.length === 0) {
        container.innerHTML += `<div class="empty-state"><p>No ticket activities recorded.</p></div>`;
        return;
    }

    sorted.forEach(b => {
        let statusStyle = "";
        if (b.status === "Paid" || b.status === "PO Emailed to Vendor") statusStyle = "po-emailed-to-vendor";
        else if (b.status === "Pending Department Admin Review") statusStyle = "pending-department-admin-review";
        else if (b.status === "Pending Verification") statusStyle = "pending-verification";
        else statusStyle = "rejected";

        const div = document.createElement("div");
        div.className = "activity-item animate-fade-in";
        div.setAttribute("onclick", `renderOrderLedger('${b.id}')`);
        div.setAttribute("style", "cursor:pointer; transition: all 0.2s ease;");
        div.innerHTML = `
            <div class="activity-details">
                <span class="activity-title" style="font-weight:600; color:#fff;">${b.vendorName || 'Pending Supplier'} (${b.id})</span>
                <span class="activity-subtitle">${b.matchingOrderRef} | Date: ${b.createdAt}</span>
            </div>
            <div style="text-align: right; display: flex; flex-direction: column; align-items: flex-end; gap: 0.25rem;">
                <span class="status-pill ${statusStyle}">${b.status.replace("Department Admin ", "")}</span>
            </div>
        `;
        container.appendChild(div);
    });
}

// ==========================================================================
// 6. PIPELINES AND INBOX DIRECTORIES
// ==========================================================================

let activeQueueFilter = "all";

function renderInboxQueue() {
    renderQueueFilterChips();
    renderQueueList();
}

function renderQueueFilterChips() {
    const container = document.getElementById("queue-filters-chips-container");
    if (!container) return;
    container.innerHTML = "";

    const chips = [
        { label: "All Tickets", value: "all" },
        { label: "Pending Review", value: "Pending Department Admin Review" },
        { label: "Dispatched & Paid", value: "Paid" },
        { label: "Rejected Tickets", value: "Rejected" },
        { label: "Pending Verification", value: "Pending Verification" }
    ];

    chips.forEach(c => {
        const btn = document.createElement("button");
        btn.className = `filter-chip ${activeQueueFilter === c.value ? 'active' : ''}`;
        btn.innerText = c.label;
        btn.addEventListener("click", () => {
            activeQueueFilter = c.value;
            document.querySelectorAll(".filter-chip").forEach(ch => ch.classList.remove("active"));
            btn.classList.add("active");
            renderQueueList();
        });
        container.appendChild(btn);
    });
}

function renderQueueList() {
    const list = document.getElementById("queue-list-container");
    const badge = document.getElementById("queue-count-badge");
    list.innerHTML = "";

    let visible = bills;

    if (currentUser.role === "Department Admin") {
        // Dept Admins only see tickets matching their department
        visible = bills.filter(b => b.departmentId === currentUser.departmentId);
    } else if (currentUser.role === "Head Admin") {
        // Head Admin only sees Paid settled bills and accounts; no pending procurement requests
        visible = bills.filter(b => b.status === "Paid" || b.status === "PO Emailed to Vendor");
        if (currentDashboardDeptFilter !== "ALL") {
            visible = visible.filter(b => b.departmentId === currentDashboardDeptFilter);
        }
    }

    if (activeQueueFilter !== "all") {
        if (activeQueueFilter === "Paid") {
            visible = visible.filter(b => b.status === "Paid" || b.status === "PO Emailed to Vendor");
        } else {
            visible = visible.filter(b => b.status === activeQueueFilter);
        }
    }

    badge.innerText = visible.length;

    if (visible.length === 0) {
        list.innerHTML = `<div class="empty-state"><p>No tickets currently mapped inside this queue status.</p></div>`;
        return;
    }

    visible.forEach(b => {
        let pillClass = "rejected";
        if (b.status === "Paid" || b.status === "PO Emailed to Vendor") pillClass = "po-emailed-to-vendor";
        else if (b.status === "Pending Department Admin Review") pillClass = "pending-department-admin-review";
        else if (b.status === "Pending Verification") pillClass = "pending-verification";

        let actionHtml = "";

        if (currentUser.role === "Department Admin" && (b.status === "Pending Department Admin Review" || b.status === "Pending Verification")) {
            // Get seeded vendors strictly matching this ticket's category
            const catVendors = vendors.filter(v => v.category === b.category && v.status === "Active");
            let vendorOptionsHtml = `<option value="">Select Vendor...</option>`;
            catVendors.forEach(v => {
                const displayLabel = v.email ? `${v.name} (${v.email})` : v.name;
                vendorOptionsHtml += `<option value="${v.name}">${displayLabel}</option>`;
            });
            vendorOptionsHtml += `<option value="CUSTOM">Custom / Unlisted...</option>`;

            actionHtml = `
                <div class="approval-inputs-block" style="margin-top: 1rem; border-top: 1px solid rgba(255, 255, 255, 0.05); padding-top: 0.75rem; display: flex; flex-direction: column; gap: 0.75rem;">
                    <div class="form-group" style="margin-bottom: 0; width: 100%;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 0.25rem;">
                            <label style="font-size: 0.75rem; color: var(--text-secondary); margin: 0; display: block;">Supplier Vendor</label>
                        </div>
                        <select id="approve-vendor-select-${b.id}" class="glass-input approve-vendor-select" onchange="handleApproveVendorChange('${b.id}')" style="padding: 0.5rem 0.75rem; font-size: 0.85rem; height: 34px; color:#fff; background:var(--bg-deep-indigo); width: 100%;" required>
                            ${vendorOptionsHtml}
                        </select>
                    </div>
                    <input type="text" id="approve-vendor-custom-${b.id}" class="glass-input approve-vendor-custom hidden" placeholder="Enter custom vendor name" style="padding: 0.5rem 0.75rem; font-size: 0.85rem; width: 100%;">
                    
                    <div class="queue-card-actions" style="margin-top: 0.25rem; display: flex; gap: 0.5rem;">
                        <button class="btn btn-success btn-sm btn-full-width" onclick="handleDirectSignoff('${b.id}', 'approve')">✔ Approve & Dispatch PO</button>
                        <button class="btn btn-danger btn-sm btn-full-width" onclick="handleDirectSignoff('${b.id}', 'reject')">✖ Reject</button>
                    </div>
                </div>
            `;
        }

        // "Paid" button and Total Bill Amount input for tickets with "PO Emailed to Vendor" status
        if (b.status === "PO Emailed to Vendor") {
            const hasBillAmount = b.totalBillAmount !== null && b.totalBillAmount !== undefined;
            actionHtml += `
                <div class="paid-action-block" style="margin-top: 1rem; border-top: 1px solid rgba(255, 255, 255, 0.05); padding-top: 0.75rem;">
                    ${hasBillAmount ? `
                        <div style="display: flex; align-items: center; gap: 0.5rem; padding: 0.5rem 0.75rem; background: rgba(52,211,153,0.08); border: 1px solid rgba(52,211,153,0.2); border-radius: 10px;">
                            <span style="font-size: 0.75rem; color: var(--accent-emerald); font-weight: 600;">✅ Total Bill Amount:</span>
                            <span style="font-size: 0.9rem; font-weight: 700; color: #fff; font-family: monospace;">₹${parseFloat(b.totalBillAmount).toLocaleString('en-IN', {minimumFractionDigits: 2})}</span>
                        </div>
                    ` : `
                        <div id="paid-input-container-${b.id}" class="hidden" style="display: flex; flex-direction: column; gap: 0.5rem; animation: slideIn 0.3s ease;">
                            <label style="font-size: 0.75rem; color: var(--text-secondary); font-weight: 600;">Total Bill Amount (₹)</label>
                            <div style="display: flex; gap: 0.5rem; align-items: center;">
                                <input type="number" id="paid-bill-amount-${b.id}" class="glass-input" placeholder="Enter final total bill amount" step="0.01" min="0" required style="padding: 0.5rem 0.75rem; font-size: 0.85rem; flex: 1; height: 36px;">
                                <button class="btn btn-success btn-sm" onclick="handlePaidSubmit('${b.id}')" style="height: 36px; padding: 0 1rem; white-space: nowrap;">💾 Save</button>
                                <button class="btn btn-secondary btn-sm" onclick="document.getElementById('paid-input-container-${b.id}').classList.add('hidden'); document.getElementById('btn-paid-toggle-${b.id}').classList.remove('hidden');" style="height: 36px; padding: 0 0.75rem;">✖</button>
                            </div>
                        </div>
                        <button class="btn btn-sm" id="btn-paid-toggle-${b.id}" onclick="document.getElementById('paid-input-container-${b.id}').classList.remove('hidden'); this.classList.add('hidden');" style="background: linear-gradient(135deg, rgba(52,211,153,0.15), rgba(59,130,246,0.15)); border: 1px solid rgba(52,211,153,0.3); color: var(--accent-emerald); font-weight: 600; padding: 0.4rem 1rem; display: flex; align-items: center; gap: 0.35rem; font-size: 0.8rem;">
                            💰 Paid
                        </button>
                    `}
                </div>
            `;
        }

        // Show saved total bill amount for already-Paid tickets
        if (b.status === "Paid" && b.totalBillAmount !== null && b.totalBillAmount !== undefined) {
            actionHtml += `
                <div style="margin-top: 0.75rem; display: flex; align-items: center; gap: 0.5rem; padding: 0.4rem 0.75rem; background: rgba(52,211,153,0.06); border: 1px solid rgba(52,211,153,0.15); border-radius: 8px;">
                    <span style="font-size: 0.7rem; color: var(--accent-emerald); font-weight: 600;">💰 Total Bill:</span>
                    <span style="font-size: 0.85rem; font-weight: 700; color: #fff; font-family: monospace;">₹${parseFloat(b.totalBillAmount).toLocaleString('en-IN', {minimumFractionDigits: 2})}</span>
                </div>
            `;
        }

        let amountRowHtml = "";

        let itemsHtml = "";
        if (b.items && b.items.length > 0) {
            itemsHtml = `
                <div style="grid-column: span 2; margin-top: 0.55rem; background: rgba(255, 255, 255, 0.02); border: 1px solid rgba(255,255,255,0.05); padding: 0.65rem; border-radius: 8px;">
                    <div style="font-size: 0.65rem; font-weight: 700; color: var(--text-muted); margin-bottom: 0.35rem; text-transform: uppercase; letter-spacing:0.02em;">Requested Items</div>
                    <div style="display: flex; flex-direction: column; gap: 0.35rem;">
                        ${b.items.map(it => `
                            <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-primary);">
                                <span style="font-weight:500;">• ${it.name}</span>
                                <span style="font-weight: 700; color: var(--accent-purple);">Qty: ${it.quantity}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        const div = document.createElement("div");
        div.className = "queue-card animate-fade-in";
        div.innerHTML = `
            <div class="queue-card-header">
                <span class="queue-card-num" onclick="renderOrderLedger('${b.id}')" style="cursor: pointer; text-decoration: underline; color: var(--accent-purple); font-weight: 700;">${b.id}</span>
                <span class="status-pill ${pillClass}">${b.status.replace("Pending Department Admin Review", "Pending Review")}</span>
            </div>
            <div class="queue-card-meta">
                <div><span class="queue-meta-lbl">Employee:</span><span class="queue-meta-val">${b.employeeName}</span></div>
                <div><span class="queue-meta-lbl">Category:</span><span class="queue-meta-val">${b.category}</span></div>
                <div><span class="queue-meta-lbl">Vendor:</span><span class="queue-meta-val">${b.vendorName || "Not Set"}</span></div>
                <div><span class="queue-meta-lbl">Dept Ref:</span><span class="queue-meta-val">${b.departmentId}</span></div>
                <div style="grid-column: span 2;"><span class="queue-meta-lbl">Description:</span><span class="queue-meta-val" style="color:var(--text-secondary);">${b.description || 'N/A'}</span></div>
                <div style="grid-column: span 2; display: flex; align-items: center; gap: 0.5rem;">
                    <span class="queue-meta-lbl">Attachment:</span>
                    ${b.attachedFile === "N/A" || !b.attachedFile ? `
                        <span class="queue-meta-val" style="color:var(--text-muted);">N/A</span>
                    ` : `
                        <a href="javascript:void(0)" onclick="viewAttachedFile('${b.attachedFileData || ""}', '${b.attachedFile}', '${b.id}')" style="color:var(--accent-purple); font-weight:600; text-decoration:underline; cursor:pointer;">📎 ${b.attachedFile}</a>
                    `}
                </div>
                ${itemsHtml}
            </div>
            ${amountRowHtml}
            ${actionHtml}
        `;
        list.appendChild(div);
    });
}

// ==========================================================================
// 7. SYSTEM SETTINGS DIRECTORIES (HEAD ADMIN MASTER ONLY)
// ==========================================================================

function renderUserSettings() {
    const body = document.getElementById("users-table-body");
    body.innerHTML = "";

    users.forEach(u => {
        let isMaster = u.username === "admin";
        const tr = document.createElement("tr");
        
        let deptNameText = "ALL (Head Admin)";
        if (!isMaster) {
            const d = departments.find(dep => dep.id === u.departmentId);
            deptNameText = d ? d.name : u.departmentId;
        }

        tr.innerHTML = `
            <td><strong>${u.name}</strong></td>
            <td><code>${u.username}</code></td>
            <td><code style="color:var(--accent-purple);">${u.password}</code></td>
            <td>${deptNameText}</td>
            <td><span class="role-badge" style="font-size:0.65rem; background:${u.role === 'Head Admin' ? 'var(--danger-grad)' : 'var(--success-grad)'}; box-shadow:none; padding:0.2rem 0.5rem;">${u.role}</span></td>
            <td>
                ${isMaster ? '<span style="font-size:0.75rem; font-style:italic; color:var(--text-muted);">Master User</span>' : `
                    <button class="btn btn-secondary btn-sm" onclick="showPasswordOverrideModal('${u.username}')">Reset Pass</button>
                `}
            </td>
        `;
        body.appendChild(tr);
    });
}

let targetOverrideUser = null;
function showPasswordOverrideModal(username) {
    const u = users.find(user => user.username === username);
    if (!u) return;

    targetOverrideUser = u;
    document.getElementById("pass-modal-username").innerText = `${u.name} (${u.username})`;
    document.getElementById("override-pass").value = u.password;
    document.getElementById("password-modal").classList.remove("hidden");
}

function closePasswordModal() {
    targetOverrideUser = null;
    document.getElementById("password-modal").classList.add("hidden");
}

function handleSaveOverride() {
    if (!targetOverrideUser) return;

    const newPass = document.getElementById("override-pass").value;
    targetOverrideUser.password = newPass;

    setDbState("users", users);
    showToast("Password manually reset.");
    closePasswordModal();
    renderUserSettings();
}

function renderDeptsSettings() {
    const body = document.getElementById("depts-table-body");
    body.innerHTML = "";

    departments.forEach(d => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><code>${d.id}</code></td>
            <td><strong>${d.name}</strong></td>
            <td><strong>₹${d.budgetLimit.toLocaleString('en-IN', {minimumFractionDigits:2})}</strong></td>
            <td><span class="status-pill ${d.active ? 'active' : 'rejected'}">${d.active ? 'Active' : 'Inactive'}</span></td>
            <td>
                <button class="btn btn-secondary btn-sm" onclick="toggleDeptStatus('${d.id}')">Toggle Status</button>
                <button class="btn btn-danger btn-sm" onclick="handleRemoveDept('${d.id}')">Delete</button>
            </td>
        `;
        body.appendChild(tr);
    });
}

function toggleDeptStatus(deptId) {
    const d = departments.find(dept => dept.id === deptId);
    if (!d) return;

    d.active = !d.active;
    setDbState("departments", departments);
    showToast(`Department ${d.id} active state toggled.`);
    renderDeptsSettings();
    renderDashboard();
}

function handleRemoveDept(deptId) {
    if (["DEP-FOREX", "DEP-SALES", "DEP-ANKIT", "DEP-PRANAV"].includes(deptId)) {
        showToast("System Protection: Core departments cannot be deleted.");
        return;
    }

    departments = departments.filter(d => d.id !== deptId);
    setDbState("departments", departments);
    showToast(`Department ${deptId} deleted.`);
    renderDeptsSettings();
    renderDashboard();
}

function handleAddDeptSubmit(e) {
    e.preventDefault();
    const id = document.getElementById("new-dept-id").value.toUpperCase();
    const name = document.getElementById("new-dept-name").value;
    const budgetLimit = parseFloat(document.getElementById("new-dept-budget").value);

    if (departments.some(d => d.id === id)) {
        showToast(`Clash error: Department ID ${id} already exists.`);
        return;
    }

    const newDept = {
        id,
        name,
        budgetLimit,
        active: true
    };

    departments.push(newDept);
    setDbState("departments", departments);
    showToast(`Department ${id} successfully added.`);
    document.getElementById("add-dept-form").reset();
    renderDeptsSettings();
    renderDashboard();
}

// ==========================================================================
// 8. INTERACTIVE PWA DEVICE APPS INSTALLER
// ==========================================================================

let pwaTimer = null;
function triggerPwaInstallation() {
    const modal = document.getElementById("pwa-install-modal");
    const fill = document.getElementById("pwa-progress-bar");
    const statusText = document.getElementById("pwa-status-text");
    const actionBlock = document.getElementById("pwa-modal-actions");

    modal.classList.remove("hidden");
    fill.style.width = "0%";
    statusText.innerText = "Initializing connection...";
    actionBlock.classList.add("hidden");

    let progress = 0;
    const stages = [
        { limit: 25, text: "Syncing public ticket manifest boundaries..." },
        { limit: 55, text: "Caching glass dashboard UI assets..." },
        { limit: 80, text: "Creating secure local database sandboxes..." },
        { limit: 100, text: "App installation completed successfully!" }
    ];

    pwaTimer = setInterval(() => {
        progress += Math.floor(Math.random() * 8) + 4;
        if (progress > 100) progress = 100;

        fill.style.width = `${progress}%`;
        const current = stages.find(s => progress <= s.limit);
        if (current) {
            statusText.innerText = current.text;
        }

        if (progress >= 100) {
            clearInterval(pwaTimer);
            actionBlock.classList.remove("hidden");
        }
    }, 150);
}

function closePwaModal() {
    document.getElementById("pwa-install-modal").classList.add("hidden");
    showToast("NexusProcure successfully installed as standalone PWA!");
}

// ==========================================================================
// 9. EVENT REGISTRATION LAYOUTS
// ==========================================================================

function setupEventListeners() {
    // 1. Navigation items
    document.querySelectorAll(".nav-item").forEach(btn => {
        btn.addEventListener("click", () => {
            switchScreen(btn.dataset.screen);
        });
    });

    // 2. Tab buttons
    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const tabs = btn.parentNode.querySelectorAll(".tab-btn");
            const contents = btn.parentNode.parentNode.querySelectorAll(".tab-content");

            tabs.forEach(t => t.classList.remove("active"));
            contents.forEach(c => c.classList.remove("active"));

            btn.classList.add("active");
            document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
            renderCurrentScreen();
        });
    });

    // 3. Settings Form Actions
    document.getElementById("add-dept-form").addEventListener("submit", handleAddDeptSubmit);
    document.getElementById("btn-save-override").addEventListener("click", handleSaveOverride);
}

// Sandbox quick-login assistant helper
function quickLogin(username, password) {
    loginWithCredentials(username, password);
}

function showToast(message) {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `
        <svg viewBox="0 0 24 24" width="18" height="18" class="toast-icon" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" fill="none"/><polyline points="22,4 12,14.01 9,11.01"/></svg>
        <span>${message}</span>
    `;

    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.add("toast-fade-out");
        toast.addEventListener("animationend", () => { toast.remove(); });
    }, 3800);
}

function copyTextToClipboard(text, label) {
    navigator.clipboard.writeText(text).then(() => {
        showToast(`${label} copied to clipboard!`);
    }).catch(err => {
        console.error("Could not copy details: ", err);
        showToast("Error writing to clipboard. Please copy manually.");
    });
}

// ==========================================================================
// 10. NEW UPGRADE FUNCTIONS (v4 DIRECT PAYOUTS & BIFURCATION LEADERS)
// ==========================================================================

function handleApproveVendorChange(billId) {
    const select = document.getElementById(`approve-vendor-select-${billId}`);
    const customInput = document.getElementById(`approve-vendor-custom-${billId}`);
    if (select && customInput) {
        if (select.value === "CUSTOM") {
            customInput.classList.remove("hidden");
            customInput.required = true;
        } else {
            customInput.classList.add("hidden");
            customInput.required = false;
        }
    }
}

function handleDirectSignoff(billId, action) {
    const t = bills.find(bill => bill.id === billId);
    if (!t) return;

    if (action === "approve") {
        const vendorSelect = document.getElementById(`approve-vendor-select-${billId}`);
        const vendorCustom = document.getElementById(`approve-vendor-custom-${billId}`);

        if (!vendorSelect || !vendorSelect.value) {
            showToast("Error: Please select a supplier vendor.");
            return;
        }

        // Dynamically calculate a realistic, deterministic approved price based on the items and quantities
        let approvedPrice = 0;
        if (t.items && t.items.length > 0 && t.items[0].name !== "General Expense Requisition") {
            t.items.forEach(it => {
                const mockUnitPrice = Math.floor(150 + (it.name.length * 37) % 1850);
                approvedPrice += mockUnitPrice * it.quantity;
            });
        } else {
            // General Requisition or fallback: generate a realistic Tier-2 expense amount (₹1,500 - ₹25,000)
            approvedPrice = Math.floor(1500 + Math.random() * 23500);
        }

        let finalVendor = vendorSelect.value;
        let recipientEmail = "";
        let vendorPhone = "+91 98765 00020";
        let vendorGstin = "27AAACB1234A1ZJ";
        let vendorPayout = "localsupplier@okaxis";

        if (finalVendor === "CUSTOM") {
            if (!vendorCustom || !vendorCustom.value.trim()) {
                showToast("Error: Please enter a custom vendor name.");
                return;
            }
            finalVendor = vendorCustom.value.trim();
            recipientEmail = ""; // Custom unlisted vendor has blank email initially
        } else {
            const selectedVendor = vendors.find(v => v.name === finalVendor);
            if (selectedVendor) {
                recipientEmail = selectedVendor.email;
                vendorPhone = selectedVendor.phone || "+91 98765 00001";
                vendorGstin = selectedVendor.gstin || "27AAACB1234A1Z1";
                vendorPayout = selectedVendor.payout || "localsupplier@okaxis";
            }
        }

        // 1. EMAIL VALIDATION & EXCLUSION GATE
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isEmailValid = recipientEmail && emailRegex.test(recipientEmail.trim());

        if (!isEmailValid) {
            // Abort trigger, change status to Pending Verification, alert manager
            t.status = "Pending Verification";
            t.history.push({
                step: "Verification Required",
                user: currentUser.name,
                time: new Date().toISOString().replace("T", " ").substring(0, 16),
                desc: "Mailing Failed: Missing or invalid vendor email address. Routed to Pending Verification."
            });
            setDbState("bills", bills);
            renderInboxQueue();
            updateInboxCountBadge();

            // Display on-screen warning box to the Manager
            alert("Mailing Failed: Missing Vendor Email");
            return;
        }

        // 2. TRANSACTION TRANSITION TO PO EMAILED TO VENDOR
        t.amount = approvedPrice;
        t.vendorName = finalVendor;
        t.vendorEmail = recipientEmail;
        t.vendorPhone = vendorPhone;
        t.vendorGstin = vendorGstin;
        t.vendorPayout = vendorPayout;
        t.status = "PO Emailed to Vendor";
        t.matchingOrderRef = `${t.category} (${t.employeeName})`;

        t.history.push({
            step: "PO Approved & Dispatched",
            user: currentUser.name,
            time: new Date().toISOString().replace("T", " ").substring(0, 16),
            desc: `Approved purchase order details confirmed and registered for ${finalVendor}.`
        });

        // Real-world Google Sheets / Zapier Webhook Dispatcher (Department Scoped)
        const zapierUrl = localStorage.getItem(`sgc_procure_v5_sheet_webhook_${t.departmentId}`) || localStorage.getItem(`sgc_procure_v5_sheet_webhook_global`);
        if (zapierUrl && zapierUrl.startsWith("http")) {
            const itemsSummaryStr = (t.items && t.items.length > 0)
                ? t.items.map(it => `• ${it.name} (Qty: ${it.quantity})`).join("\n")
                : "• General Requisition Requisition (Qty: 1)";

            fetch(zapierUrl, {
                method: "POST",
                mode: "no-cors",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    ticket_id: t.id,
                    vendor_name: t.vendorName,
                    vendor_email: t.vendorEmail,
                    vendor_phone: t.vendorPhone,
                    vendor_gstin: t.vendorGstin,
                    vendor_payout: t.vendorPayout,
                    items_summary: itemsSummaryStr,
                    description: t.description,
                    department: departments.find(d => d.id === t.departmentId)?.name || t.departmentId,
                    employee: t.employeeName,
                    category: t.category,
                    amount: t.amount,
                    status: t.status,
                    timestamp: new Date().toISOString().replace("T", " ").substring(0, 16),
                    attached_file: t.attachedFile || "invoice_copy.pdf"
                })
            })
            .then(() => {
                console.log(`Live PO dispatched successfully to ${t.departmentId} Google Sheet webhook!`);
            })
            .catch(err => {
                console.error("Google Sheets Hook failed:", err);
            });
        }

        // Direct, zero-signup FormSubmit.co email integration to the Supplier in Real Life (IRL) via bulletproof form
        if (recipientEmail && recipientEmail.includes("@") && recipientEmail.includes(".")) {
            console.log(`Dispatching real-life Purchase Order email to supplier: ${recipientEmail}`);
            sendBulletproofEmail(recipientEmail, {
                _subject: `[SGC Procurement Order] Official Purchase Order - ${t.id}`,
                "Purchase Order Reference": t.id,
                "Dispatch Date": new Date().toISOString().split("T")[0],
                "Issuing Firm": "SGC Group India",
                "Requesting Department": departments.find(d => d.id === t.departmentId)?.name || t.departmentId,
                "Acquisition Employee": t.employeeName,
                "Supplier Name": finalVendor,
                "Category Group": t.category,
                "Payout Coordinates": t.vendorPayout,
                "Approved Amount (INR)": `₹${t.amount.toLocaleString('en-IN', {minimumFractionDigits: 2})}`,
                "PO Particulars": t.description,
                "Required Items": (t.items && t.items.length > 0)
                    ? t.items.map(it => `- ${it.name} (Qty: ${it.quantity})`).join("\n")
                    : "- General Requisition",
                "Invoice Document Proof": t.attachedFile || "invoice_copy.pdf",
                _honey: "",
                _captcha: "false"
            });
        }

        // Sleek visual sync overlay animation
        const modal = document.getElementById("pwa-sync-overlay-modal");
        const fill = document.getElementById("pwa-sync-progress-bar");
        const statusText = document.getElementById("pwa-sync-status-text");

        if (modal && fill && statusText) {
            const headerTitle = modal.querySelector(".pwa-header h2");
            const headerDesc = modal.querySelector(".pwa-header p");

            const origTitle = headerTitle ? headerTitle.innerText : "Syncing Offline Queue";
            const origDesc = headerDesc ? headerDesc.innerText : "Establishing secure handshake with SGC cloud ledger...";

            if (headerTitle) headerTitle.innerText = "SGC Requisition Sign-off Protocol";
            if (headerDesc) headerDesc.innerText = "Updating ledger balances & triggering spreadsheet webhook...";

            modal.classList.remove("hidden");
            fill.style.width = "0%";
            statusText.innerText = "Verifying supplier directory credentials...";

            let progress = 0;
            const dispatchTimer = setInterval(() => {
                progress += Math.floor(Math.random() * 10) + 12;
                if (progress > 100) progress = 100;
                fill.style.width = `${progress}%`;

                if (progress >= 30 && progress < 60) {
                    statusText.innerText = "Calculating allocations & spent balances...";
                } else if (progress >= 60 && progress < 100) {
                    statusText.innerText = `Dispatching real-time updates to Google Sheets...`;
                } else if (progress >= 100) {
                    statusText.innerText = "Requisition approved & logged successfully!";
                }

                if (progress >= 100) {
                    clearInterval(dispatchTimer);
                    setTimeout(() => {
                        modal.classList.add("hidden");
                        if (headerTitle) headerTitle.innerText = origTitle;
                        if (headerDesc) headerDesc.innerText = origDesc;

                        showToast(`Success! Requisition ${t.id} approved and logged.`);
                        
                        setDbState("bills", bills);
                        renderInboxQueue();
                        updateInboxCountBadge();
                    }, 800);
                }
            }, 180);
        } else {
            // Fallback if elements not found
            setDbState("bills", bills);
            renderInboxQueue();
            updateInboxCountBadge();
            showToast(`Success! Requisition ${t.id} approved and logged.`);
        }
    } else {
        t.status = "Rejected";
        t.history.push({
            step: "Rejected by Manager",
            user: currentUser.name,
            time: new Date().toISOString().replace("T", " ").substring(0, 16),
            desc: "Department Admin reviewed and rejected the request."
        });

        // Dispatch rejection status to Google Sheets webhook
        const zapierUrl = localStorage.getItem(`sgc_procure_v5_sheet_webhook_${t.departmentId}`) || localStorage.getItem(`sgc_procure_v5_sheet_webhook_global`);
        if (zapierUrl && zapierUrl.startsWith("http")) {
            fetch(zapierUrl, {
                method: "POST",
                mode: "no-cors",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    ticket_id: t.id,
                    description: t.description,
                    department: departments.find(d => d.id === t.departmentId)?.name || t.departmentId,
                    employee: t.employeeName,
                    category: t.category,
                    amount: 0,
                    status: t.status,
                    timestamp: new Date().toISOString().replace("T", " ").substring(0, 16),
                    attached_file: t.attachedFile || "invoice_copy.pdf"
                })
            })
            .then(() => {
                console.log(`Live rejection update dispatched to ${t.departmentId} Google Sheet webhook!`);
            })
            .catch(err => {
                console.error("Google Sheets Hook failed:", err);
            });
        }

        showToast(`Ticket ${t.id} rejected.`);
        setDbState("bills", bills);
        renderInboxQueue();
        updateInboxCountBadge();
    }
}

function renderCategoryBifurcation(deptFilter) {
    const container = document.getElementById("category-progress-container");
    if (!container) return;
    container.innerHTML = "";

    // List of standard categories
    const categoriesList = [
        "Water Supply",
        "Electronics",
        "Logistics",
        "Electricity",
        "Office Supplies",
        "Occasionals",
        "Others"
    ];

    // Filter paid bills
    let paidBills = bills.filter(b => b.status === "Paid");
    if (deptFilter) {
        paidBills = paidBills.filter(b => b.departmentId === deptFilter);
    }

    // Find the max expenditure in any single category to scale the mini progress bar
    let categoryTotals = {};
    categoriesList.forEach(cat => {
        categoryTotals[cat] = paidBills.filter(b => b.category === cat).reduce((sum, b) => sum + b.amount, 0);
    });
    
    const maxSpent = Math.max(...Object.values(categoryTotals), 1); // Avoid division by zero

    categoriesList.forEach(cat => {
        const spent = categoryTotals[cat];
        const percent = Math.min(Math.round((spent / maxSpent) * 100), 100);

        const card = document.createElement("div");
        card.className = "category-spend-card animate-fade-in";
        card.innerHTML = `
            <div class="category-card-header">
                <span class="category-card-title">${cat}</span>
                <span class="category-card-amount">₹${spent.toLocaleString('en-IN', {minimumFractionDigits: 0})}</span>
            </div>
            <div class="category-mini-track">
                <div class="category-mini-fill" style="width: ${percent}%;"></div>
            </div>
        `;
        container.appendChild(card);
    });
}

// ==========================================================================
// 11. COLLABORATIVE B2B VENDOR ENGINE & INTEGRATIONS
// ==========================================================================

function switchSandboxTab(tabName) {
    const sbAdmins = document.getElementById("sb-tab-admins");
    const sbVendors = document.getElementById("sb-tab-vendors");
    const contentAdmins = document.getElementById("sb-content-admins");
    const contentVendors = document.getElementById("sb-content-vendors");
    
    if (sbAdmins && sbVendors && contentAdmins && contentVendors) {
        sbAdmins.classList.toggle("active", tabName === "admins");
        sbVendors.classList.toggle("active", tabName === "vendors");
        contentAdmins.classList.toggle("hidden", tabName !== "admins");
        contentVendors.classList.toggle("hidden", tabName !== "vendors");
    }
}

function closeLedgerModal() {
    document.getElementById("ledger-modal").classList.add("hidden");
}

function closeInvoiceModal() {
    document.getElementById("invoice-modal").classList.add("hidden");
}

function toggleNetworkStatus() {
    const toggle = document.getElementById("network-toggle-input");
    const badge = document.getElementById("network-status-badge");
    
    if (toggle.checked) {
        isPwaOffline = false;
        badge.innerText = "ONLINE";
        badge.style.color = "var(--accent-emerald)";
        
        if (offlineSyncQueue.length > 0) {
            triggerPwaSync();
        } else {
            showToast("PWA Online. Cloud database is in sync.");
        }
    } else {
        isPwaOffline = true;
        badge.innerText = "OFFLINE";
        badge.style.color = "var(--accent-red)";
        showToast("PWA Offline. Submissions will be cached locally on this device.");
    }
}

function triggerPwaSync() {
    const modal = document.getElementById("pwa-sync-overlay-modal");
    const fill = document.getElementById("pwa-sync-progress-bar");
    const statusText = document.getElementById("pwa-sync-status-text");
    
    if (!modal || !fill || !statusText) return;

    modal.classList.remove("hidden");
    fill.style.width = "0%";
    statusText.innerText = "Connecting to cloud server...";
    
    let progress = 0;
    const syncTimer = setInterval(() => {
        progress += Math.floor(Math.random() * 15) + 12;
        if (progress > 100) progress = 100;
        
        fill.style.width = `${progress}%`;
        
        if (progress >= 40 && progress < 80) {
            statusText.innerText = `Synchronizing ${offlineSyncQueue.length} cached tickets...`;
        } else if (progress >= 80 && progress < 100) {
            statusText.innerText = "Rebuilding department balance metrics...";
        } else if (progress >= 100) {
            statusText.innerText = "Sync completed successfully!";
        }
        
        if (progress >= 100) {
            clearInterval(syncTimer);
            setTimeout(() => {
                offlineSyncQueue.forEach(ticket => {
                    bills.push(ticket);
                });
                offlineSyncQueue = [];
                setDbState("bills", bills);
                
                modal.classList.add("hidden");
                showToast("Offline tickets successfully synced to main control panel!");
                
                renderCurrentScreen();
                updateInboxCountBadge();
            }, 600);
        }
    }, 180);
}

// Legacy SMTP outbox rendering and email previews have been completely dismantled.

function renderOrderLedger(billId) {
    const b = bills.find(x => x.id === billId);
    if (!b) return;

    const modal = document.getElementById("ledger-modal");
    const modalTitle = document.getElementById("ledger-modal-title");
    const modalBody = document.getElementById("ledger-modal-body");

    if (!modal || !modalBody) return;

    modalTitle.innerText = `Audit Ledger: ${b.id}`;

    // Get vendor past completed orders (excluding this one)
    const vendorPastBills = bills.filter(x => x.vendorName === b.vendorName && x.status === "Paid" && x.id !== b.id);
    let pastBillsHtml = "";
    if (vendorPastBills.length > 0) {
        pastBillsHtml = `
            <div style="margin-top:1.5rem; border-top:1px solid rgba(255,255,255,0.08); padding-top:1.25rem;">
                <h4 style="font-size:0.9rem; font-weight:600; color:#fff; margin-bottom:0.75rem;">Vendor History Directory (${b.vendorName})</h4>
                <div class="users-table-wrapper" style="max-height:160px; overflow-y:auto; border:1px solid rgba(255,255,255,0.05); border-radius:10px;">
                    <table class="glass-table" style="font-size:0.75rem;">
                        <thead>
                            <tr>
                                <th>Order Ref</th>
                                <th>Date</th>
                                <th>Category</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${vendorPastBills.map(x => `
                                <tr>
                                    <td><strong>${x.id}</strong></td>
                                    <td><code>${x.createdAt}</code></td>
                                    <td>${x.category}</td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    } else {
        pastBillsHtml = `
            <div style="margin-top:1.5rem; border-top:1px solid rgba(255,255,255,0.08); padding-top:1.25rem;">
                <h4 style="font-size:0.9rem; font-weight:600; color:#fff; margin-bottom:0.5rem;">Vendor History Directory (${b.vendorName || 'N/A'})</h4>
                <p style="font-size:0.75rem; color:var(--text-muted); font-style:italic;">No other completed past transactions on record for this vendor.</p>
            </div>
        `;
    }

    // Build timeline HTML
    let timelineHtml = "";
    if (b.history && b.history.length > 0) {
        timelineHtml = `
            <div class="ledger-timeline-container" style="position:relative; padding-left:1.5rem; margin-top:0.75rem;">
                <div style="position:absolute; left:5px; top:10px; bottom:10px; width:2px; background:rgba(255,255,255,0.1); border-left:2px dotted rgba(255,255,255,0.25);"></div>
                ${b.history.map((h, index) => `
                    <div class="ledger-timeline-item" style="position:relative; margin-bottom:1rem; animation: slideIn 0.3s ease forwards; animation-delay: ${index * 0.1}s;">
                        <div style="position:absolute; left:-23px; top:4px; width:10px; height:10px; border-radius:50%; background:var(--accent-purple); box-shadow:0 0 8px var(--accent-purple);"></div>
                        <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:0.15rem;">
                            <span style="font-size:0.8rem; font-weight:600; color:#fff;">${h.step}</span>
                            <span style="font-size:0.65rem; color:var(--text-muted);"><code>${h.time}</code></span>
                        </div>
                        <div style="font-size:0.75rem; color:var(--text-secondary); line-height:1.4;">
                            <strong>${h.user}:</strong> ${h.desc}
                        </div>
                    </div>
                `).join("")}
            </div>
        `;
    } else {
        timelineHtml = `<p style="font-size:0.75rem; color:var(--text-muted); font-style:italic;">No historical audit logs recorded for this ticket.</p>`;
    }

    // Combine everything into modalBody
    modalBody.innerHTML = `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:1.5rem;">
            <!-- Left Panel: Particulars and details -->
            <div style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); padding:1rem; border-radius:12px;">
                <h4 style="font-size:0.9rem; font-weight:600; color:#fff; border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:0.5rem; margin-bottom:0.75rem;">Order Particulars</h4>
                <div style="display:flex; flex-direction:column; gap:0.5rem; font-size:0.8rem;">
                    <div><span style="color:var(--text-muted);">Acquired by:</span> <strong style="color:#fff;">${b.employeeName}</strong></div>
                    <div><span style="color:var(--text-muted);">Category Group:</span> <strong style="color:#fff;">${b.category}</strong></div>
                    <div><span style="color:var(--text-muted);">Department:</span> <strong style="color:#fff;">${departments.find(d => d.id === b.departmentId)?.name || b.departmentId}</strong></div>
                    <div><span style="color:var(--text-muted);">Assigned Supplier:</span> <strong style="color:var(--accent-blue);">${b.vendorName || "Not Set"}</strong></div>
                    <div><span style="color:var(--text-muted);">Saved Gmail ID:</span> <strong style="color:#fff;">${b.vendorEmail || "N/A"}</strong></div>
                    <div><span style="color:var(--text-muted);">Contact Phone:</span> <strong style="color:#fff;">${b.vendorPhone || "N/A"}</strong></div>
                    <div><span style="color:var(--text-muted);">GSTIN Coordinates:</span> <strong style="color:var(--accent-emerald); font-family:monospace;">${b.vendorGstin || "N/A"}</strong></div>
                    <div><span style="color:var(--text-muted);">Payout Details:</span> <strong style="color:var(--accent-emerald); font-family:monospace;">${b.vendorPayout || "N/A"}</strong></div>
                    <div><span style="color:var(--text-muted);">Created On:</span> <code>${b.createdAt}</code></div>
                    <div style="margin-top:0.25rem;"><span style="color:var(--text-muted);">Particulars Description:</span> 
                        <p style="margin-top:0.25rem; font-size:0.75rem; line-height:1.4; color:var(--text-secondary); background:rgba(0,0,0,0.15); padding:0.5rem; border-radius:6px;">${b.description || 'N/A'}</p>
                    </div>
                    <div>
                        <span style="color:var(--text-muted);">Proof Attachment:</span> 
                        ${b.attachedFile === "N/A" || !b.attachedFile ? `
                            <span style="color:var(--text-muted);">N/A</span>
                        ` : `
                            <a href="javascript:void(0)" onclick="viewAttachedFile('${b.attachedFileData || ""}', '${b.attachedFile}', '${b.id}')" style="color:var(--accent-purple); font-weight:600; text-decoration:underline; cursor:pointer; font-family:monospace;">📎 ${b.attachedFile}</a>
                        `}
                    </div>
                    ${b.items && b.items.length > 0 ? `
                    <div style="margin-top:0.5rem; background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); padding:0.5rem; border-radius:8px;">
                        <span style="color:var(--text-muted); font-size:0.65rem; font-weight:700; text-transform:uppercase; display:block; margin-bottom:0.25rem;">Items Mapped</span>
                        <div style="display:flex; flex-direction:column; gap:0.25rem;">
                            ${b.items.map(it => `
                                <div style="display:flex; justify-content:space-between; font-size:0.75rem; color:#fff;">
                                    <span>• ${it.name}</span>
                                    <span style="font-weight:700; color:var(--accent-purple);">Qty: ${it.quantity}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    ` : ''}
                </div>
            </div>

            <!-- Right Panel: Dotted workflow timeline -->
            <div style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); padding:1rem; border-radius:12px; display:flex; flex-direction:column;">
                <h4 style="font-size:0.9rem; font-weight:600; color:#fff; border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:0.5rem; margin-bottom:0.75rem;">Sequential Audit Timeline</h4>
                <div style="flex:1; overflow-y:auto; max-height:260px; padding-right:0.25rem;">
                    ${timelineHtml}
                </div>
            </div>
        </div>

        ${pastBillsHtml}

        <!-- Control Buttons -->
        <div style="display:flex; justify-content:flex-end; gap:0.5rem; margin-top:1.5rem; border-top:1px solid rgba(255,255,255,0.08); padding-top:1rem;">
            <button class="btn btn-secondary btn-sm" onclick="renderScannedInvoice('${b.id}')" style="display:flex; align-items:center; gap:0.25rem;">
                📄 Monospaced Invoice Doc
            </button>
            <button class="btn btn-primary btn-sm" onclick="window.print()" style="display:flex; align-items:center; gap:0.25rem; background:linear-gradient(135deg, var(--accent-purple), var(--accent-blue)); border:none;">
                🖨 Print Official Audit Ledger
            </button>
        </div>
    `;

    modal.classList.remove("hidden");
}

function renderScannedInvoice(billId) {
    const b = bills.find(x => x.id === billId);
    if (!b) return;

    const modal = document.getElementById("invoice-modal");
    const modalBody = document.getElementById("invoice-modal-body");

    if (!modal || !modalBody) return;

    let itemsMonoText = "";
    if (b.items && b.items.length > 0) {
        itemsMonoText = "ITEMS ORDERED:\n" + b.items.map(it => ` - ${it.name} (Qty: ${it.quantity})`).join("\n") + "\n==================================================\n";
    }

    modalBody.innerHTML = `
        <pre style="white-space:pre-wrap; font-size:0.75rem; margin:0; line-height:1.35; background:#fff; color:#000; padding:0.5rem; font-family:'Courier New', monospace;">
==================================================
                 SGC PROCUREMENT
             OFFICIAL PURCHASE ORDER
==================================================
TICKET REFERENCE : ${b.id}
DATE OF DISPATCH : ${b.createdAt}
DEPARTMENT       : ${departments.find(d => d.id === b.departmentId)?.name || b.departmentId}
ACQUIRED BY      : ${b.employeeName}
==================================================
SUPPLIER CREDENTIALS:
NAME     : ${b.vendorName || "UNSPECIFIED"}
MAIL ID  : ${b.vendorEmail || "N/A"}
PHONE NO : ${b.vendorPhone || "N/A"}
GSTIN    : ${b.vendorGstin || "N/A"}
PAYOUT   : ${b.vendorPayout || "N/A"}
==================================================
${itemsMonoText}PARTICULARS:
${b.description || "Utility / Supply Procurement Order"}

==================================================
STATUS           : ${b.status.toUpperCase()}
SECURE REFERENCE : MD5_SGC_${b.id}_VALIDATED
==================================================
        </pre>
        <div style="display:flex; justify-content:flex-end; gap:0.5rem; margin-top:1.5rem; border-top:1px solid #000; padding-top:0.75rem;">
            <button class="btn btn-primary btn-sm" onclick="window.print()" style="background:#000; border-color:#000; color:#fff;">Print Receipt</button>
        </div>
    `;

    modal.classList.remove("hidden");
}

function exportAuditLedgerCsv() {
    if (!currentUser) {
        showToast("⚠️ Please sign in to export CSV ledger.");
        return;
    }

    let exportBills = bills;

    if (currentUser.role === "Department Admin") {
        // Mapped strictly to their department only (no overlap)
        exportBills = bills.filter(b => b.departmentId === currentUser.departmentId);
    } else if (currentUser.role === "Head Admin") {
        // Head admin can see all; respects current dashboard selector
        if (currentDashboardDeptFilter !== "ALL") {
            exportBills = bills.filter(b => b.departmentId === currentDashboardDeptFilter);
        }
    } else {
        showToast("⚠️ CSV download not available for your role.");
        return;
    }

    let csv = "Ticket ID,Date,Employee Name,Department,Category of Items Requested,Items Requested,Vendor Name,Vendor Email,Vendor Phone,Vendor GSTIN,Status,Description,Total Bill\n";
    exportBills.forEach(b => {
        const itemsStr = b.items && b.items.length > 0
            ? b.items.map(item => `${item.name} (Qty: ${item.quantity})`).join(", ")
            : "";
        const totalBillVal = (b.totalBillAmount !== null && b.totalBillAmount !== undefined) ? b.totalBillAmount : "";
        csv += `"${b.id}","${b.createdAt}","${b.employeeName.replace(/"/g, '""')}","${b.departmentId}","${b.category}","${itemsStr.replace(/"/g, '""')}","${(b.vendorName || '').replace(/"/g, '""')}","${b.vendorEmail || ''}","${b.vendorPhone || ''}","${b.vendorGstin || ''}","${b.status}","${(b.description || '').replace(/"/g, '""')}","${totalBillVal}"\n`;
    });
    
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);

    const timestamp = new Date().toISOString().split("T")[0];
    let fileName = `sgc_procure_audit_ledger_${timestamp}.csv`;
    if (currentUser.role === "Department Admin") {
        const deptNames = {
            "DEP-FOREX": "Equity_and_Forex",
            "DEP-SALES": "Sales",
            "DEP-ANKIT": "Ankit_Sir",
            "DEP-PRANAV": "Pranav_Sir"
        };
        const safeName = deptNames[currentUser.departmentId] || "Department";
        fileName = `SGC_${safeName}_CSV_Report_${timestamp}.csv`;
    } else if (currentUser.role === "Head Admin" && currentDashboardDeptFilter !== "ALL") {
        const deptNames = {
            "DEP-FOREX": "Equity_and_Forex",
            "DEP-SALES": "Sales",
            "DEP-ANKIT": "Ankit_Sir",
            "DEP-PRANAV": "Pranav_Sir"
        };
        const safeName = deptNames[currentDashboardDeptFilter] || "Department";
        fileName = `SGC_${safeName}_CSV_Report_${timestamp}.csv`;
    } else {
        fileName = `SGC_Master_CSV_Report_${timestamp}.csv`;
    }

    link.setAttribute("download", fileName);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`✅ CSV Audit Ledger downloaded successfully! (${exportBills.length} rows)`);
}

function handleDashboardDeptFilterChange(deptId) {
    currentDashboardDeptFilter = deptId;
    renderDashboard();
}

function handleLoginSubmit(e) {
    e.preventDefault();
    const usernameInput = document.getElementById("login-username");
    const passwordInput = document.getElementById("login-password");
    if (!usernameInput || !passwordInput) return;
    
    loginWithCredentials(usernameInput.value, passwordInput.value);
}

function handlePaidSubmit(billId) {
    if (!currentUser || (currentUser.role !== "Head Admin" && currentUser.role !== "Department Admin")) {
        showToast("⚠️ Access Denied: Only Department Admins and the Head Admin can record payments.");
        return;
    }

    const t = bills.find(bill => bill.id === billId);
    if (!t) return;

    const amountInput = document.getElementById(`paid-bill-amount-${billId}`);
    if (!amountInput || !amountInput.value || parseFloat(amountInput.value) <= 0) {
        showToast("⚠️ Please enter a valid total bill amount greater than zero.");
        return;
    }

    const totalBill = parseFloat(amountInput.value);
    t.totalBillAmount = totalBill;
    t.status = "Paid"; // Transition to Paid state

    t.history.push({
        step: "PO Settled & Paid",
        user: currentUser.name,
        time: new Date().toISOString().replace("T", " ").substring(0, 16),
        desc: `Total bill amount of ₹${totalBill.toLocaleString('en-IN', {minimumFractionDigits: 2})} recorded for this purchase order. Status updated to Paid.`
    });

    setDbState("bills", bills);
    showToast(`✅ Total bill amount of ₹${totalBill.toLocaleString('en-IN', {minimumFractionDigits: 2})} saved for ${t.id}`);
    renderCurrentScreen();
}

function openAddVendorModal() {
    document.getElementById("add-vendor-modal").classList.remove("hidden");
}

function closeAddVendorModal() {
    document.getElementById("add-vendor-modal").classList.add("hidden");
    document.getElementById("add-vendor-form").reset();
}

function openEditVendorModal(vendorId) {
    const v = vendors.find(x => x.id === vendorId);
    if (!v) return;

    document.getElementById("edit-vendor-id").value = v.id;
    document.getElementById("edit-vendor-name").value = v.name;
    document.getElementById("edit-vendor-cat").value = v.category;
    document.getElementById("edit-vendor-phone").value = v.phone || "";
    document.getElementById("edit-vendor-email").value = v.email || "";
    document.getElementById("edit-vendor-gstin").value = v.gstin || "";
    document.getElementById("edit-vendor-payout").value = v.payout || "";
    document.getElementById("edit-vendor-contact").value = v.contactPerson || "";
    document.getElementById("edit-vendor-address").value = v.address || "";
    document.getElementById("edit-vendor-city").value = v.city || "";
    document.getElementById("edit-vendor-state").value = v.state || "";
    document.getElementById("edit-vendor-pan").value = v.pan || "";
    document.getElementById("edit-vendor-bank").value = v.bankAccount || "";
    document.getElementById("edit-vendor-ifsc").value = v.ifscCode || "";

    document.getElementById("edit-vendor-modal").classList.remove("hidden");
}

function closeEditVendorModal() {
    document.getElementById("edit-vendor-modal").classList.add("hidden");
    document.getElementById("edit-vendor-form").reset();
}

function handleEditVendorSubmit(e) {
    e.preventDefault();
    const id = document.getElementById("edit-vendor-id").value;
    const name = document.getElementById("edit-vendor-name").value.trim();
    const category = document.getElementById("edit-vendor-cat").value;
    const phone = document.getElementById("edit-vendor-phone").value.trim();
    const email = document.getElementById("edit-vendor-email").value.trim();
    const gstin = document.getElementById("edit-vendor-gstin").value.trim();
    const payout = document.getElementById("edit-vendor-payout").value.trim();
    const contactPerson = document.getElementById("edit-vendor-contact").value.trim();
    const address = document.getElementById("edit-vendor-address").value.trim();
    const city = document.getElementById("edit-vendor-city").value.trim();
    const state = document.getElementById("edit-vendor-state").value.trim();
    const pan = document.getElementById("edit-vendor-pan").value.trim();
    const bankAccount = document.getElementById("edit-vendor-bank").value.trim();
    const ifscCode = document.getElementById("edit-vendor-ifsc").value.trim();

    const v = vendors.find(x => x.id === id);
    if (!v) return;

    v.name = name;
    v.category = category;
    v.phone = phone;
    v.email = email;
    v.gstin = gstin;
    v.payout = payout;
    v.contactPerson = contactPerson;
    v.address = address;
    v.city = city;
    v.state = state;
    v.pan = pan;
    v.bankAccount = bankAccount;
    v.ifscCode = ifscCode;

    setDbState("vendors", vendors);
    showToast(`Supplier "${name}" registry details updated!`);
    closeEditVendorModal();
    renderCurrentScreen();
}

function viewVendorDetails(vendorId) {
    const v = vendors.find(x => x.id === vendorId);
    if (!v) return;
    const modal = document.getElementById("vendor-detail-modal");
    const body = document.getElementById("vendor-detail-modal-body");
    if (!modal || !body) return;

    body.innerHTML = `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:1.25rem;">
            <div style="grid-column:1/-1; display:flex; align-items:center; gap:1rem; padding-bottom:1rem; border-bottom:1px solid rgba(255,255,255,0.08);">
                <div style="width:52px; height:52px; border-radius:14px; background:linear-gradient(135deg, var(--accent-purple), var(--accent-blue)); display:flex; align-items:center; justify-content:center; font-size:1.25rem; font-weight:700; color:#fff;">${v.name.substring(0,2).toUpperCase()}</div>
                <div>
                    <div style="font-size:1.15rem; font-weight:700; color:#fff;">${v.name}</div>
                    <div style="font-size:0.8rem; color:var(--text-secondary);">${v.category} \u2022 ${v.status || 'Active'}</div>
                </div>
            </div>
            <div class="vendor-detail-field">
                <span class="vendor-detail-label">Phone Number</span>
                <span class="vendor-detail-value">${v.phone || '\u2014'}</span>
            </div>
            <div class="vendor-detail-field">
                <span class="vendor-detail-label">Email Address</span>
                <span class="vendor-detail-value">${v.email || '\u2014'}</span>
            </div>
            <div class="vendor-detail-field">
                <span class="vendor-detail-label">Contact Person</span>
                <span class="vendor-detail-value">${v.contactPerson || '\u2014'}</span>
            </div>
            <div class="vendor-detail-field">
                <span class="vendor-detail-label">Registered Address</span>
                <span class="vendor-detail-value">${v.address || '\u2014'}</span>
            </div>
            <div class="vendor-detail-field">
                <span class="vendor-detail-label">City</span>
                <span class="vendor-detail-value">${v.city || '\u2014'}</span>
            </div>
            <div class="vendor-detail-field">
                <span class="vendor-detail-label">State</span>
                <span class="vendor-detail-value">${v.state || '\u2014'}</span>
            </div>
            <div style="grid-column:1/-1; border-top:1px solid rgba(255,255,255,0.06); margin-top:0.25rem; padding-top:1rem;">
                <div style="font-size:0.8rem; font-weight:600; color:var(--accent-purple); margin-bottom:0.75rem;">Financial & Tax Information</div>
            </div>
            <div class="vendor-detail-field">
                <span class="vendor-detail-label">GSTIN</span>
                <span class="vendor-detail-value" style="font-family:monospace;">${v.gstin || '\u2014'}</span>
            </div>
            <div class="vendor-detail-field">
                <span class="vendor-detail-label">PAN Number</span>
                <span class="vendor-detail-value" style="font-family:monospace;">${v.pan || '\u2014'}</span>
            </div>
            <div class="vendor-detail-field">
                <span class="vendor-detail-label">Bank Account</span>
                <span class="vendor-detail-value" style="font-family:monospace;">${v.bankAccount || '\u2014'}</span>
            </div>
            <div class="vendor-detail-field">
                <span class="vendor-detail-label">IFSC Code</span>
                <span class="vendor-detail-value" style="font-family:monospace;">${v.ifscCode || '\u2014'}</span>
            </div>
            <div class="vendor-detail-field">
                <span class="vendor-detail-label">Payout (UPI/Bank)</span>
                <span class="vendor-detail-value" style="font-family:monospace;">${v.payout || '\u2014'}</span>
            </div>
            <div class="vendor-detail-field">
                <span class="vendor-detail-label">Registered Date</span>
                <span class="vendor-detail-value">${v.registeredDate || '\u2014'}</span>
            </div>
        </div>
    `;
    modal.classList.remove("hidden");
}

function closeVendorDetailModal() {
    document.getElementById("vendor-detail-modal").classList.add("hidden");
}

function resetDatabaseAndSeedVendors() {
    localStorage.clear();
    sessionStorage.clear();
    showToast("Database completely reset & reseeded! Refreshing...");
    setTimeout(() => {
        location.reload();
    }, 800);
}

// Bind all methods globally to window for HTML event handlers
window.handleApproveVendorChange = handleApproveVendorChange;
window.handleDirectSignoff = handleDirectSignoff;
window.handlePaidSubmit = handlePaidSubmit;
window.renderCategoryBifurcation = renderCategoryBifurcation;
window.switchSandboxTab = switchSandboxTab;
window.quickLogin = quickLogin;
window.closeLedgerModal = closeLedgerModal;
window.closeInvoiceModal = closeInvoiceModal;
window.toggleNetworkStatus = toggleNetworkStatus;
window.toggleSpreadsheetView = toggleSpreadsheetView;
window.renderLiveSpreadsheet = renderLiveSpreadsheet;
window.addPublicTicketItemRow = addPublicTicketItemRow;
window.deletePublicTicketItemRow = deletePublicTicketItemRow;
window.renderOrderLedger = renderOrderLedger;
window.renderScannedInvoice = renderScannedInvoice;
window.exportAuditLedgerCsv = exportAuditLedgerCsv;
window.handleDashboardDeptFilterChange = handleDashboardDeptFilterChange;
window.handleLoginSubmit = handleLoginSubmit;
window.loginWithCredentials = loginWithCredentials;
window.saveZapierWebhook = saveZapierWebhook;
window.testZapierWebhook = testZapierWebhook;
window.renderZapierSettings = renderZapierSettings;
window.renderVendorsScreen = renderVendorsScreen;
window.handleAddVendorSubmit = handleAddVendorSubmit;
window.handleQuickAddVendorSubmit = handleQuickAddVendorSubmit;
window.handleDeleteVendor = handleDeleteVendor;
window.resetDatabaseAndSeedVendors = resetDatabaseAndSeedVendors;
window.openAddVendorModal = openAddVendorModal;
window.closeAddVendorModal = closeAddVendorModal;
window.openEditVendorModal = openEditVendorModal;
window.closeEditVendorModal = closeEditVendorModal;
window.handleEditVendorSubmit = handleEditVendorSubmit;
window.viewVendorDetails = viewVendorDetails;
window.closeVendorDetailModal = closeVendorDetailModal;

// ============================================================
//  EXCEL EXPORT ENGINE — Department-Partitioned .xlsx Downloads
// ============================================================

/**
 * Converts a bills array to the corporate Excel column structure.
 * Columns: PO Reference | Date Stamp | Employee Name | Category of Items Requested | Items Requested | Expense Description | Approval Status
 */
function billsToExcelRows(billsList) {
    return billsList.map(b => {
        // Clean description: extract first meaningful line or truncate
        let desc = b.description || "";
        // Remove "Requisition Particulars:\n" prefix if present
        desc = desc.replace(/^Requisition Particulars:\s*/i, "").trim();
        // Convert bullet items to comma-separated on single line
        desc = desc.replace(/\n•\s*/g, ", ").replace(/^,\s*/, "").trim();
        if (desc.length > 250) desc = desc.substring(0, 247) + "...";

        // Map items array into a clean comma-separated list
        const itemsStr = b.items && b.items.length > 0
            ? b.items.map(item => `${item.name} (Qty: ${item.quantity})`).join(", ")
            : "";

        return {
            "PO Reference": b.billNumber || b.id || "",
            "Date Stamp": b.createdAt || "",
            "Employee Name": b.employeeName || "",
            "Category of Items Requested": b.category || "",
            "Items Requested": itemsStr,
            "Expense Description": desc,
            "Approval Status": b.status || "",
            "Total Bill": (b.totalBillAmount !== null && b.totalBillAmount !== undefined) ? b.totalBillAmount : ""
        };
    });
}

/**
 * Master Excel download function — role-based filtering.
 * - Head Admin: downloads a 4-tab workbook (one per department)
 * - Department Admin: downloads a single-sheet workbook with only their department's tickets
 */
function downloadExcelReport() {
    if (!currentUser) {
        showToast("⚠️ Please sign in to download Excel reports.");
        return;
    }

    if (typeof XLSX === "undefined") {
        showToast("❌ Excel engine (SheetJS) not loaded. Check that xlsx.full.min.js is in the project folder.", 8000);
        return;
    }

    const allBills = getDbState("bills", DEFAULT_BILLS);
    const deptMap = {
        "DEP-FOREX": "Equity_Forex_Dept",
        "DEP-SALES": "Sales_Dept",
        "DEP-ANKIT": "Ankit_Sir_Dept",
        "DEP-PRANAV": "Pranav_Sir_Dept"
    };
    const deptDisplayNames = {
        "DEP-FOREX": "Equity and Forex Department",
        "DEP-SALES": "Sales Department",
        "DEP-ANKIT": "Ankit Sir Department",
        "DEP-PRANAV": "Pranav Sir Department"
    };

    const wb = XLSX.utils.book_new();
    const timestamp = new Date().toISOString().split("T")[0];

    if (currentUser.role === "Head Admin") {
        // HEAD ADMIN: 4 separate tabs — one per department
        let totalRows = 0;
        const deptIds = ["DEP-FOREX", "DEP-SALES", "DEP-ANKIT", "DEP-PRANAV"];

        deptIds.forEach(deptId => {
            const deptBills = allBills.filter(b => b.departmentId === deptId);
            const rows = billsToExcelRows(deptBills);
            totalRows += rows.length;

            const ws = XLSX.utils.json_to_sheet(rows.length > 0 ? rows : [
                { "PO Reference": "", "Date Stamp": "", "Employee Name": "", "Category of Items Requested": "", "Items Requested": "", "Expense Description": "No transactions recorded", "Approval Status": "", "Total Bill": "" }
            ]);

            // Set column widths for corporate formatting
            ws["!cols"] = [
                { wch: 16 },  // PO Reference
                { wch: 14 },  // Date Stamp
                { wch: 22 },  // Employee Name
                { wch: 30 },  // Category of Items Requested
                { wch: 45 },  // Items Requested
                { wch: 45 },  // Expense Description
                { wch: 30 },  // Approval Status
                { wch: 18 }   // Total Bill
            ];

            XLSX.utils.book_append_sheet(wb, ws, deptMap[deptId]);
        });

        const fileName = `SGC_Master_Procurement_Report_${timestamp}.xlsx`;
        XLSX.writeFile(wb, fileName);
        showToast(`✅ Master Excel downloaded! ${totalRows} total rows across 4 department tabs.`);
        console.log(`[EXCEL ENGINE] Head Admin downloaded: ${fileName} (${totalRows} rows, 4 tabs)`);

    } else if (currentUser.role === "Department Admin") {
        // DEPARTMENT ADMIN: Single sheet — their department only
        const deptId = currentUser.departmentId;
        const deptBills = allBills.filter(b => b.departmentId === deptId);
        const rows = billsToExcelRows(deptBills);

        const ws = XLSX.utils.json_to_sheet(rows.length > 0 ? rows : [
            { "PO Reference": "", "Date Stamp": "", "Employee Name": "", "Category of Items Requested": "", "Items Requested": "", "Expense Description": "No transactions recorded", "Approval Status": "", "Total Bill": "" }
        ]);

        ws["!cols"] = [
            { wch: 16 },  // PO Reference
            { wch: 14 },  // Date Stamp
            { wch: 22 },  // Employee Name
            { wch: 30 },  // Category of Items Requested
            { wch: 45 },  // Items Requested
            { wch: 45 },  // Expense Description
            { wch: 30 },  // Approval Status
            { wch: 18 }   // Total Bill
        ];

        const sheetName = deptMap[deptId] || "Department_Data";
        const deptDisplayName = deptDisplayNames[deptId] || "Department";
        XLSX.utils.book_append_sheet(wb, ws, sheetName);

        const safeDeptName = deptDisplayName.replace(/\s+/g, "_").replace(/[^a-zA-Z0-9_]/g, "");
        const fileName = `SGC_${safeDeptName}_Report_${timestamp}.xlsx`;
        XLSX.writeFile(wb, fileName);
        showToast(`✅ ${deptDisplayName} Excel downloaded! ${rows.length} transaction rows.`);
        console.log(`[EXCEL ENGINE] Dept Admin downloaded: ${fileName} (${rows.length} rows)`);

    } else {
        showToast("⚠️ Excel download not available for your role.");
    }
}

window.downloadExcelReport = downloadExcelReport;

// ============================================================
//  SMTP EMAIL ENGINE — Credential Management
// ============================================================

function saveSmtpCredentials() {
    const emailInput = document.getElementById("smtp-sender-email");
    const passwordInput = document.getElementById("smtp-sender-password");
    
    const email = emailInput ? emailInput.value.trim() : "";
    const password = passwordInput ? passwordInput.value.trim() : "";

    if (!email || !email.includes("@")) {
        showToast("⚠️ Please enter a valid Gmail address.");
        return;
    }
    if (!password || password.replace(/\s/g, "").length < 8) {
        showToast("⚠️ Please enter a valid App Password (at least 8 characters).");
        return;
    }

    // Remove spaces from App Password (Google formats it as "xxxx xxxx xxxx xxxx")
    const cleanPassword = password.replace(/\s/g, "");

    localStorage.setItem("sgc_smtp_sender_email", email);
    localStorage.setItem("sgc_smtp_sender_password", cleanPassword);
    
    showToast(`✅ Gmail SMTP credentials saved for ${email}`);
    refreshEmailEngineStatus();
}

function testSmtpEmail() {
    const senderEmail = localStorage.getItem("sgc_smtp_sender_email");
    const senderPassword = localStorage.getItem("sgc_smtp_sender_password");

    if (!senderEmail || !senderPassword) {
        showToast("⚠️ Save your Gmail credentials first before testing.");
        return;
    }

    showToast("🧪 Sending test email to your own Gmail...");

    fetch("http://localhost:8090/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            sender_email: senderEmail,
            sender_password: senderPassword,
            recipient_email: senderEmail, // Send to yourself
            subject: "SGC Procurement Pro - Email Engine Test",
            body: "SUCCESS! Your SGC Procurement Pro email engine is working correctly.\n\nThis is a test email sent from your local PowerShell server via Gmail SMTP.\n\nWhen you approve a purchase order, the vendor will receive a professional email just like this one.\n\nTimestamp: " + new Date().toLocaleString('en-IN') + "\n\nRegards,\nSGC Procurement System"
        })
    })
    .then(response => response.json())
    .then(result => {
        if (result.success) {
            showToast(`✅ Test email DELIVERED! Check your inbox at ${senderEmail}`);
            const statusEl = document.getElementById("email-engine-status");
            if (statusEl) {
                statusEl.style.background = "rgba(0,255,127,0.15)";
                statusEl.style.color = "#00ff7f";
                statusEl.style.border = "1px solid rgba(0,255,127,0.3)";
                statusEl.innerHTML = `<span>✅</span> <span>Email engine VERIFIED and working! Test email sent to ${senderEmail}</span>`;
            }
        } else {
            showToast(`❌ Test FAILED: ${result.message}`, 10000);
        }
    })
    .catch(err => {
        showToast("❌ Could not reach email server. Is serve.ps1 running?", 8000);
        console.error("[EMAIL ENGINE TEST]", err);
    });
}

function clearSmtpCredentials() {
    localStorage.removeItem("sgc_smtp_sender_email");
    localStorage.removeItem("sgc_smtp_sender_password");
    
    const emailInput = document.getElementById("smtp-sender-email");
    const passwordInput = document.getElementById("smtp-sender-password");
    if (emailInput) emailInput.value = "";
    if (passwordInput) passwordInput.value = "";
    
    showToast("🗑️ Email credentials cleared.");
    refreshEmailEngineStatus();
}

function refreshEmailEngineStatus() {
    const statusEl = document.getElementById("email-engine-status");
    const emailInput = document.getElementById("smtp-sender-email");
    const passwordInput = document.getElementById("smtp-sender-password");

    const savedEmail = localStorage.getItem("sgc_smtp_sender_email");
    const savedPassword = localStorage.getItem("sgc_smtp_sender_password");

    // Populate fields if saved
    if (emailInput && savedEmail) emailInput.value = savedEmail;
    if (passwordInput && savedPassword) passwordInput.value = "••••••••••••••••";

    if (statusEl) {
        if (savedEmail && savedPassword) {
            statusEl.style.background = "rgba(0,255,127,0.15)";
            statusEl.style.color = "#00ff7f";
            statusEl.style.border = "1px solid rgba(0,255,127,0.3)";
            statusEl.innerHTML = `<span>✅</span> <span>Configured — Emails will be sent from <strong>${savedEmail}</strong></span>`;
        } else {
            statusEl.style.background = "rgba(255,87,87,0.15)";
            statusEl.style.color = "#ff5757";
            statusEl.style.border = "1px solid rgba(255,87,87,0.3)";
            statusEl.innerHTML = `<span>⚠️</span> <span>Not configured — emails will NOT be sent until you set this up.</span>`;
        }
    }
}

// Auto-refresh email status when settings tab opens
document.addEventListener("DOMContentLoaded", () => {
    // Observe when email settings tab becomes visible
    const observer = new MutationObserver(() => {
        const emailTab = document.getElementById("tab-settings-email");
        if (emailTab && emailTab.classList.contains("active")) {
            refreshEmailEngineStatus();
        }
    });
    const settingsSection = document.getElementById("screen-settings");
    if (settingsSection) {
        observer.observe(settingsSection, { subtree: true, attributes: true, attributeFilter: ["class"] });
    }
});

window.saveSmtpCredentials = saveSmtpCredentials;
window.testSmtpEmail = testSmtpEmail;
window.clearSmtpCredentials = clearSmtpCredentials;
window.refreshEmailEngineStatus = refreshEmailEngineStatus;
