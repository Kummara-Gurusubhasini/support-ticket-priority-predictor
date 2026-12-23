
// Sample Customer Support Ticket Data
// Later we can connect this dashboard to the Flask API.

const tickets = [
    {
        id: "TKT001",
        customer: "Rahul",
        age: 25,
        product: "Laptop",
        type: "Technical Issue",
        subject: "Laptop not starting",
        status: "Open",
        priority: "High",
        channel: "Email"
    },
    {
        id: "TKT002",
        customer: "Priya",
        age: 30,
        product: "Mobile",
        type: "Billing Inquiry",
        subject: "Payment issue",
        status: "Closed",
        priority: "Medium",
        channel: "Phone"
    },
    {
        id: "TKT003",
        customer: "Arjun",
        age: 22,
        product: "Headphones",
        type: "Product Inquiry",
        subject: "Product details",
        status: "Pending",
        priority: "Low",
        channel: "Chat"
    },
    {
        id: "TKT004",
        customer: "Sneha",
        age: 28,
        product: "Laptop",
        type: "Technical Issue",
        subject: "Screen problem",
        status: "Open",
        priority: "Critical",
        channel: "Email"
    },
    {
        id: "TKT005",
        customer: "Kiran",
        age: 35,
        product: "Tablet",
        type: "Refund Request",
        subject: "Refund not received",
        status: "Closed",
        priority: "High",
        channel: "Social Media"
    },
    {
        id: "TKT006",
        customer: "Anjali",
        age: 26,
        product: "Mobile",
        type: "Technical Issue",
        subject: "Battery problem",
        status: "Pending",
        priority: "Medium",
        channel: "Chat"
    },
    {
        id: "TKT007",
        customer: "Vijay",
        age: 32,
        product: "Laptop",
        type: "Billing Inquiry",
        subject: "Wrong bill",
        status: "Open",
        priority: "High",
        channel: "Phone"
    },
    {
        id: "TKT008",
        customer: "Divya",
        age: 24,
        product: "Headphones",
        type: "Product Inquiry",
        subject: "Warranty details",
        status: "Closed",
        priority: "Low",
        channel: "Email"
    },
    {
        id: "TKT009",
        customer: "Manoj",
        age: 29,
        product: "Tablet",
        type: "Refund Request",
        subject: "Refund delay",
        status: "Open",
        priority: "Critical",
        channel: "Chat"
    },
    {
        id: "TKT010",
        customer: "Keerthi",
        age: 27,
        product: "Mobile",
        type: "Technical Issue",
        subject: "Network issue",
        status: "Pending",
        priority: "Medium",
        channel: "Social Media"
    }
];

// Calculate dashboard statistics
function updateStatistics() {
    document.getElementById("totalTickets").textContent = tickets.length;

    document.getElementById("openTickets").textContent =
        tickets.filter(ticket => ticket.status === "Open").length;

    document.getElementById("closedTickets").textContent =
        tickets.filter(ticket => ticket.status === "Closed").length;

    document.getElementById("pendingTickets").textContent =
        tickets.filter(ticket => ticket.status === "Pending").length;

    document.getElementById("highPriorityTickets").textContent =
        tickets.filter(ticket =>
            ticket.priority === "High" || ticket.priority === "Critical"
        ).length;
}

// Count ticket categories
function countBy(property) {
    const counts = {};

    tickets.forEach(ticket => {
        const value = ticket[property];
        counts[value] = (counts[value] || 0) + 1;
    });

    return {
        labels: Object.keys(counts),
        values: Object.values(counts)
    };
}

// Chart colors
const chartColors = [
    "#17365D",
    "#2878B5",
    "#5B9BD5",
    "#8DB9E2",
    "#B4C7E7"
];

// Store chart objects
const charts = {};

// Create chart
function createChart(canvasId, property, chartType) {
    const data = countBy(property);
    const canvas = document.getElementById(canvasId);

    if (!canvas) return;

    if (charts[canvasId]) {
        charts[canvasId].destroy();
    }

    charts[canvasId] = new Chart(canvas, {
        type: chartType,
        data: {
            labels: data.labels,
            datasets: [{
                data: data.values,
                backgroundColor: chartColors,
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: "bottom"
                }
            }
        }
    });
}

// Display recent tickets
function displayRecentTickets() {
    const tableBody = document.getElementById("recentTickets");

    if (!tableBody) return;

    tableBody.innerHTML = "";

    tickets.slice(0, 5).forEach(ticket => {
        const row = document.createElement("tr");

        const values = [
            ticket.id,
            ticket.customer,
            ticket.subject,
            ticket.status,
            ticket.priority
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        tableBody.appendChild(row);
    });
}

// Load dashboard
function loadDashboard() {
    updateStatistics();

    createChart("statusChart", "status", "doughnut");
    createChart("priorityChart", "priority", "doughnut");
    createChart("typeChart", "type", "bar");
    createChart("channelChart", "channel", "bar");

    displayRecentTickets();
}

// Run dashboard
loadDashboard();
