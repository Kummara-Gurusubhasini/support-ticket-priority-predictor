
// Sample Customer Support Ticket Data
// Later this can be connected to the Flask backend API.

const tickets = [
    { id: "TKT001", age: 25, type: "Technical Issue", subject: "Laptop not starting", status: "Open", priority: "High", channel: "Email", response: 2, resolution: 12 },
    { id: "TKT002", age: 30, type: "Billing Inquiry", subject: "Payment issue", status: "Closed", priority: "Medium", channel: "Phone", response: 1, resolution: 5 },
    { id: "TKT003", age: 22, type: "Product Inquiry", subject: "Product details", status: "Pending", priority: "Low", channel: "Chat", response: 3, resolution: 8 },
    { id: "TKT004", age: 28, type: "Technical Issue", subject: "Screen problem", status: "Open", priority: "Critical", channel: "Email", response: 1, resolution: 18 },
    { id: "TKT005", age: 35, type: "Refund Request", subject: "Refund not received", status: "Closed", priority: "High", channel: "Social Media", response: 4, resolution: 10 },
    { id: "TKT006", age: 26, type: "Technical Issue", subject: "Battery problem", status: "Pending", priority: "Medium", channel: "Chat", response: 2, resolution: 9 },
    { id: "TKT007", age: 32, type: "Billing Inquiry", subject: "Wrong bill", status: "Open", priority: "High", channel: "Phone", response: 3, resolution: 15 },
    { id: "TKT008", age: 24, type: "Product Inquiry", subject: "Warranty details", status: "Closed", priority: "Low", channel: "Email", response: 1, resolution: 4 },
    { id: "TKT009", age: 29, type: "Refund Request", subject: "Refund delay", status: "Open", priority: "Critical", channel: "Chat", response: 2, resolution: 20 },
    { id: "TKT010", age: 27, type: "Technical Issue", subject: "Network issue", status: "Pending", priority: "Medium", channel: "Social Media", response: 3, resolution: 11 }
];

// Calculate average
function calculateAverage(values) {
    if (values.length === 0) return 0;

    const total = values.reduce((sum, value) => sum + value, 0);
    return (total / values.length).toFixed(1);
}

// Update summary cards
function updateAnalyticsCards() {
    const ages = tickets.map(ticket => ticket.age);
    const responses = tickets.map(ticket => ticket.response);
    const resolutions = tickets.map(ticket => ticket.resolution);

    document.getElementById("averageAge").textContent =
        calculateAverage(ages) + " years";

    document.getElementById("averageResponse").textContent =
        calculateAverage(responses) + " hours";

    document.getElementById("averageResolution").textContent =
        calculateAverage(resolutions) + " hours";
}

// Count values for charts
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
const colors = [
    "#17365D",
    "#2878B5",
    "#5B9BD5",
    "#8DB9E2",
    "#B4C7E7"
];

// Store charts
const charts = {};

// Create chart
function createAnalyticsChart(canvasId, property, chartType) {
    const canvas = document.getElementById(canvasId);

    if (!canvas) return;

    const data = countBy(property);

    if (charts[canvasId]) {
        charts[canvasId].destroy();
    }

    charts[canvasId] = new Chart(canvas, {
        type: chartType,
        data: {
            labels: data.labels,
            datasets: [{
                label: "Number of Tickets",
                data: data.values,
                backgroundColor: colors,
                borderColor: "#ffffff",
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: "bottom"
                }
            },
            scales: chartType === "bar" ? {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            } : {}
        }
    });
}

// Customer age groups
function createAgeChart() {
    const ageGroups = {
        "18-25": 0,
        "26-35": 0,
        "36-45": 0,
        "46+": 0
    };

    tickets.forEach(ticket => {
        if (ticket.age <= 25) {
            ageGroups["18-25"]++;
        } else if (ticket.age <= 35) {
            ageGroups["26-35"]++;
        } else if (ticket.age <= 45) {
            ageGroups["36-45"]++;
        } else {
            ageGroups["46+"]++;
        }
    });

    const canvas = document.getElementById("ageChart");

    if (!canvas) return;

    charts.ageChart = new Chart(canvas, {
        type: "bar",
        data: {
            labels: Object.keys(ageGroups),
            datasets: [{
                label: "Number of Customers",
                data: Object.values(ageGroups),
                backgroundColor: colors
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { precision: 0 }
                }
            }
        }
    });
}

// Common customer issues
function createIssuesChart() {
    const issueCounts = {};

    tickets.forEach(ticket => {
        issueCounts[ticket.subject] =
            (issueCounts[ticket.subject] || 0) + 1;
    });

    const sortedIssues = Object.entries(issueCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

    const canvas = document.getElementById("issuesChart");

    if (!canvas) return;

    charts.issuesChart = new Chart(canvas, {
        type: "bar",
        data: {
            labels: sortedIssues.map(issue => issue[0]),
            datasets: [{
                label: "Number of Tickets",
                data: sortedIssues.map(issue => issue[1]),
                backgroundColor: colors
            }]
        },
        options: {
            indexAxis: "y",
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    ticks: { precision: 0 }
                }
            }
        }
    });
}

// Generate insights
function generateInsights() {
    const insightsList = document.getElementById("insightsList");

    if (!insightsList) return;

    insightsList.innerHTML = "";

    const typeData = countBy("type");
    const priorityData = countBy("priority");
    const channelData = countBy("channel");

    const mostCommonType = typeData.labels[
        typeData.values.indexOf(Math.max(...typeData.values))
    ];

    const mostCommonPriority = priorityData.labels[
        priorityData.values.indexOf(Math.max(...priorityData.values))
    ];

    const mostUsedChannel = channelData.labels[
        channelData.values.indexOf(Math.max(...channelData.values))
    ];

    const insights = [
        `Most common ticket type: ${mostCommonType}.`,
        `Most frequent ticket priority: ${mostCommonPriority}.`,
        `Most used support channel: ${mostUsedChannel}.`,
        `Total tickets analyzed: ${tickets.length}.`
    ];

    insights.forEach(insight => {
        const li = document.createElement("li");
        li.textContent = insight;
        insightsList.appendChild(li);
    });
}

// Load all analytics
function loadAnalytics() {
    updateAnalyticsCards();

    createAnalyticsChart("analyticsStatusChart", "status", "doughnut");
    createAnalyticsChart("analyticsPriorityChart", "priority", "doughnut");
    createAnalyticsChart("analyticsTypeChart", "type", "bar");
    createAnalyticsChart("analyticsChannelChart", "channel", "bar");

    createAgeChart();
    createIssuesChart();

    generateInsights();
}

// Start
loadAnalytics();
