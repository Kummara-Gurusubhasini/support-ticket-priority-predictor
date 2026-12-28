
const CSV_FILE = "../cleaned_customer_support_tickets.csv";

let allTickets = [];
let filteredTickets = [];
let currentPage = 1;

const rowsPerPage = 10;

// HTML special characters protection
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// CSV parser (supports commas inside quoted values)
function parseCSV(text) {
    const rows = [];
    let row = [];
    let value = "";
    let insideQuotes = false;

    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        const next = text[i + 1];

        if (char === '"' && insideQuotes && next === '"') {
            value += '"';
            i++;
        } else if (char === '"') {
            insideQuotes = !insideQuotes;
        } else if (char === "," && !insideQuotes) {
            row.push(value);
            value = "";
        } else if ((char === "\n" || char === "\r") && !insideQuotes) {
            if (char === "\r" && next === "\n") i++;
            row.push(value);
            if (row.some(cell => cell.trim() !== "")) rows.push(row);
            row = [];
            value = "";
        } else {
            value += char;
        }
    }

    row.push(value);
    if (row.some(cell => cell.trim() !== "")) rows.push(row);

    const headers = rows.shift().map(h => h.trim().replace(/^\uFEFF/, ""));

    return rows.map(row => {
        const ticket = {};
        headers.forEach((header, index) => {
            ticket[header] = (row[index] || "").trim();
        });
        return ticket;
    });
}

// Load actual CSV data
async function loadTickets() {
    const tableBody = document.getElementById("ticketTableBody");

    try {
        const response = await fetch(CSV_FILE);

        if (!response.ok) {
            throw new Error("CSV file could not be loaded.");
        }

        const csvText = await response.text();

        allTickets = parseCSV(csvText);
        filteredTickets = [...allTickets];

        updateSummary();
        populateFilters();
        displayTickets();

    } catch (error) {
        console.error(error);

        tableBody.innerHTML = `
            <tr>
                <td colspan="9">
                    Unable to load ticket data.
                    Please run the project using Live Server
                    and check the CSV file path.
                </td>
            </tr>
        `;
    }
}

// Summary cards
function updateSummary() {
    document.getElementById("totalTickets").textContent =
        allTickets.length;

    document.getElementById("openTickets").textContent =
        allTickets.filter(ticket =>
            ticket["Ticket Status"].toLowerCase() === "open"
        ).length;

    document.getElementById("closedTickets").textContent =
        allTickets.filter(ticket =>
            ticket["Ticket Status"].toLowerCase() === "closed"
        ).length;
}

// Populate filter dropdowns using CSV values
function populateFilters() {
    const filters = [
        { id: "priorityFilter", key: "Ticket Priority" },
        { id: "statusFilter", key: "Ticket Status" },
        { id: "typeFilter", key: "Ticket Type" },
        { id: "channelFilter", key: "Ticket Channel" }
    ];

    filters.forEach(filter => {
        const select = document.getElementById(filter.id);

        const values = [...new Set(
            allTickets.map(ticket => ticket[filter.key])
                .filter(value => value)
        )].sort();

        values.forEach(value => {
            const option = document.createElement("option");
            option.value = value;
            option.textContent = value;
            select.appendChild(option);
        });
    });
}

// Search and filter
function applyFilters() {
    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const priority = document.getElementById("priorityFilter").value;
    const status = document.getElementById("statusFilter").value;
    const type = document.getElementById("typeFilter").value;
    const channel = document.getElementById("channelFilter").value;

    filteredTickets = allTickets.filter(ticket => {
        const searchableText = [
            ticket["Ticket ID"],
            ticket["Customer Name"],
            ticket["Product Purchased"],
            ticket["Ticket Subject"]
        ].join(" ").toLowerCase();

        return searchableText.includes(search) &&
            (!priority || ticket["Ticket Priority"] === priority) &&
            (!status || ticket["Ticket Status"] === status) &&
            (!type || ticket["Ticket Type"] === type) &&
            (!channel || ticket["Ticket Channel"] === channel);
    });

    currentPage = 1;
    displayTickets();
}

// Display ticket table

function displayTickets() {
    const tableBody = document.getElementById("ticketTableBody");
    const start = (currentPage - 1) * rowsPerPage;

    const pageTickets = filteredTickets.slice(
        start,
        start + rowsPerPage
    );

    if (pageTickets.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="9">No tickets found.</td>
            </tr>
        `;
        document.getElementById("pagination").innerHTML = "";
        return;
    }

    tableBody.innerHTML = pageTickets.map((ticket, index) => {
        const priority = ticket["Ticket Priority"] || "";
        const status = ticket["Ticket Status"] || "";

        const priorityClass =
            "priority-" + priority.toLowerCase();

        let statusClass = "status-other";

        if (status.toLowerCase().includes("open")) {
            statusClass = "status-open";
        } else if (status.toLowerCase().includes("closed")) {
            statusClass = "status-closed";
        } else if (status.toLowerCase().includes("pending")) {
            statusClass = "status-pending";
        }

        return `
            <tr>
                <td>${escapeHTML(ticket["Ticket ID"])}</td>
                <td>${escapeHTML(ticket["Customer Name"])}</td>
                <td>${escapeHTML(ticket["Product Purchased"])}</td>
                <td>${escapeHTML(ticket["Ticket Type"])}</td>
                <td>${escapeHTML(ticket["Ticket Subject"])}</td>
                <td>
                    <span class="priority-badge ${escapeHTML(priorityClass)}">
                        ${escapeHTML(priority)}
                    </span>
                </td>
                <td>
                    <span class="status-badge ${statusClass}">
                        ${escapeHTML(status)}
                    </span>
                </td>
                <td>${escapeHTML(ticket["Ticket Channel"])}</td>
                <td>
                    <button class="view-btn" data-index="${start + index}">
                        View
                    </button>
                </td>
            </tr>
        `;
    }).join("");

    displayPagination();
}


    tableBody.innerHTML = pageTickets.map((ticket, index) => `
        <tr>
            <td>${escapeHTML(ticket["Ticket ID"])}</td>
            <td>${escapeHTML(ticket["Customer Name"])}</td>
            <td>${escapeHTML(ticket["Product Purchased"])}</td>
            <td>${escapeHTML(ticket["Ticket Type"])}</td>
            <td>${escapeHTML(ticket["Ticket Subject"])}</td>
            <td>${escapeHTML(ticket["Ticket Priority"])}</td>
            <td>${escapeHTML(ticket["Ticket Status"])}</td>
            <td>${escapeHTML(ticket["Ticket Channel"])}</td>
            <td>
                <button class="view-btn"
                    data-index="${start + index}">
                    View
                </button>
            </td>
        </tr>
    `).join("");

    displayPagination();


// Pagination
function displayPagination() {
    const pagination = document.getElementById("pagination");
    const totalPages = Math.ceil(filteredTickets.length / rowsPerPage);

    pagination.innerHTML = "";

    for (let page = 1; page <= totalPages; page++) {
        const button = document.createElement("button");
        button.textContent = page;

        if (page === currentPage) {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {
            currentPage = page;
            displayTickets();
        });

        pagination.appendChild(button);
    }
}

// View complete ticket details
function viewTicket(index) {
    const ticket = filteredTickets[index];

    if (!ticket) return;

    const details = [
        ["Ticket ID", "Ticket ID"],
        ["Customer Name", "Customer Name"],
        ["Customer Email", "Customer Email"],
        ["Customer Age", "Customer Age"],
        ["Product Purchased", "Product Purchased"],
        ["Ticket Type", "Ticket Type"],
        ["Ticket Subject", "Ticket Subject"],
        ["Ticket Description", "Ticket Description"],
        ["Ticket Status", "Ticket Status"],
        ["Ticket Priority", "Ticket Priority"],
        ["Ticket Channel", "Ticket Channel"],
        ["Date of Purchase", "Date of Purchase"],
        ["First Response Time", "First Response Time"],
        ["Time to Resolution", "Time to Resolution"],
        ["Resolution", "Resolution"]
    ];

    let modal = document.getElementById("ticketModal");

    if (!modal) {
        modal = document.createElement("div");
        modal.id = "ticketModal";

        modal.style.cssText = `
            position:fixed;
            inset:0;
            background:rgba(0,0,0,0.55);
            display:flex;
            align-items:center;
            justify-content:center;
            padding:20px;
            z-index:9999;
        `;

        document.body.appendChild(modal);
    }

    modal.innerHTML = `
        <div style="
            background:white;
            padding:25px;
            border-radius:12px;
            max-width:650px;
            width:100%;
            max-height:85vh;
            overflow-y:auto;
            color:#26344a;
        ">
            <h2 style="color:#142d50;margin-bottom:20px;">
                Ticket Details
            </h2>

            ${details.map(([label, key]) => `
                <p style="padding:9px 0;border-bottom:1px solid #eee;">
                    <strong>${label}:</strong>
                    ${escapeHTML(ticket[key] || "Not available")}
                </p>
            `).join("")}

            <button id="closeModal" class="view-btn"
                style="margin-top:20px;">
                Close
            </button>
        </div>
    `;

    document.getElementById("closeModal").onclick = () => {
        modal.remove();
    };
}

// Event listeners
document.getElementById("searchInput")
    .addEventListener("input", applyFilters);

["priorityFilter", "statusFilter", "typeFilter", "channelFilter"]
    .forEach(id => {
        document.getElementById(id)
            .addEventListener("change", applyFilters);
    });

document.getElementById("ticketTableBody")
    .addEventListener("click", event => {
        const button = event.target.closest(".view-btn");

        if (button) {
            viewTicket(Number(button.dataset.index));
        }
    });

// Start application
loadTickets();

// Clear Filters functionality
document.getElementById("clearFilters")
    .addEventListener("click", () => {

        document.getElementById("searchInput").value = "";
        document.getElementById("priorityFilter").value = "";
        document.getElementById("statusFilter").value = "";
        document.getElementById("typeFilter").value = "";
        document.getElementById("channelFilter").value = "";

        filteredTickets = [...allTickets];
        currentPage = 1;

        displayTickets();
    });
