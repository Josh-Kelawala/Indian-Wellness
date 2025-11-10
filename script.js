// Contact form
document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();
    document.getElementById("formMessage").innerText = "🙏 Thank you for reaching out! We’ll get back to you soon.";
    this.reset();
});

// Wellness Checker
document.getElementById("wellnessForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const age = parseInt(document.getElementById("age").value);
    const gender = document.getElementById("gender").value;
    const weight = parseFloat(document.getElementById("weight").value);
    const height = parseFloat(document.getElementById("height").value) / 100; // convert to meters
    const activity = document.getElementById("activity").value;

    // Calculate BMI
    const bmi = (weight / (height * height)).toFixed(1);

    let category = "";
    let suggestion = "";

    if (bmi < 18.5) {
        category = "Underweight";
        suggestion = "Increase nutritious intake — try Ayurvedic herbs like Ashwagandha & regular yoga.";
    } else if (bmi < 24.9) {
        category = "Normal weight";
        suggestion = "Maintain balance with meditation and a Sattvic diet.";
    } else if (bmi < 29.9) {
        category = "Overweight";
        suggestion = "Focus on daily yoga, walking, and mindful eating.";
    } else {
        category = "Obese";
        suggestion = "Consult an Ayurvedic practitioner and focus on light, detoxifying foods.";
    }

    // Adjust suggestion based on activity
    if (activity === "low") suggestion += " Increase your physical movement through light yoga or stretching.";
    else if (activity === "high") suggestion += " Great job staying active! Keep maintaining your balance.";

    // Display result
    const resultDiv = document.getElementById("result");
    resultDiv.style.display = "block";
    resultDiv.innerHTML = `
        <h3>Your Results</h3>
        <p><strong>BMI:</strong> ${bmi}</p>
        <p><strong>Category:</strong> ${category}</p>
        <p><strong>Suggestion:</strong> ${suggestion}</p>
    `;
});
