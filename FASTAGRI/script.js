
/* FAST AGRICULTURE - JAVASCRIPT */

// 1. Weather Assistant
function weather() {
    document.getElementById("weather-result").innerHTML =
        "🌤️ Demo weather advice: Check your local forecast before irrigation. Prepare for unexpected rainfall and extreme temperatures.";
}

// 2. Crop Recommendation
function recommendCrop() {
    document.getElementById("crop-result").innerHTML =
        "🌾 Suggested crops to investigate: Rice, maize and millet. Choose based on your local soil, rainfall and temperature conditions.";
}

// 3. Smart Irrigation
function irrigation() {
    document.getElementById("water-result").innerHTML =
        "💧 Water-saving tip: Check soil moisture before watering. Use drip irrigation where suitable and avoid unnecessary watering.";
}

// 4. Plant Image Upload
document.getElementById("leafImage").addEventListener("change", function() {

    const file = this.files[0];

    if (file) {
        document.getElementById("plant-result").innerHTML =
            "✅ Image uploaded: " + file.name +
            "<br>Note: This is an upload demo. AI disease detection is not connected yet.";
    }
});

// 5. Farming Assistant Chatbot
function askAI() {

    let question = document.getElementById("question").value.toLowerCase();

    let answer = "";

    if (question.trim() === "") {
        answer = "Please enter a farming question!";

    } else if (question.includes("weather") || question.includes("climate")) {
        answer = "🌦️ Climate change can cause unpredictable rainfall and temperature changes. Check local forecasts and prepare your crops accordingly.";

    } else if (question.includes("water") || question.includes("irrigation")) {
        answer = "💧 Save water by checking soil moisture, using drip irrigation and watering when crops need it.";

    } else if (question.includes("crop") || question.includes("plant")) {
        answer = "🌱 Choose crops according to your soil, local climate, rainfall and growing season. Millet and maize may be options in some conditions.";

    } else if (question.includes("disease") || question.includes("leaf")) {
        answer = "🍃 Check leaves for unusual spots, discoloration and damage. Upload a clear image to an agricultural expert or a verified plant disease detection service.";

    } else if (question.includes("fertilizer") || question.includes("soil")) {
        answer = "🌿 Test your soil before applying fertilizer. Use compost and apply nutrients according to soil test recommendations.";

    } else {
        answer = "🤖 I am the Fast Agriculture demo assistant. Ask me about weather, crops, irrigation, soil or plant diseases!";
    }

    document.getElementById("answer").innerHTML = answer;
}
