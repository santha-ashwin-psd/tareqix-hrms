/* ==========================================================
   TAREQIX HRMS | LIVE DASHBOARD  (Frappe Page version)
   API: tareqix_hrms.api.dashboard.get_dashboard_data
   All rendering is restricted to the dashboard root element.
   ========================================================== */

frappe.pages['tareqix-dasboard'].on_page_load = function (wrapper) {

    const page = frappe.ui.make_app_page({
        parent: wrapper,
        title: __('Tareqix Dashboard'),
        single_column: true
    });

    // Render tareqix_dasboard.html into the page
    // (Frappe registers the page .html file as a template named after the page)
    const tpl = frappe.templates['tareqix-dasboard'] || frappe.templates['tareqix_dasboard'] || '';
    $(tpl).appendTo(page.main);

    const root = page.main[0].querySelector('#tx-dashboard');

    if (!root) {
        console.error("Tareqix: dashboard HTML template not found");
        return;
    }

    txInitDashboard(root);
};


function txInitDashboard(root) {

    "use strict";

    // ------------------------------------------------------
    // 1. CONFIGURATION
    // ------------------------------------------------------

    const API =
        "tareqix_hrms.api.dashboard.get_dashboard_data";

    const PERIOD = "Monthly";


    // ------------------------------------------------------
    // 2. ELEMENT HELPERS
    // ------------------------------------------------------

    function el(id) {
        return root.querySelector("#" + id);
    }

    function set(id, value) {

        const node = el(id);

        if (!node || value === undefined || value === null) {
            return;
        }

        node.textContent = value;

    }

    function num(value) {

        const n = Number(value);

        return Number.isFinite(n) ? n : 0;

    }

    function safe(value) {

        return String(value ?? "").replace(
            /[&<>"']/g,
            c => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[c]
        );

    }


    // ------------------------------------------------------
    // 3. DONUT CHART
    // ------------------------------------------------------

    function donut(id, values, colors) {

        const node = el(id);

        if (!node) return;

        const total = values.reduce(
            (sum, value) => sum + num(value),
            0
        );

        if (!total) {

            node.style.background = "#e9f0ee";

            return;
        }

        let position = 0;

        const parts = values.map((value, index) => {

            const start = position;

            position += num(value) / total * 100;

            return `${colors[index]} ${start}% ${position}%`;

        });

        node.style.background =
            `conic-gradient(${parts.join(",")})`;

    }


    // ------------------------------------------------------
    // 4. WORKFORCE
    // ------------------------------------------------------

    function renderWorkforce(d) {

        set("tx-workforce-total", d.workforce_total);

        set("tx-direct-count", d.direct_employees);

        set("tx-vendor-count", d.vendor_staff);

        set("tx-deployed-count", d.deployed);

        set("tx-bench-count", d.on_bench);

        set(
            "tx-present-mini",
            `${num(d.present)} / ${num(d.workforce_total)}`
        );

        set(
            "tx-expiring-mini",
            num(d.expired_documents) +
            num(d.expiring_7_days) +
            num(d.expiring_30_days)
        );

        donut(
            "tx-workforce-donut",
            [
                d.direct_employees,
                d.vendor_staff
            ],
            [
                "#f5c84d",
                "#5be0b7"
            ]
        );

    }


    // ------------------------------------------------------
    // 5. KPI CARDS
    // ------------------------------------------------------

    function renderKPIs(d) {

        set("tx-active-employees", d.active_employees);

        set("tx-vendor-staff", d.vendor_staff);

        set("tx-deployed-today", d.deployed);

        set("tx-on-bench", d.on_bench);

        set("tx-draft-slips", d.draft_salary_slips);

        set(
            "tx-employees-short",
            `${num(d.active_employees)} records`
        );

        set(
            "tx-attendance-short",
            `${num(d.attendance_records)} records`
        );

        set(
            "tx-payroll-short",
            `${num(d.payroll_entries)} records`
        );

        set(
            "tx-slips-short",
            `${num(d.salary_slips)} records`
        );

        set(
            "tx-payroll-due",
            d.payroll_due || "—"
        );

    }


    // ------------------------------------------------------
    // 6. ATTENDANCE
    // ------------------------------------------------------

    function renderAttendance(d) {

        const present = num(d.present);

        const late = num(d.late);

        const absent = num(d.absent);

        const leave = num(d.on_leave);

        const total = present + late + absent + leave;

        const percentage = total
            ? Math.round(present / total * 100)
            : 0;

        set(
            "tx-attendance-percent",
            percentage + "%"
        );

        set("tx-present-count", present);

        set("tx-late-count", late);

        set("tx-absent-count", absent);

        set("tx-leave-count", leave);

        donut(
            "tx-attendance-donut",
            [present, late, absent, leave],
            [
                "#10b88d",
                "#f4c84d",
                "#fa6b5e",
                "#9bb1ac"
            ]
        );

    }


    // ------------------------------------------------------
    // 7. DOCUMENT EXPIRY
    // ------------------------------------------------------

    function renderExpiry(d) {

        set("tx-expired-count", d.expired_documents);

        set("tx-within7-count", d.expiring_7_days);

        set("tx-within30-count", d.expiring_30_days);

        const container = el("tx-expiry-list");

        if (!container) return;

        const rows = d.expiry_rows || [];

        if (!rows.length) {

            container.innerHTML = `
                <div class="tx-expiry-row">
                    <span>
                        <b>No upcoming expiry records</b>
                        <small>No matching expiry dates found</small>
                    </span>
                </div>
            `;

            return;
        }

        container.innerHTML = rows.map(row => {

            let css = "";

            if (row.severity === "expired") {
                css = "danger";
            }

            if (row.severity === "safe") {
                css = "success";
            }

            return `
                <div class="tx-expiry-row">

                    <i>${safe(row.initials)}</i>

                    <span>
                        <b>${safe(row.employee)}</b>
                        <small>${safe(row.document)}</small>
                    </span>

                    <em class="${css}">
                        ${safe(row.due_label)}
                    </em>

                </div>
            `;

        }).join("");

    }


    // ------------------------------------------------------
    // 8. COMPANY BREAKDOWN
    // ------------------------------------------------------

    function renderCompanies(d) {

        const companies = d.company_breakdown || [];

        set(
            "tx-company-total",
            d.company_employee_total
        );

        const colors = [
            "#2784e9",
            "#7bb4f5",
            "#9270fa",
            "#10b88d",
            "#f4bd37"
        ];

        donut(
            "tx-company-donut",
            companies.map(c => c.count),
            colors
        );

        const container = el("tx-company-legend");

        if (!container) return;

        container.innerHTML = companies.map((c, i) => {

            return `
                <p>
                    <i class="tx-dot ${i === 0 ? "blue-dot" : "light-blue"}"></i>
                    ${safe(c.company)}
                    <b>${num(c.count)}</b>
                </p>
            `;

        }).join("");

    }


    // ------------------------------------------------------
    // 9. NET PAY CHART
    // ------------------------------------------------------

    function renderPayroll(points) {

        const svg = el("tx-payroll-chart");

        if (!svg) return;

        // 9.1 - EMPTY DATA HANDLING
        if (!points || !points.length) {

            svg.innerHTML = `
                <text
                    x="450"
                    y="80"
                    text-anchor="middle"
                    fill="#829793"
                    font-size="12">
                    No submitted salary slip data available
                </text>
            `;

            return;
        }

        // 9.2 - CHART DIMENSIONS
        const left = 30;
        const right = 890;
        const top = 15;
        const bottom = 140;

        const width = right - left;
        const height = bottom - top;

        // 9.3 - CALCULATE MAXIMUM VALUE
        const max = Math.max(
            1,
            ...points.map(p => num(p.value))
        ) * 1.2;

        // 9.4 - FORMAT CURRENCY
        const formatAmount = value => {

            return num(value).toLocaleString(undefined, {
                minimumFractionDigits: 0,
                maximumFractionDigits: 3
            });

        };

        // 9.5 - CALCULATE POINT COORDINATES
        const coords = points.map((p, i) => ({

            x: points.length === 1
                ? (left + right) / 2
                : left + i * width / (points.length - 1),

            y: bottom - num(p.value) / max * height,

            value: num(p.value),

            label: p.label

        }));

        // 9.6 - CREATE LINE
        const line = coords.map((p, i) => {

            return `${i ? "L" : "M"} ${p.x} ${p.y}`;

        }).join(" ");

        const area = points.length > 1 ? `
            ${line}
            L ${coords[coords.length - 1].x} ${bottom}
            L ${coords[0].x} ${bottom}
            Z
        ` : "";

        // 9.7 - GRID LINES
        let grid = "";

        [0, 0.33, 0.66, 1].forEach(level => {

            const y = bottom - level * height;

            grid += `
                <line
                    x1="${left}"
                    y1="${y}"
                    x2="${right}"
                    y2="${y}"
                    stroke="#e8f0ed"
                />

                <text
                    x="0"
                    y="${y + 3}"
                    fill="#829793"
                    font-size="8">
                    ${Math.round(max * level / 1000)}K
                </text>
            `;

        });

        // 9.8 - SINGLE RECORD DISPLAY (bar instead of a tiny dot)
        let chartContent = "";

        if (points.length === 1) {

            const p = coords[0];

            const barWidth = 36;

            const barHeight = Math.max(
                2,
                bottom - p.y
            );

            const valueY = Math.max(
                11,
                p.y - 12
            );

            chartContent = `

                <rect
                    x="${p.x - barWidth / 2}"
                    y="${p.y}"
                    width="${barWidth}"
                    height="${barHeight}"
                    rx="5"
                    fill="#00a781"
                    opacity="0.9">

                    <title>
                        ${safe(p.label)}: ${formatAmount(p.value)} OMR
                    </title>

                </rect>

                <text
                    x="${p.x}"
                    y="${valueY}"
                    text-anchor="middle"
                    fill="#087d65"
                    font-size="11"
                    font-weight="600">

                    ${formatAmount(p.value)} OMR

                </text>

                <text
                    x="${p.x}"
                    y="158"
                    text-anchor="middle"
                    fill="#829793"
                    font-size="9">

                    ${safe(p.label)}

                </text>

            `;

        }

        // 9.9 - MULTIPLE RECORD DISPLAY (line chart)
        else {

            let dots = "";

            coords.forEach(p => {

                dots += `

                    <circle
                        cx="${p.x}"
                        cy="${p.y}"
                        r="3"
                        fill="#fff"
                        stroke="#00a781"
                        stroke-width="1.7">

                        <title>
                            ${safe(p.label)}: ${formatAmount(p.value)} OMR
                        </title>

                    </circle>

                    <text
                        x="${p.x}"
                        y="158"
                        text-anchor="middle"
                        fill="#829793"
                        font-size="8">

                        ${safe(p.label)}

                    </text>

                `;

            });

            chartContent = `

                <path
                    d="${area}"
                    fill="url(#tx-payroll-gradient)"
                />

                <path
                    d="${line}"
                    fill="none"
                    stroke="#00a781"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />

                ${dots}

            `;

        }

        // 9.10 - RENDER FINAL CHART
        svg.innerHTML = `

            <defs>

                <linearGradient
                    id="tx-payroll-gradient"
                    x1="0"
                    x2="0"
                    y1="0"
                    y2="1">

                    <stop
                        offset="0%"
                        stop-color="#00aa83"
                        stop-opacity=".28"
                    />

                    <stop
                        offset="100%"
                        stop-color="#00aa83"
                        stop-opacity=".02"
                    />

                </linearGradient>

            </defs>

            ${grid}

            ${chartContent}

        `;

    }


    // ------------------------------------------------------
    // 10. DEPLOYMENTS
    // ------------------------------------------------------

    function renderSites(d) {

        const sites = d.sites || [];

        const container = el("tx-sites-list");

        if (!container) return;

        const maximum = Math.max(
            1,
            ...sites.map(s => num(s.count))
        );

        container.innerHTML = sites.map(site => {

            const percentage =
                num(site.count) / maximum * 100;

            return `
                <div>

                    <span>${safe(site.site)}</span>

                    <i>
                        <b style="width:${percentage}%"></b>
                    </i>

                    <strong>${num(site.count)}</strong>

                </div>
            `;

        }).join("");

        set(
            "tx-site-subtitle",
            `${num(d.deployed)} workers on site today`
        );

        set(
            "tx-bench-note",
            `${num(d.on_bench)} workers on bench can fill open requests`
        );

    }


    // ------------------------------------------------------
    // 11. PENDING APPROVALS
    // ------------------------------------------------------

    function renderPending(d) {

        const container = el("tx-pending-list");

        if (!container) return;

        const items = d.pending || [];

        const colors = [
            "blue",
            "green",
            "purple",
            "red"
        ];

        container.innerHTML = items.map((item, i) => {

            return `
                <div>
                    <i class="${colors[i % 4]}">•</i>
                    <span>${safe(item.label)}</span>
                    <b>${num(item.count)}</b>
                </div>
            `;

        }).join("");

    }


    // ------------------------------------------------------
    // 12. RECENT ACTIVITY
    // ------------------------------------------------------

    function renderActivities(d) {

        const container = el("tx-activity-list");

        if (!container) return;

        const items = d.activities || [];

        const colors = [
            "green",
            "amber",
            "blue",
            "red",
            "purple"
        ];

        container.innerHTML = items.map((item, i) => {

            return `
                <div>
                    <i class="${colors[i % 5]}">•</i>

                    <span>
                        <b>${safe(item.title)}</b>
                        <small>${safe(item.subtitle)}</small>
                    </span>
                </div>
            `;

        }).join("");

    }


    // ------------------------------------------------------
    // 13. GREETING
    // ------------------------------------------------------

    function renderGreeting() {

        const hour = new Date().getHours();

        const greeting = hour < 12
            ? "Good morning"
            : hour < 17
                ? "Good afternoon"
                : "Good evening";

        const username =
            frappe.session.user_fullname || "User";

        set(
            "tx-greeting",
            `${greeting}, ${username}`
        );

        const today = frappe.datetime.get_today();

        set(
            "tx-today-label",
            `${frappe.datetime.str_to_user(today)} · Your workforce at a glance`
        );

        set(
            "tx-attendance-date",
            "Site clock-in, " +
            frappe.datetime.str_to_user(today)
        );

    }


    // ------------------------------------------------------
    // 14. MAIN RENDER FUNCTION
    // ------------------------------------------------------

    function renderDashboard(d) {

        if (!d) return;

        renderGreeting();

        renderWorkforce(d);

        renderKPIs(d);

        renderAttendance(d);

        renderExpiry(d);

        renderCompanies(d);

        renderPayroll(d.payroll_series);

        renderSites(d);

        renderPending(d);

        renderActivities(d);

        console.log(
            "[Tareqix HRMS] Actual dashboard records loaded",
            d
        );

    }


    // ------------------------------------------------------
    // 15. FETCH FROM PYTHON BACKEND
    // ------------------------------------------------------

    function fetchDashboard(period) {

        frappe.call({

            method: API,

            args: {
                period: period || PERIOD
            },

            freeze: false,

            callback: function (response) {

                if (
                    response &&
                    response.message
                ) {

                    renderDashboard(response.message);

                } else {

                    console.error(
                        "[Tareqix HRMS] Empty API response"
                    );

                }

            },

            error: function (error) {

                console.error(
                    "[Tareqix HRMS] Data fetch failed",
                    error
                );

            }

        });

    }


    // ------------------------------------------------------
    // 16. PERIOD BUTTONS
    // ------------------------------------------------------

    function bindPeriods() {

        root.querySelectorAll("[data-period]").forEach(button => {

            if (button.dataset.txDataBound === "1") return;

            button.dataset.txDataBound = "1";

            button.addEventListener("click", function () {

                root.querySelectorAll("[data-period]").forEach(btn => {

                    btn.classList.remove("active");

                });

                this.classList.add("active");

                fetchDashboard(this.dataset.period);

            });

        });

    }


    // ------------------------------------------------------
    // 17. NAVIGATION
    // ------------------------------------------------------

    function bindNavigation() {

        const routes = {

            "Employee": ["List", "Employee", "List"],

            "Attendance": ["List", "Attendance", "List"],

            "Deployments": ["List", "Deployments", "List"],

            "Payroll Entry": ["List", "Payroll Entry", "List"],

            "Salary Slip": ["List", "Salary Slip", "List"],

            "Site Detail": ["List", "Site Detail", "List"],

            "Document Expiry Report": [
                "query-report",
                "Document Expiry Report"
            ]

        };

        root.querySelectorAll("[data-route]").forEach(button => {

            if (button.dataset.txRouteBound === "1") return;

            button.dataset.txRouteBound = "1";

            button.addEventListener("click", function () {

                const route = routes[this.dataset.route] ||
                    ["List", this.dataset.route, "List"];

                frappe.set_route(...route);

            });

        });

    }


    // ------------------------------------------------------
    // 18. INITIALIZE
    // ------------------------------------------------------

    if (!window.frappe || !frappe.call) {

        console.error(
            "[Tareqix HRMS] Frappe API unavailable"
        );

        return;

    }

    bindPeriods();

    bindNavigation();

    renderGreeting();

    // Initial live data fetch
    fetchDashboard(PERIOD);

    console.log(
        "[Tareqix HRMS] Live dashboard connection initialized"
    );


    // ------------------------------------------------------
    // 19. AUTO REFRESH
    // ------------------------------------------------------

    const refreshInterval = 60000;

    const timer = setInterval(() => {

        if (!root.isConnected) {

            clearInterval(timer);

            return;

        }

        const activeButton =
            root.querySelector("[data-period].active");

        const currentPeriod =
            activeButton?.dataset.period || PERIOD;

        fetchDashboard(currentPeriod);

    }, refreshInterval);

}