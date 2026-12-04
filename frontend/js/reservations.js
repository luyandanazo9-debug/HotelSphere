// ======================================================
// HotelSphere Reservation System
// Complete Reservations Module
// ======================================================


// ======================================================
// ELEMENTS
// ======================================================

const modal = document.getElementById("reservationModal");
const newReservationBtn = document.getElementById("newReservationBtn");
const closeModal = document.getElementById("closeModal");

const reservationBody = document.getElementById("reservationBody");
const reservationForm = document.getElementById("reservationForm");

const roomType = document.getElementById("roomType");
const checkIn = document.getElementById("checkIn");
const checkOut = document.getElementById("checkOut");

const nightsField = document.getElementById("nights");
const totalField = document.getElementById("total");

const searchInput = document.getElementById("searchReservation");


// ======================================================
// FORM ELEMENTS
// ======================================================

const guestName = document.getElementById("guestName");
const guestEmail = document.getElementById("guestEmail");
const guestPhone = document.getElementById("guestPhone");

const roomNumber = document.getElementById("roomNumber");

const adults = document.getElementById("adults");
const children = document.getElementById("children");

const payment = document.getElementById("payment");
const status = document.getElementById("status");


// ======================================================
// STORAGE
// ======================================================

let reservations =
    JSON.parse(localStorage.getItem("reservations")) || [];

let guests =
    JSON.parse(localStorage.getItem("guests")) || [];


// ======================================================
// ROOM TYPES / PRICES
// ======================================================

const roomPrices = {

    "950": "Standard",

    "1350": "Deluxe",

    "2100": "Executive",

    "5500": "Presidential Suite"

};


// ======================================================
// MODAL
// ======================================================

newReservationBtn.addEventListener("click", () => {

    resetReservationForm();

    modal.style.display = "flex";

});


closeModal.addEventListener("click", () => {

    modal.style.display = "none";

});


window.addEventListener("click", (event) => {

    if (event.target === modal) {

        modal.style.display = "none";

    }

});


// ======================================================
// RESET FORM
// ======================================================

function resetReservationForm() {

    reservationForm.reset();

    adults.value = "2";

    children.value = "0";

    nightsField.value = "";

    totalField.value = "";

    status.value = "Confirmed";

    payment.value = "Pending";

}


// ======================================================
// CALCULATE NIGHTS + TOTAL
// ======================================================

function calculateReservation() {

    if (!checkIn.value || !checkOut.value) {

        nightsField.value = "";

        totalField.value = "";

        return;

    }


    const start = new Date(
        checkIn.value + "T00:00:00"
    );

    const end = new Date(
        checkOut.value + "T00:00:00"
    );


    const difference =
        end.getTime() - start.getTime();


    const nights =
        Math.ceil(
            difference /
            (1000 * 60 * 60 * 24)
        );


    if (nights <= 0) {

        nightsField.value = "";

        totalField.value = "";

        return;

    }


    const pricePerNight =
        Number(roomType.value);


    const total =
        pricePerNight * nights;


    nightsField.value = nights;

    totalField.value =
        "R " + total.toLocaleString();

}


// ======================================================
// CALCULATION EVENTS
// ======================================================

roomType.addEventListener(
    "change",
    calculateReservation
);

checkIn.addEventListener(
    "change",
    calculateReservation
);

checkOut.addEventListener(
    "change",
    calculateReservation
);


// ======================================================
// STATUS BADGE
// ======================================================

function badge(reservationStatus) {

    switch (reservationStatus) {

        case "Checked In":

            return `
                <span class="badge success">
                    Checked In
                </span>
            `;


        case "Checked Out":

            return `
                <span class="badge danger">
                    Checked Out
                </span>
            `;


        case "Cancelled":

            return `
                <span class="badge danger">
                    Cancelled
                </span>
            `;


        default:

            return `
                <span class="badge warning">
                    Confirmed
                </span>
            `;

    }

}


// ======================================================
// CREATE RESERVATION ID
// ======================================================

function generateReservationId() {

    return (
        "HS-" +
        Date.now().toString().slice(-8)
    );

}


// ======================================================
// CREATE RESERVATION
// ======================================================

reservationForm.addEventListener("submit", (event) => {

    event.preventDefault();


    // -------------------------------
    // Validate guest information
    // -------------------------------

    if (!guestName.value.trim()) {

        alert("Please enter the guest name.");

        guestName.focus();

        return;

    }


    if (!guestEmail.value.trim()) {

        alert("Please enter the guest email.");

        guestEmail.focus();

        return;

    }


    if (!guestPhone.value.trim()) {

        alert("Please enter the guest phone number.");

        guestPhone.focus();

        return;

    }


    if (!roomNumber.value) {

        alert("Please enter a room number.");

        roomNumber.focus();

        return;

    }


    // -------------------------------
    // Validate dates
    // -------------------------------

    if (!checkIn.value || !checkOut.value) {

        alert(
            "Please select both check-in and check-out dates."
        );

        return;

    }


    const start =
        new Date(checkIn.value + "T00:00:00");

    const end =
        new Date(checkOut.value + "T00:00:00");


    if (end <= start) {

        alert(
            "Check-out date must be after check-in date."
        );

        return;

    }


    // -------------------------------
    // Calculate nights
    // -------------------------------

    const nights = Math.ceil(

        (end - start) /
        (1000 * 60 * 60 * 24)

    );


    // -------------------------------
    // Calculate total
    // -------------------------------

    const pricePerNight =
        Number(roomType.value);

    const total =
        pricePerNight * nights;


    // -------------------------------
    // Create reservation
    // -------------------------------

    const reservation = {

        id: generateReservationId(),

        name: guestName.value.trim(),

        email: guestEmail.value.trim(),

        phone: guestPhone.value.trim(),

        room: roomNumber.value,

        roomType:
            roomPrices[roomType.value],

        pricePerNight:
            pricePerNight,

        adults:
            Number(adults.value) || 0,

        children:
            Number(children.value) || 0,

        checkIn:
            checkIn.value,

        checkOut:
            checkOut.value,

        nights:
            nights,

        total:
            "R " + total.toLocaleString(),

        payment:
            payment.value,

        status:
            status.value,

        createdAt:
            new Date().toISOString(),

        notes: "",

        specialRequests: "",

        nationality:
            "South Africa",

        passport: "",

        vehicle: ""

    };


    // -------------------------------
    // Add reservation
    // -------------------------------

    reservations.push(reservation);


    // -------------------------------
    // Save reservations
    // -------------------------------

    saveReservations();


    // -------------------------------
    // Sync guest
    // -------------------------------

    syncGuest(reservation);


    // -------------------------------
    // Sync payment
    // -------------------------------

    syncPayments(reservation);


    // -------------------------------
    // Update dashboard
    // -------------------------------

    updateDashboardStats();


    // -------------------------------
    // Refresh table
    // -------------------------------

    renderReservations();


    // -------------------------------
    // Close modal
    // -------------------------------

    modal.style.display = "none";


    // -------------------------------
    // Reset form
    // -------------------------------

    resetReservationForm();


    // -------------------------------
    // Success
    // -------------------------------

    alert(
        "✅ Reservation created successfully!\n\n" +
        "Reservation ID: " +
        reservation.id
    );

});


// ======================================================
// SAVE RESERVATIONS
// ======================================================

function saveReservations() {

    localStorage.setItem(
        "reservations",
        JSON.stringify(reservations)
    );

}


// ======================================================
// RENDER RESERVATIONS
// ======================================================

function renderReservations() {

    reservationBody.innerHTML = "";


    if (reservations.length === 0) {

        reservationBody.innerHTML = `

            <tr>

                <td colspan="13"
                    style="text-align:center; padding:30px;">

                    No reservations found.

                </td>

            </tr>

        `;

        return;

    }


    reservations.forEach((reservation, index) => {

        reservationBody.innerHTML += `

            <tr class="reservation-row">

                <td>
                    ${reservation.id}
                </td>

                <td>
                    ${escapeHTML(reservation.name)}
                </td>

                <td>
                    ${escapeHTML(reservation.email)}
                </td>

                <td>
                    ${escapeHTML(reservation.phone)}
                </td>

                <td>
                    ${escapeHTML(reservation.room)}
                </td>

                <td>
                    ${escapeHTML(reservation.roomType)}
                </td>

                <td>
                    ${reservation.checkIn}
                </td>

                <td>
                    ${reservation.checkOut}
                </td>

                <td>
                    ${reservation.nights}
                </td>

                <td>
                    ${reservation.total}
                </td>

                <td>
                    ${escapeHTML(reservation.payment)}
                </td>

                <td>
                    ${badge(reservation.status)}
                </td>

                <td>

                    <button
                        class="action-btn edit-btn"
                        onclick="editReservation(${index})"
                        title="Edit">

                        ✏️

                    </button>


                    <button
                        class="action-btn key-btn"
                        onclick="viewDigitalKey(${index})"
                        title="Digital Key">

                        🔑

                    </button>


                    <button
                        class="action-btn email-btn"
                        onclick="emailDigitalKey(${index})"
                        title="Email Key">

                        📧

                    </button>


                    <button
                        class="action-btn delete-btn"
                        onclick="deleteReservation(${index})"
                        title="Delete">

                        🗑

                    </button>


                    <button
                        class="action-btn expand-btn"
                        onclick="toggleReservation(${index})"
                        title="Details">

                        ▼

                    </button>

                </td>

            </tr>


            <tr
                id="details-${index}"
                class="reservation-details"
                style="display:none;">

                <td colspan="13">

                    <div class="details-box">

                        <h3>
                            Guest Information
                        </h3>

                        <p>
                            <strong>Guest:</strong>
                            ${escapeHTML(reservation.name)}
                        </p>

                        <p>
                            <strong>Email:</strong>
                            ${escapeHTML(reservation.email)}
                        </p>

                        <p>
                            <strong>Phone:</strong>
                            ${escapeHTML(reservation.phone)}
                        </p>

                        <p>
                            <strong>Adults:</strong>
                            ${reservation.adults}
                        </p>

                        <p>
                            <strong>Children:</strong>
                            ${reservation.children}
                        </p>


                        <hr>


                        <h3>
                            Reservation
                        </h3>

                        <p>
                            <strong>Room:</strong>
                            ${escapeHTML(reservation.room)}
                        </p>

                        <p>
                            <strong>Room Type:</strong>
                            ${escapeHTML(reservation.roomType)}
                        </p>

                        <p>
                            <strong>Check In:</strong>
                            ${reservation.checkIn}
                        </p>

                        <p>
                            <strong>Check Out:</strong>
                            ${reservation.checkOut}
                        </p>

                        <p>
                            <strong>Nights:</strong>
                            ${reservation.nights}
                        </p>


                        <hr>


                        <h3>
                            Payment
                        </h3>

                        <p>
                            <strong>Total:</strong>
                            ${reservation.total}
                        </p>

                        <p>
                            <strong>Status:</strong>
                            ${escapeHTML(reservation.payment)}
                        </p>


                        <hr>


                        <h3>
                            Digital Key
                        </h3>

                        <p>

                            <strong>Status:</strong>

                            ${digitalKeyStatus(reservation)}

                        </p>


                        <button
                            onclick="viewDigitalKey(${index})">

                            🔑 View Key

                        </button>


                        <button
                            onclick="emailDigitalKey(${index})">

                            📧 Email Key

                        </button>


                        <hr>


                        <h3>
                            Reservation Notes
                        </h3>

                        <p>

                            ${getReservationNotes(reservation)}

                        </p>

                    </div>

                </td>

            </tr>

        `;

    });

}


// ======================================================
// ESCAPE HTML
// ======================================================

function escapeHTML(value) {

    if (value === null || value === undefined) {

        return "";

    }

    return String(value)

        .replace(/&/g, "&amp;")

        .replace(/</g, "&lt;")

        .replace(/>/g, "&gt;")

        .replace(/"/g, "&quot;")

        .replace(/'/g, "&#039;");

}


// ======================================================
// TOGGLE DETAILS
// ======================================================

function toggleReservation(index) {

    const row =
        document.getElementById(
            "details-" + index
        );


    if (!row) return;


    if (row.style.display === "none") {

        row.style.display = "table-row";

    } else {

        row.style.display = "none";

    }

}


// ======================================================
// EDIT RESERVATION
// ======================================================

function editReservation(index) {

    const reservation =
        reservations[index];


    if (!reservation) return;


    guestName.value =
        reservation.name || "";

    guestEmail.value =
        reservation.email || "";

    guestPhone.value =
        reservation.phone || "";

    roomNumber.value =
        reservation.room || "";


    // Find room type price
    for (const value in roomPrices) {

        if (
            roomPrices[value] ===
            reservation.roomType
        ) {

            roomType.value = value;

            break;

        }

    }


    checkIn.value =
        reservation.checkIn || "";

    checkOut.value =
        reservation.checkOut || "";


    payment.value =
        reservation.payment || "Pending";

    status.value =
        reservation.status || "Confirmed";


    adults.value =
        reservation.adults || 2;

    children.value =
        reservation.children || 0;


    calculateReservation();


    // Remove old reservation
    reservations.splice(index, 1);

    saveReservations();


    renderReservations();


    modal.style.display = "flex";

}


// ======================================================
// DELETE RESERVATION
// ======================================================

function deleteReservation(index) {

    const reservation =
        reservations[index];


    if (!reservation) return;


    const confirmed =
        confirm(

            "Are you sure you want to delete reservation " +
            reservation.id +
            "?"

        );


    if (!confirmed) return;


    reservations.splice(index, 1);


    saveReservations();


    updateDashboardStats();


    renderReservations();


    alert(
        "✅ Reservation deleted."
    );

}


// ======================================================
// VIEW DIGITAL KEY
// ======================================================

function viewDigitalKey(index) {

    const reservation =
        reservations[index];


    if (!reservation) return;


    localStorage.setItem(

        "selectedReservation",

        JSON.stringify(reservation)

    );


    window.location.href =
        "digital-key.html";

}


// ======================================================
// EMAIL DIGITAL KEY
// ======================================================

function emailDigitalKey(index) {

    const reservation =
        reservations[index];


    if (!reservation) return;


    // Open digital key page
    // where the actual email functionality exists.

    localStorage.setItem(

        "selectedReservation",

        JSON.stringify(reservation)

    );


    window.location.href =
        "digital-key.html";

}


// ======================================================
// CHECK IN
// ======================================================

function checkInReservation(index) {

    if (!reservations[index]) return;


    reservations[index].status =
        "Checked In";


    saveReservations();


    syncGuest(
        reservations[index]
    );


    updateDashboardStats();


    renderReservations();

}


// ======================================================
// CHECK OUT
// ======================================================

function checkOutReservation(index) {

    if (!reservations[index]) return;


    reservations[index].status =
        "Checked Out";


    saveReservations();


    syncGuest(
        reservations[index]
    );


    updateDashboardStats();


    renderReservations();

}


// ======================================================
// DASHBOARD STATISTICS
// ======================================================

function updateDashboardStats() {

    let confirmed = 0;

    let checkedIn = 0;

    let checkedOut = 0;

    let cancelled = 0;

    let revenue = 0;


    reservations.forEach(reservation => {

        if (
            reservation.status ===
            "Confirmed"
        ) {

            confirmed++;

        }


        if (
            reservation.status ===
            "Checked In"
        ) {

            checkedIn++;

        }


        if (
            reservation.status ===
            "Checked Out"
        ) {

            checkedOut++;

        }


        if (
            reservation.status ===
            "Cancelled"
        ) {

            cancelled++;

        }


        const amount =

            Number(

                String(
                    reservation.total
                ).replace(/[^\d.]/g, "")

            ) || 0;


        revenue += amount;

    });


    localStorage.setItem(

        "dashboardStats",

        JSON.stringify({

            reservations:
                reservations.length,

            confirmed,

            checkedIn,

            checkedOut,

            cancelled,

            revenue

        })

    );

}


// ======================================================
// GUEST SYNCHRONIZATION
// ======================================================

function syncGuest(reservation) {

    let guestList =

        JSON.parse(

            localStorage.getItem(
                "guests"
            )

        ) || [];


    const existingGuest =

        guestList.find(

            guest =>
                guest.email ===
                reservation.email

        );


    if (existingGuest) {

        existingGuest.name =
            reservation.name;

        existingGuest.phone =
            reservation.phone;

        existingGuest.room =
            reservation.room;

        existingGuest.status =
            reservation.status;

    } else {

        guestList.push({

            id:
                "G-" +
                Date.now().toString().slice(-6),

            name:
                reservation.name,

            email:
                reservation.email,

            phone:
                reservation.phone,

            room:
                reservation.room,

            status:
                reservation.status,

            vip:
                false

        });

    }


    localStorage.setItem(

        "guests",

        JSON.stringify(
            guestList
        )

    );


    guests = guestList;

}


// ======================================================
// PAYMENT SYNCHRONIZATION
// ======================================================

function syncPayments(reservation) {

    let payments =

        JSON.parse(

            localStorage.getItem(
                "payments"
            )

        ) || [];


    const existingPayment =

        payments.find(

            payment =>
                payment.reservationId ===
                reservation.id

        );


    if (!existingPayment) {

        payments.push({

            id:
                "PAY-" +
                Date.now()
                    .toString()
                    .slice(-6),

            reservationId:
                reservation.id,

            guest:
                reservation.name,

            room:
                reservation.room,

            amount:
                reservation.total,

            status:
                reservation.payment,

            date:
                reservation.checkIn

        });

    }


    localStorage.setItem(

        "payments",

        JSON.stringify(
            payments
        )

    );

}


// ======================================================
// RESERVATION NOTES
// ======================================================

function getReservationNotes(reservation) {

    return escapeHTML(

        reservation.notes ||
        "No internal notes."

    );

}


// ======================================================
// SPECIAL REQUESTS
// ======================================================

function getSpecialRequests(reservation) {

    return escapeHTML(

        reservation.specialRequests ||
        "None"

    );

}


// ======================================================
// NATIONALITY
// ======================================================

function getNationality(reservation) {

    return (

        reservation.nationality ||
        "South Africa"

    );

}


// ======================================================
// PASSPORT / ID
// ======================================================

function getPassport(reservation) {

    return (

        reservation.passport ||
        "Not Recorded"

    );

}


// ======================================================
// VEHICLE
// ======================================================

function getVehicle(reservation) {

    return (

        reservation.vehicle ||
        "No Vehicle"

    );

}


// ======================================================
// OUTSTANDING BALANCE
// ======================================================

function getOutstanding(reservation) {

    const total =

        Number(

            String(
                reservation.total
            ).replace(/[^\d.]/g, "")

        ) || 0;


    if (
        reservation.payment ===
        "Paid"
    ) {

        return "R 0";

    }


    return (

        "R " +
        total.toLocaleString()

    );

}


// ======================================================
// DIGITAL KEY STATUS
// ======================================================

function digitalKeyStatus(reservation) {

    if (
        reservation.status ===
        "Checked In"
    ) {

        return "ACTIVE";

    }


    if (
        reservation.status ===
        "Checked Out"
    ) {

        return "EXPIRED";

    }


    if (
        reservation.status ===
        "Cancelled"
    ) {

        return "DISABLED";

    }


    return "NOT GENERATED";

}


// ======================================================
// VIP DETECTION
// ======================================================

function isVIP(reservation) {

    const guest =

        guests.find(

            guest =>
                guest.email ===
                reservation.email

        );


    if (!guest) return false;


    return guest.vip === true;

}


// ======================================================
// RESERVATION SUMMARY
// ======================================================

function reservationSummary(reservation) {

    return {

        id:
            reservation.id,

        guest:
            reservation.name,

        room:
            reservation.room,

        nationality:
            getNationality(reservation),

        passport:
            getPassport(reservation),

        vehicle:
            getVehicle(reservation),

        outstanding:
            getOutstanding(reservation),

        digitalKey:
            digitalKeyStatus(reservation),

        vip:
            isVIP(reservation),

        notes:
            getReservationNotes(reservation),

        requests:
            getSpecialRequests(reservation)

    };

}


// ======================================================
// SEARCH
// ======================================================

searchInput.addEventListener(
    "input",
    () => {

        const value =
            searchInput.value
                .toLowerCase()
                .trim();


        const rows =
            reservationBody.querySelectorAll(
                ".reservation-row"
            );


        rows.forEach(row => {

            const text =
                row.innerText
                    .toLowerCase();


            row.style.display =
                text.includes(value)
                    ? ""
                    : "none";


            // Hide details row when
            // its main reservation is hidden

            const detailsRow =
                row.nextElementSibling;


            if (
                detailsRow &&
                detailsRow.classList.contains(
                    "reservation-details"
                )
            ) {

                detailsRow.style.display =
                    "none";

            }

        });

    }
);


// ======================================================
// STORAGE EVENT
// ======================================================

window.addEventListener(
    "storage",
    () => {

        reservations =

            JSON.parse(

                localStorage.getItem(
                    "reservations"
                )

            ) || [];


        guests =

            JSON.parse(

                localStorage.getItem(
                    "guests"
                )

            ) || [];


        renderReservations();

        updateDashboardStats();

    }
);


// ======================================================
// INITIALIZE
// ======================================================

updateDashboardStats();

renderReservations();


console.log(
    "✅ HotelSphere Reservation System Loaded"
);