const form = document.getElementById("loginForm");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const error = document.getElementById("error");

    error.textContent = "";

    try {

        const response = await fetch("http://localhost:4000/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                password
            })
        });

        const data = await response.json();

        if (data.success) {

            // Save login session
            localStorage.setItem("loggedIn", "true");

            // Save user information
            localStorage.setItem("user", JSON.stringify(data.user));

            // Go to dashboard
            window.location.href = "dashboard.html";

        } else {

            error.textContent = data.message || "Invalid username or password.";

        }

    } catch (err) {

        console.error(err);

        error.textContent = "Cannot connect to the server.";

    }

});