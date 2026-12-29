
document.getElementById("predictionForm").addEventListener("submit", function(event) {
    event.preventDefault();

    // Get input values
    const subject = document.getElementById("ticketSubject").value.toLowerCase();
    const description = document.getElementById("ticketDescription").value.toLowerCase();
    const ticketType = document.getElementById("ticketType").value;
    const ticketChannel = document.getElementById("ticketChannel").value;

    // Combine ticket text
    const ticketText = subject + " " + description;

    let priority = "";
    let reason = "";

    // High priority keywords
    const highKeywords = [
        "urgent", "emergency", "not working",
        "system down", "server down", "payment failed",
        "cannot access", "critical", "immediately"
    ];

    // Medium priority keywords
    const mediumKeywords = [
        "problem", "issue", "error",
        "delay", "slow", "failed", "unable"
    ];

    // Check keywords
    const highMatch = highKeywords.some(word =>
        ticketText.includes(word)
    );

    const mediumMatch = mediumKeywords.some(word =>
        ticketText.includes(word)
    );

    // Predict priority
    if (highMatch) {
        priority = "High Priority";
        reason = "The ticket contains urgent or critical problem keywords.";
    }
    else if (mediumMatch) {
        priority = "Medium Priority";
        reason = "The ticket contains problem-related keywords.";
    }
    else {
        priority = "Low Priority";
        reason = "No urgent or serious problem keywords were identified.";
    }

    // Display result
    document.getElementById("result").innerHTML = `
        <h2>Prediction Result</h2>
        <p><strong>Ticket Subject:</strong> ${subject}</p>
        <p><strong>Ticket Type:</strong> ${ticketType}</p>
        <p><strong>Ticket Channel:</strong> ${ticketChannel}</p>
        <h3>Predicted Priority: ${priority}</h3>
        <p>${reason}</p>
    `;
});

// Clear result when form is reset
document.getElementById("predictionForm").addEventListener("reset", function() {
    document.getElementById("result").innerHTML = "";
});
