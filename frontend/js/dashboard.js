// ===========================
// Authentication
// ===========================

const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
    window.location.href = "login.html";
}

document.getElementById("welcome").innerText =
    "Welcome back, " + user.name;

document.getElementById("role").innerText =
    user.role;

document.getElementById("logoutBtn").onclick = () => {
    localStorage.removeItem("user");
    window.location.href = "../index.html";
};

// ===========================
// Load Reservations
// ===========================

const reservations =
    JSON.parse(localStorage.getItem("reservations")) || [];

// ===========================
// Dashboard Statistics
// ===========================

let occupiedRooms = 0;
let revenue = 0;

reservations.forEach(reservation => {

    if (
        reservation.status === "Checked In" ||
        reservation.status === "Confirmed"
    ) {
        occupiedRooms++;
    }

    revenue += Number(
        reservation.total.replace(/[^\d]/g, "")
    );

});

// ===========================
// Update Cards
// ===========================

const cards = document.querySelectorAll(".card h1");

if (cards.length >= 6) {

    cards[0].innerText = occupiedRooms;

    cards[1].innerText = 200 - occupiedRooms;

    cards[2].innerText = reservations.length;

    cards[3].innerText =
        "R" + revenue.toLocaleString();

    cards[4].innerText =
        reservations.filter(r => r.payment === "Pending").length;

    cards[5].innerText = "9";

}

// ===========================
// Recent Reservations
// ===========================

const tbody =
document.querySelector("table tbody");

if (tbody) {

    tbody.innerHTML = "";

    reservations
        .slice()
        .reverse()
        .slice(0, 5)
        .forEach(r => {

            let badge = "";

            if (r.status === "Checked In") {

                badge =
                '<span class="badge success">Checked In</span>';

            } else if (r.status === "Checked Out") {

                badge =
                '<span class="badge danger">Checked Out</span>';

            } else {

                badge =
                '<span class="badge warning">Confirmed</span>';

            }

            tbody.innerHTML += `

<tr>

<td>${r.name}</td>

<td>${r.room}</td>

<td>${badge}</td>

</tr>

`;

        });

}