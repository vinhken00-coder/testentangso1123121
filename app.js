// app.js

// --- Mock Data ---
const dashboardData = {
    revenue: "$142,500",
    revenueTrend: "up",
    revenueGrowth: "+12.5%",
    bookings: 1284,
    bookingsTrend: "up",
    bookingsGrowth: "+8.2%",
    hosts: 452,
    hostsTrend: "down",
    hostsGrowth: "-1.4%",
    guests: 892,
    guestsTrend: "up",
    guestsGrowth: "+24%"
};

const recentBookings = [
    { guest: "John Doe", guestInitials: "JD", host: "Elena Rodriguez", dates: "Oct 12 - Oct 15", amount: "$1,240.00", status: "confirmed" },
    { guest: "Alice Smith", guestInitials: "AS", host: "Marcus Chen", dates: "Oct 14 - Oct 20", amount: "$2,100.00", status: "pending" },
    { guest: "Robert Johnson", guestInitials: "RJ", host: "Sarah Jenkins", dates: "Oct 11 - Oct 12", amount: "$450.00", status: "cancelled" },
    { guest: "Emma Watson", guestInitials: "EW", host: "Elena Rodriguez", dates: "Oct 18 - Oct 22", amount: "$1,850.00", status: "confirmed" },
    { guest: "Michael Chang", guestInitials: "MC", host: "David Kim", dates: "Oct 25 - Oct 30", amount: "$3,200.00", status: "confirmed" }
];

const topHosts = [
    { name: "Elena Rodriguez", properties: 24, rating: 4.98, image: "https://ui-avatars.com/api/?name=Elena+Rodriguez&background=FF5A5F&color=fff" },
    { name: "Marcus Chen", properties: 12, rating: 4.95, image: "https://ui-avatars.com/api/?name=Marcus+Chen&background=00A699&color=fff" },
    { name: "Sarah Jenkins", properties: 18, rating: 4.92, image: "https://ui-avatars.com/api/?name=Sarah+Jenkins&background=FC642D&color=fff" }
];

const allHosts = [
    ...topHosts,
    { name: "David Kim", properties: 8, rating: 4.88, image: "https://ui-avatars.com/api/?name=David+Kim&background=3182CE&color=fff" },
    { name: "Anna Smith", properties: 5, rating: 4.75, image: "https://ui-avatars.com/api/?name=Anna+Smith&background=805AD5&color=fff" },
    { name: "James Wilson", properties: 15, rating: 4.85, image: "https://ui-avatars.com/api/?name=James+Wilson&background=38A169&color=fff" }
];

const allGuests = [
    { name: "John Doe", bookings: 12, spent: "$14,500", image: "https://ui-avatars.com/api/?name=John+Doe&background=E2E8F0&color=2D3748" },
    { name: "Alice Smith", bookings: 5, spent: "$6,200", image: "https://ui-avatars.com/api/?name=Alice+Smith&background=E2E8F0&color=2D3748" },
    { name: "Robert Johnson", bookings: 2, spent: "$850", image: "https://ui-avatars.com/api/?name=Robert+Johnson&background=E2E8F0&color=2D3748" },
    { name: "Emma Watson", bookings: 8, spent: "$11,200", image: "https://ui-avatars.com/api/?name=Emma+Watson&background=E2E8F0&color=2D3748" },
];

// --- DOM Elements ---
const appContent = document.getElementById('app-content');
const navItems = document.querySelectorAll('.nav-item[data-view]');
const sidebarToggle = document.getElementById('sidebar-toggle');
const sidebar = document.getElementById('sidebar');

// --- Sidebar Logic ---
sidebarToggle.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
});

// --- Router Logic ---
function navigateTo(viewId) {
    // Update Active Class in Nav
    navItems.forEach(item => {
        if(item.dataset.view === viewId) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Render View
    appContent.className = 'content-area fade-in';
    // Trigger reflow to restart animation
    void appContent.offsetWidth; 

    switch(viewId) {
        case 'dashboard':
            renderDashboard();
            break;
        case 'hosts':
            renderHosts();
            break;
        case 'guests':
            renderGuests();
            break;
        case 'bookings':
            renderBookings();
            break;
        case 'analytics':
            renderAnalytics();
            break;
        default:
            renderDashboard();
    }
}

// Event Listeners for Nav
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const viewId = item.dataset.view;
        if(viewId) navigateTo(viewId);
    });
});

// --- Render Functions ---

function renderDashboard() {
    appContent.innerHTML = `
        <div class="header-actions">
            <div>
                <h1 class="h1-title">Dashboard Overview</h1>
                <p class="subtitle">Welcome back, Admin. Here's what's happening today.</p>
            </div>
            <div class="action-buttons">
                <button class="btn btn-outline">
                    <span class="material-symbols-outlined">calendar_today</span>
                    Last 30 Days
                </button>
                <button class="btn btn-outline">
                    <span class="material-symbols-outlined">download</span>
                    Export
                </button>
            </div>
        </div>

        <div class="metrics-grid">
            <div class="card metric-card">
                <div class="metric-header">
                    <div class="metric-icon blue"><span class="material-symbols-outlined">payments</span></div>
                    <div class="metric-trend ${dashboardData.revenueTrend}">
                        <span class="material-symbols-outlined">trending_${dashboardData.revenueTrend}</span>
                        ${dashboardData.revenueGrowth}
                    </div>
                </div>
                <div class="metric-label">Total Revenue</div>
                <div class="metric-value">${dashboardData.revenue}</div>
            </div>
            <div class="card metric-card">
                <div class="metric-header">
                    <div class="metric-icon orange"><span class="material-symbols-outlined">book_online</span></div>
                    <div class="metric-trend ${dashboardData.bookingsTrend}">
                        <span class="material-symbols-outlined">trending_${dashboardData.bookingsTrend}</span>
                        ${dashboardData.bookingsGrowth}
                    </div>
                </div>
                <div class="metric-label">Total Bookings</div>
                <div class="metric-value">${dashboardData.bookings.toLocaleString()}</div>
            </div>
            <div class="card metric-card">
                <div class="metric-header">
                    <div class="metric-icon purple"><span class="material-symbols-outlined">verified_user</span></div>
                    <div class="metric-trend ${dashboardData.hostsTrend}">
                        <span class="material-symbols-outlined">trending_${dashboardData.hostsTrend}</span>
                        ${dashboardData.hostsGrowth}
                    </div>
                </div>
                <div class="metric-label">Active Hosts</div>
                <div class="metric-value">${dashboardData.hosts}</div>
            </div>
            <div class="card metric-card">
                <div class="metric-header">
                    <div class="metric-icon green"><span class="material-symbols-outlined">person_add</span></div>
                    <div class="metric-trend ${dashboardData.guestsTrend}">
                        <span class="material-symbols-outlined">trending_${dashboardData.guestsTrend}</span>
                        ${dashboardData.guestsGrowth}
                    </div>
                </div>
                <div class="metric-label">New Guests</div>
                <div class="metric-value">${dashboardData.guests}</div>
            </div>
        </div>

        <div class="dashboard-grid">
            <div class="card chart-container">
                <div class="chart-header">
                    <h3 class="section-title">Revenue Growth</h3>
                    <div class="chart-legend">
                        <div class="legend-item"><span class="dot primary"></span> Direct</div>
                        <div class="legend-item"><span class="dot secondary"></span> Partner</div>
                    </div>
                </div>
                <div class="chart-bars">
                    ${[30, 50, 40, 70, 60, 90].map(h => `
                        <div class="bar-group">
                            <div class="bar-segment top" style="height: ${h}%"></div>
                            <div class="bar-segment bottom" style="height: ${h/2}%"></div>
                        </div>
                    `).join('')}
                </div>
                <div class="chart-labels">
                    <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                </div>
            </div>

            <div class="card">
                <div class="list-header">
                    <h3 class="section-title">Top Hosts</h3>
                    <a href="#hosts" class="list-link" onclick="navigateTo('hosts')">View All</a>
                </div>
                <div class="host-list">
                    ${topHosts.map(host => `
                        <div class="host-item">
                            <div class="host-info">
                                <img src="${host.image}" alt="${host.name}" class="host-avatar">
                                <div class="host-details">
                                    <h4>${host.name}</h4>
                                    <p>${host.properties} Properties</p>
                                </div>
                            </div>
                            <div class="host-rating">
                                <span class="material-symbols-outlined">star</span>
                                ${host.rating}
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div class="rating-summary">
                    <p>Platform Average Rating</p>
                    <div class="rating-score">
                        <h3>4.82</h3>
                        <span>+0.05 vs last mo</span>
                    </div>
                </div>
            </div>
        </div>

        <div class="card table-container" style="padding: 0;">
            <div class="table-header-flex">
                <h3 class="section-title" style="margin: 0;">Recent Bookings</h3>
                <div class="filter-group">
                    <button class="filter-btn active">All</button>
                    <button class="filter-btn">Confirmed</button>
                    <button class="filter-btn">Pending</button>
                </div>
            </div>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Guest Name</th>
                        <th>Host Name</th>
                        <th>Booking Dates</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th style="text-align: right;">Action</th>
                    </tr>
                </thead>
                <tbody>
                    ${recentBookings.slice(0, 3).map(booking => `
                        <tr>
                            <td>
                                <div class="user-cell">
                                    <div class="user-initials">${booking.guestInitials}</div>
                                    <span class="user-name">${booking.guest}</span>
                                </div>
                            </td>
                            <td>${booking.host}</td>
                            <td>${booking.dates}</td>
                            <td class="amount">${booking.amount}</td>
                            <td><span class="status-badge ${booking.status}">${booking.status}</span></td>
                            <td style="text-align: right;">
                                <button class="action-btn"><span class="material-symbols-outlined">more_vert</span></button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            <div class="table-footer">
                <p>Showing 1-3 of ${dashboardData.bookings} bookings</p>
                <div class="pagination">
                    <button class="page-btn" disabled><span class="material-symbols-outlined">chevron_left</span></button>
                    <button class="page-btn"><span class="material-symbols-outlined">chevron_right</span></button>
                </div>
            </div>
        </div>
    `;
}

function renderHosts() {
    appContent.innerHTML = `
        <div class="view-header">
            <div>
                <h1 class="h1-title">Host Management</h1>
                <p class="subtitle">Manage property owners and their portfolios</p>
            </div>
            <div class="view-controls">
                <input type="text" class="search-input" placeholder="Search hosts...">
                <button class="btn btn-primary"><span class="material-symbols-outlined">person_add</span> Add Host</button>
            </div>
        </div>

        <div class="entity-grid">
            ${allHosts.map(host => `
                <div class="entity-card">
                    <img src="${host.image}" alt="${host.name}" class="host-avatar">
                    <h3 class="entity-name">${host.name}</h3>
                    <span class="entity-role">Property Host</span>
                    <div class="entity-stats">
                        <div class="stat-item">
                            <span class="stat-val">${host.properties}</span>
                            <span class="stat-lbl">Properties</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-val" style="color: #F6AD55; display:flex; align-items:center; gap:2px;">
                                <span class="material-symbols-outlined" style="font-size:16px; font-variation-settings: 'FILL' 1;">star</span>
                                ${host.rating}
                            </span>
                            <span class="stat-lbl">Rating</span>
                        </div>
                    </div>
                    <div class="entity-actions">
                        <button class="btn btn-outline btn-full">View Profile</button>
                        <button class="btn btn-primary btn-full">Message</button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderGuests() {
    appContent.innerHTML = `
        <div class="view-header">
            <div>
                <h1 class="h1-title">Guest Management</h1>
                <p class="subtitle">Manage travelers and booking history</p>
            </div>
            <div class="view-controls">
                <input type="text" class="search-input" placeholder="Search guests...">
            </div>
        </div>

        <div class="entity-grid">
            ${allGuests.map(guest => `
                <div class="entity-card">
                    <img src="${guest.image}" alt="${guest.name}" class="host-avatar" style="border-radius: 16px;">
                    <h3 class="entity-name">${guest.name}</h3>
                    <span class="entity-role">Guest</span>
                    <div class="entity-stats">
                        <div class="stat-item">
                            <span class="stat-val">${guest.bookings}</span>
                            <span class="stat-lbl">Past Trips</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-val" style="color: var(--primary);">${guest.spent}</span>
                            <span class="stat-lbl">Total Spent</span>
                        </div>
                    </div>
                    <div class="entity-actions">
                        <button class="btn btn-outline btn-full">History</button>
                        <button class="btn btn-primary btn-full">Contact</button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderBookings() {
    appContent.innerHTML = `
        <div class="view-header">
            <div>
                <h1 class="h1-title">Bookings Log</h1>
                <p class="subtitle">All reservations across properties</p>
            </div>
            <div class="view-controls">
                <button class="btn btn-primary"><span class="material-symbols-outlined">add</span> New Booking</button>
            </div>
        </div>
        
        <div class="card table-container" style="padding: 0;">
            <div class="table-header-flex">
                <div class="filter-group">
                    <button class="filter-btn active">All Bookings</button>
                    <button class="filter-btn">Upcoming</button>
                    <button class="filter-btn">Past</button>
                    <button class="filter-btn">Cancelled</button>
                </div>
                <input type="text" class="search-input" placeholder="Search ID, Guest...">
            </div>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Guest Name</th>
                        <th>Host Name</th>
                        <th>Booking Dates</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th style="text-align: right;">Action</th>
                    </tr>
                </thead>
                <tbody>
                    ${recentBookings.map(booking => `
                        <tr>
                            <td>
                                <div class="user-cell">
                                    <div class="user-initials">${booking.guestInitials}</div>
                                    <span class="user-name">${booking.guest}</span>
                                </div>
                            </td>
                            <td>${booking.host}</td>
                            <td>${booking.dates}</td>
                            <td class="amount">${booking.amount}</td>
                            <td><span class="status-badge ${booking.status}">${booking.status}</span></td>
                            <td style="text-align: right;">
                                <button class="action-btn"><span class="material-symbols-outlined">more_vert</span></button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function renderAnalytics() {
    appContent.innerHTML = `
        <div class="view-header">
            <div>
                <h1 class="h1-title">Platform Analytics</h1>
                <p class="subtitle">Deep dive into revenue, network effect, and performance</p>
            </div>
            <div class="view-controls">
                <button class="btn btn-outline">
                    <span class="material-symbols-outlined">download</span> Export Report
                </button>
            </div>
        </div>

        <div class="dashboard-grid">
            <div class="card chart-container">
                <div class="chart-header">
                    <h3 class="section-title">Network Growth (Hosts vs Guests)</h3>
                    <div class="chart-legend">
                        <div class="legend-item"><span class="dot primary"></span> Hosts</div>
                        <div class="legend-item"><span class="dot secondary"></span> Guests</div>
                    </div>
                </div>
                <div class="chart-bars" style="align-items: center;">
                    <p style="color: var(--text-muted); width: 100%; text-align: center;">Interactive Chart Visualization Area</p>
                </div>
            </div>

            <div class="card">
                <h3 class="section-title">Revenue Streams</h3>
                <div style="display:flex; flex-direction:column; gap: 16px; margin-top:24px;">
                    <div>
                        <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:14px;">
                            <span>Host Fees (3%)</span>
                            <span style="font-weight:700;">$42,750</span>
                        </div>
                        <div style="width:100%; height:8px; background:var(--bg-main); border-radius:4px; overflow:hidden;">
                            <div style="width:30%; height:100%; background:var(--primary);"></div>
                        </div>
                    </div>
                    <div>
                        <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:14px;">
                            <span>Guest Fees (14%)</span>
                            <span style="font-weight:700;">$99,750</span>
                        </div>
                        <div style="width:100%; height:8px; background:var(--bg-main); border-radius:4px; overflow:hidden;">
                            <div style="width:70%; height:100%; background:var(--secondary);"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    // Read hash from URL if exists to load specific view, otherwise default to dashboard
    const hash = window.location.hash.substring(1);
    if(hash && ['dashboard', 'hosts', 'guests', 'bookings', 'analytics'].includes(hash)) {
        navigateTo(hash);
    } else {
        navigateTo('dashboard');
    }
});
