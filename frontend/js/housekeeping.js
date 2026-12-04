if (!localStorage.getItem("loggedIn")) {
    window.location.href = "login.html";
}

// ============================
// Logout
// ============================

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function (e) {

        e.preventDefault();

        localStorage.removeItem("loggedIn");

        window.location.href = "login.html";

    });
}

// ============================
// Demo Requests
// ============================

const requests = [

    {
        room: "208",
        message: "Guest requested extra towels.",
        priority: "High",
        time: "Just Now"
    },

    {
        room: "114",
        message: "Need two bottles of water.",
        priority: "Medium",
        time: "Just Now"
    },

    {
        room: "509",
        message: "Requesting pillows.",
        priority: "Low",
        time: "Just Now"
    },

    {
        room: "312",
        message: "Room service breakfast collection.",
        priority: "Medium",
        time: "Just Now"
    },

    {
        room: "407",
        message: "Coffee refill requested.",
        priority: "High",
        time: "Just Now"
    }

];

// ============================
// Elements
// ============================

const alertsContainer = document.getElementById("alertsContainer");
const requestCounter = document.getElementById("requestCount");

// ============================
// Counter
// ============================

function updateCounter() {

    requestCounter.textContent =
        alertsContainer.querySelectorAll(".alert-card").length;

}

// ============================
// Toast Notification
// ============================

function showToast(message) {

    const toast = document.createElement("div");

    toast.innerHTML = message;

    toast.style.position = "fixed";
    toast.style.top = "25px";
    toast.style.right = "25px";
    toast.style.background = "#10b981";
    toast.style.color = "white";
    toast.style.padding = "15px 22px";
    toast.style.borderRadius = "10px";
    toast.style.boxShadow = "0 10px 25px rgba(0,0,0,.25)";
    toast.style.zIndex = "9999";
    toast.style.fontWeight = "600";
    toast.style.opacity = "0";
    toast.style.transition = ".4s";

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.style.opacity = "1";

    }, 100);

    setTimeout(() => {

        toast.style.opacity = "0";

        setTimeout(() => {

            toast.remove();

        }, 400);

    }, 2500);

}

// ============================
// Add New Request
// ============================

function addRequest() {

    const random =
        requests[Math.floor(Math.random() * requests.length)];

    const card = document.createElement("div");

    card.className = "alert-card";

    card.innerHTML = `

        <div>

            <h3>🛎 Room ${random.room}</h3>

            <p>${random.message}</p>

            <small>${random.priority} Priority • ${random.time}</small>

        </div>

        <div class="buttons">

            <button class="accept-btn">
                Accept
            </button>

            <button class="complete-btn">
                Complete
            </button>

        </div>

    `;

    alertsContainer.prepend(card);

    updateCounter();

    showToast("🔔 New Room Service Request");

    attachEvents(card);

}

// ============================
// Card Buttons
// ============================

function attachEvents(card) {

    const accept =
        card.querySelector(".accept-btn");

    const complete =
        card.querySelector(".complete-btn");

    accept.addEventListener("click", function () {

        accept.innerHTML = "Assigned";

        accept.style.background = "#f59e0b";

        showToast("👤 Staff Assigned");

    });

    complete.addEventListener("click", function () {

        card.style.transition = ".4s";

        card.style.opacity = "0";

        card.style.transform = "translateX(50px)";

        setTimeout(() => {

            card.remove();

            updateCounter();

        }, 400);

        showToast("✅ Request Completed");

    });

}

// ============================
// Existing Cards
// ============================

document
.querySelectorAll(".alert-card")
.forEach(card => {

    attachEvents(card);

});

// ============================
// Demo Live Requests
// ============================

setInterval(() => {

    addRequest();

}, 20000);

// ============================
// Room Status
// ============================

document
.querySelectorAll(".room")
.forEach(room => {

    room.addEventListener("click", function () {

        let roomNumber = room.innerText;

        showToast("Room " + roomNumber + " Selected");

    });

});

// ============================
// Cleaning Queue Buttons
// ============================

document
.querySelectorAll("tbody button")
.forEach(button => {

    button.addEventListener("click", function () {

        if (button.innerHTML === "Start") {

            button.innerHTML = "Cleaning";

            button.style.background = "#f59e0b";

            showToast("🧹 Cleaning Started");

        }

        else if (button.innerHTML === "Inspect") {

            button.innerHTML = "Approved";

            button.style.background = "#10b981";

            showToast("✅ Room Approved");

        }

        else {

            showToast("Viewing Room Details");

        }

    });

});

// ============================
// Initial Counter
// ============================

updateCounter();