

console.log("JavaScript Connected Successfully!");


// Get HTML elements
let password = document.getElementById("password");
let strength = document.getElementById("strength");
let progressBar = document.getElementById("progress-bar");
let toggleButton = document.getElementById("togglePassword");
let suggestions = document.getElementById("suggestions");

// Password strength checker
password.addEventListener("input", function () {

    let passwordValue = password.value;

    let hasUppercase = /[A-Z]/.test(passwordValue);
    let hasLowercase = /[a-z]/.test(passwordValue);
    let hasNumber = /[0-9]/.test(passwordValue);
    let hasSpecial = /[^A-Za-z0-9]/.test(passwordValue);

    let length = passwordValue.length;

    let score = 0;

    // Calculate score
    if (length >= 8) score++;
    if (hasUppercase) score++;
    if (hasLowercase) score++;
    if (hasNumber) score++;
    if (hasSpecial) score++;

    // Strength Text + Progress Bar
    if (score <= 2) {

        strength.textContent = "Weak";
        strength.style.color = "red";

        progressBar.style.width = "30%";
        progressBar.style.backgroundColor = "red";

    }
    else if (score <= 4) {

        strength.textContent = "Medium";
        strength.style.color = "orange";

        progressBar.style.width = "70%";
        progressBar.style.backgroundColor = "orange";

    }
    else {

        strength.textContent = "Strong";
        strength.style.color = "green";

        progressBar.style.width = "100%";
        progressBar.style.backgroundColor = "green";

    }

    // Suggestions
    let message = "";

    if (length < 8) {
        message += "<li>❌ Password should contain at least 8 characters</li>";
    }

    if (!hasUppercase) {
        message += "<li>❌ Add at least one uppercase letter</li>";
    }

    if (!hasLowercase) {
        message += "<li>❌ Add at least one lowercase letter</li>";
    }

    if (!hasNumber) {
        message += "<li>❌ Add at least one number</li>";
    }

    if (!hasSpecial) {
        message += "<li>❌ Add at least one special character</li>";
    }

    if (message === "") {
        message = "<li>✅ Excellent! Your password is strong.</li>";
    }

    suggestions.innerHTML = message;

});

// Show / Hide Password
toggleButton.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";
        toggleButton.textContent = "Hide";

    } else {

        password.type = "password";
        toggleButton.textContent = "Show";

    }

});