document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("hotelRegistrationForm");
    const message = document.getElementById("formMessage");

    if (!form) {
        return;
    }

    form.addEventListener("submit", async (event) => {

        event.preventDefault();

        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        // Check passwords
        if (password !== confirmPassword) {

            showMessage(
                "Passwords do not match.",
                "error"
            );

            return;
        }

        // Check password length
        if (password.length < 8) {

            showMessage(
                "Password must be at least 8 characters.",
                "error"
            );

            return;
        }

        // Check terms
        const terms = document.getElementById("terms");

        if (!terms.checked) {

            showMessage(
                "Please agree to the terms and conditions.",
                "error"
            );

            return;
        }

        // Collect form data
        const hotelData = {

            hotelName:
                document.getElementById("hotelName").value.trim(),

            hotelEmail:
                document.getElementById("hotelEmail").value.trim(),

            hotelPhone:
                document.getElementById("hotelPhone").value.trim(),

            city:
                document.getElementById("city").value.trim(),

            country:
                document.getElementById("country").value.trim(),

            hotelAddress:
                document.getElementById("hotelAddress").value.trim(),

            hotelType:
                document.getElementById("hotelType").value,

            roomCount:
                Number(document.getElementById("roomCount").value),

            firstName:
                document.getElementById("firstName").value.trim(),

            lastName:
                document.getElementById("lastName").value.trim(),

            email:
                document.getElementById("email").value.trim(),

            password:
                password

        };

        // Disable button while submitting
        const submitButton =
            form.querySelector(".register-submit");

        submitButton.disabled = true;
        submitButton.textContent = "Creating Account...";

        try {

            const response = await fetch(
                "http://localhost:4000/api/hotels/register",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(hotelData)
                }
            );

            const result = await response.json();

            if (!response.ok) {

                throw new Error(
                    result.message || "Registration failed."
                );
            }

            showMessage(
                "Hotel registered successfully! Redirecting to login...",
                "success"
            );

            form.reset();

            setTimeout(() => {

                window.location.href = "login.html";

            }, 2000);

        } catch (error) {

            console.error("Registration error:", error);

            showMessage(
                error.message ||
                "Unable to register hotel. Please try again.",
                "error"
            );

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Register My Hotel";

        }

    });


    function showMessage(text, type) {

        message.style.display = "block";
        message.textContent = text;

        if (type === "success") {

            message.style.background =
                "rgba(34, 197, 94, 0.12)";

            message.style.border =
                "1px solid rgba(34, 197, 94, 0.3)";

            message.style.color =
                "#86efac";

        } else {

            message.style.background =
                "rgba(239, 68, 68, 0.12)";

            message.style.border =
                "1px solid rgba(239, 68, 68, 0.3)";

            message.style.color =
                "#fca5a5";
        }

    }

});