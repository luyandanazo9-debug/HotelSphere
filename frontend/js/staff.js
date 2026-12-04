// Authentication

const user = localStorage.getItem("user");

if (!user) {
    window.location.href = "login.html";
}

// ============================
// Logout
// ============================

const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", function (e) {

    e.preventDefault();

    localStorage.removeItem("user");
    localStorage.removeItem("loggedIn");

    window.location.href = "login.html";

});

// ============================
// Toast Notification
// ============================

function showToast(message, color = "#10b981") {

    const toast = document.createElement("div");

    toast.textContent = message;

    toast.style.position = "fixed";
    toast.style.top = "20px";
    toast.style.right = "20px";
    toast.style.padding = "15px 22px";
    toast.style.background = color;
    toast.style.color = "#fff";
    toast.style.borderRadius = "10px";
    toast.style.boxShadow = "0 10px 25px rgba(0,0,0,.25)";
    toast.style.fontWeight = "600";
    toast.style.opacity = "0";
    toast.style.transition = ".3s";
    toast.style.zIndex = "9999";

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "1";
    }, 50);

    setTimeout(() => {

        toast.style.opacity = "0";

        setTimeout(() => {
            toast.remove();
        }, 300);

    }, 2500);

}

// ============================
// Employee Buttons
// ============================

const viewButtons = document.querySelectorAll("tbody button");

viewButtons.forEach(button => {

    button.addEventListener("click", function () {

        const row = button.closest("tr");

        const employee = row.children[0].textContent;
        const department = row.children[1].textContent;
        const position = row.children[2].textContent;

        alert(
`Employee Details

Name: ${employee}

Department: ${department}

Position: ${position}

Status: Active Employee

More features coming soon...`
        );

    });

});

// ============================
// Add Employee
// ============================

const addButton = document.querySelector(".add-btn");

addButton.addEventListener("click", function () {

    showToast("Employee Management Module Coming Soon", "#2563eb");

});

// ============================
// Notification Bell
// ============================

const bell = document.querySelector(".notification-btn");

bell.addEventListener("click", function () {

    showToast("3 Staff Notifications");

});

// ============================
// Search
// ============================

const searchInput = document.querySelector(".top-actions input");

searchInput.addEventListener("keyup", function () {

    const value = searchInput.value.toLowerCase();

    document.querySelectorAll("tbody tr").forEach(row => {

        const text = row.innerText.toLowerCase();

        row.style.display =
            text.includes(value) ? "" : "none";

    });

});

// ============================
// Demo Live Notifications
// ============================

const notifications = [

    "Sarah Johnson clocked in.",
    "David Brown started afternoon shift.",
    "Emily Wilson completed maintenance.",
    "Reception meeting begins in 15 minutes.",
    "Night shift starts at 18:00.",
    "Housekeeping team completed Floor 3.",
    "New employee onboarding completed."

];

setInterval(function () {

    const random =
        notifications[Math.floor(Math.random() * notifications.length)];

    showToast(random, "#2563eb");

}, 30000);

// ============================
// Welcome
// ============================

const profileName = document.querySelector(".profile h4");

try {

    const loggedInUser = JSON.parse(user);

    if (loggedInUser.name) {
        profileName.textContent = loggedInUser.name;
    }

} catch (e) {
    console.log(e);
}