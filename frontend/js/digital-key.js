// ==========================================
// HOTELSPHERE DIGITAL KEY SYSTEM
// Enterprise Version
// Part 1
// ==========================================

// -------------------------------
// Load Reservation
// -------------------------------

const reservation = JSON.parse(
    localStorage.getItem("selectedReservation")
);

if (!reservation) {

    alert("No reservation selected.");

    window.location.href = "reservations.html";

}

// -------------------------------
// Elements
// -------------------------------

const guestName =
document.getElementById("guestName");

const guestEmail =
document.getElementById("guestEmail");

const roomNumber =
document.getElementById("roomNumber");

const roomType =
document.getElementById("roomType");

const checkIn =
document.getElementById("checkIn");

const checkOut =
document.getElementById("checkOut");

const timer =
document.getElementById("timer");

const qrImage =
document.getElementById("qrImage");

const keyStatus =
document.getElementById("keyStatus");

const keyId =
document.getElementById("keyId");

const refreshBtn =
document.getElementById("refreshBtn");

const downloadBtn =
document.getElementById("downloadBtn");

const disableBtn =
document.getElementById("disableBtn");

const emailBtn =
document.getElementById("emailBtn");

// -------------------------------
// Populate Guest Information
// -------------------------------

guestName.textContent =
reservation.name;

guestEmail.textContent =
reservation.email;

roomNumber.textContent =
reservation.room;

roomType.textContent =
reservation.roomType;

checkIn.textContent =
reservation.checkIn;

checkOut.textContent =
reservation.checkOut;

// -------------------------------
// Generate Key ID
// -------------------------------

const digitalKey =

`HS-${reservation.id}-${reservation.room}-${Math.random()

.toString(36)

.substring(2,8)

.toUpperCase()}`;

keyId.textContent = digitalKey;

// -------------------------------
// Generate QR
// -------------------------------

qrImage.src =

"https://api.qrserver.com/v1/create-qr-code/?size=320x320&data="

+

encodeURIComponent(digitalKey);

// ==========================================
// HOTELSPHERE DIGITAL KEY SYSTEM
// Part 2
// Countdown & Status
// ==========================================

// -------------------------------
// Expiry Date
// -------------------------------

// Key expires at 12:00 on checkout day
let expiry = new Date(reservation.checkOut);

expiry.setHours(12);
expiry.setMinutes(0);
expiry.setSeconds(0);

// -------------------------------
// Countdown
// -------------------------------

function updateTimer() {

    const now = new Date();

    const distance = expiry - now;

    if (distance <= 0) {

        timer.textContent = "Expired";

        keyStatus.textContent = "EXPIRED";

        keyStatus.classList.remove("active");
        keyStatus.classList.add("expired");

        return;

    }

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24))
        /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60))
        /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60))
        /
        1000
    );

    timer.textContent =
        `${days}d ${hours}h ${minutes}m ${seconds}s`;

}

updateTimer();

setInterval(updateTimer,1000);

// -------------------------------
// Reservation Status
// -------------------------------

switch(reservation.status){

    case "Checked In":

        keyStatus.textContent="ACTIVE";

        keyStatus.classList.add("active");

        break;

    case "Checked Out":

        keyStatus.textContent="EXPIRED";

        keyStatus.classList.add("expired");

        break;

    default:

        keyStatus.textContent="PENDING";

}

// ==========================================
// HOTELSPHERE DIGITAL KEY SYSTEM
// Part 3
// Key Actions
// ==========================================

// -------------------------------
// Save Key
// -------------------------------

function saveKey() {

    let keys = JSON.parse(

        localStorage.getItem("digitalKeys")

    ) || [];

    const index = keys.findIndex(

        k => k.reservationId === reservation.id

    );

    const data = {

        reservationId: reservation.id,

        guest: reservation.name,

        room: reservation.room,

        email: reservation.email,

        keyId: keyId.textContent,

        qr: qrImage.src,

        status: keyStatus.textContent,

        expires: expiry.toISOString()

    };

    if (index >= 0) {

        keys[index] = data;

    } else {

        keys.push(data);

    }

    localStorage.setItem(

        "digitalKeys",

        JSON.stringify(keys)

    );

}

saveKey();

// -------------------------------
// Regenerate Key
// -------------------------------

refreshBtn.addEventListener("click", () => {

    const newKey =

        `HS-${reservation.id}-${reservation.room}-${Math.random()

            .toString(36)

            .substring(2,8)

            .toUpperCase()}`;

    keyId.textContent = newKey;

    qrImage.src =

        "https://api.qrserver.com/v1/create-qr-code/?size=320x320&data=" +

        encodeURIComponent(newKey);

    saveKey();

    alert("A new digital key has been generated.");

});

// -------------------------------
// Download QR
// -------------------------------

downloadBtn.addEventListener("click", () => {

    const link = document.createElement("a");

    link.href = qrImage.src;

    link.download =

        `${reservation.room}-Digital-Key.png`;

    link.click();

});

// -------------------------------
// Disable Key
// -------------------------------

disableBtn.addEventListener("click", () => {

    if (!confirm("Disable this digital key?")) {

        return;

    }

    keyStatus.textContent = "DISABLED";

    keyStatus.classList.remove(

        "active",

        "expired"

    );

    keyStatus.classList.add("disabled");

    saveKey();

    alert("Digital key disabled.");

});

// -------------------------------
// Email Guest (Demo)
// -------------------------------

emailBtn.addEventListener("click", async () => {

    if (!reservation.email) {
        alert("This guest does not have an email address.");
        return;
    }

    if (keyStatus.textContent !== "ACTIVE") {
        alert("This digital key is not active.");
        return;
    }

    emailBtn.disabled = true;
    emailBtn.textContent = "📤 Sending...";

    try {

        const response = await fetch(
            "http://localhost:4000/api/email/send-room-key",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    guestName: reservation.name,
                    guestEmail: reservation.email,
                    roomNumber: reservation.room,
                    keyId: keyId.textContent,
                    qrUrl: qrImage.src,
                    expires: expiry.toISOString()
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to send email.");
        }

        alert(`✅ Digital room key sent to ${reservation.email}`);

        addHistory("📧 Key Sent to Guest");

    } catch (error) {

        console.error("Email error:", error);

        alert(
            "❌ Failed to send the digital key.\n\n" +
            error.message
        );

    } finally {

        emailBtn.disabled = false;
        emailBtn.textContent = "📧 Email Guest";

    }

});

// ==========================================
// HOTELSPHERE DIGITAL KEY SYSTEM
// Part 4
// Access Logs
// ==========================================

// -------------------------------
// History Container
// -------------------------------

const history =

document.getElementById(

    "accessHistory"

);

// -------------------------------
// Events
// -------------------------------

const events = [

"🚪 Room Unlocked",

"🛗 Elevator Access",

"🏋 Gym Entry",

"🏊 Swimming Pool",

"🚗 Parking Garage",

"🍽 Restaurant Access",

"💆 Spa Access",

"🏨 Lobby Entrance"

];

// -------------------------------
// Add Log
// -------------------------------

function addHistory(event){

    if(!history) return;

    const item =

    document.createElement("div");

    item.className="history-item";

    const time =

    new Date()

    .toLocaleTimeString([],{

        hour:"2-digit",

        minute:"2-digit"

    });

    item.innerHTML=`

        <strong>${event}</strong>

        <span>${time}</span>

    `;

    history.prepend(item);

    while(

        history.children.length>10

    ){

        history.removeChild(

            history.lastChild

        );

    }

}

// -------------------------------
// Initial Entries
// -------------------------------

addHistory("🏨 Digital Key Created");

addHistory("📱 QR Generated");

// -------------------------------
// Live Events
// -------------------------------

setInterval(()=>{

    const event=

    events[

        Math.floor(

            Math.random()

            * events.length

        )

    ];

    addHistory(event);

},15000);

// -------------------------------
// Refresh Log
// -------------------------------

refreshBtn.addEventListener(

"click",

()=>{

    addHistory(

        "🔄 Key Regenerated"

    );

}

);

disableBtn.addEventListener(

"click",

()=>{

    addHistory(

        "🚫 Key Disabled"

    );

}

);

downloadBtn.addEventListener(

"click",

()=>{

    addHistory(

        "⬇ QR Downloaded"

    );

}

);

emailBtn.addEventListener(

"click",

()=>{

    addHistory(

        "📧 Key Sent"

    );

}
);

// ==========================================
// HOTELSPHERE DIGITAL KEY SYSTEM
// Part 5
// Integration
// ==========================================

// -------------------------------
// Notify Dashboard
// -------------------------------

let dashboardActivity = JSON.parse(
    localStorage.getItem("dashboardActivity")
) || [];

dashboardActivity.unshift({
    time: new Date().toLocaleString(),
    message: `🔑 Digital key issued for Room ${reservation.room} (${reservation.name})`
});

dashboardActivity = dashboardActivity.slice(0, 20);

localStorage.setItem(
    "dashboardActivity",
    JSON.stringify(dashboardActivity)
);

// -------------------------------
// Update Room Status
// -------------------------------

let rooms = JSON.parse(
    localStorage.getItem("rooms")
) || [];

const room = rooms.find(r => String(r.number) === String(reservation.room));

if (room) {

    room.digitalKey = true;
    room.keyStatus = keyStatus.textContent;
    room.lastUpdated = new Date().toLocaleString();

    localStorage.setItem(
        "rooms",
        JSON.stringify(rooms)
    );

}

// -------------------------------
// Update Guest
// -------------------------------

let guests = JSON.parse(
    localStorage.getItem("guests")
) || [];

const guest = guests.find(
    g => g.email === reservation.email
);

if (guest) {

    guest.digitalKey = true;
    guest.room = reservation.room;

    localStorage.setItem(
        "guests",
        JSON.stringify(guests)
    );

}

// -------------------------------
// Return Button
// -------------------------------

const backBtn = document.createElement("button");

backBtn.textContent = "⬅ Back to Reservations";

backBtn.style.marginTop = "20px";

backBtn.onclick = () => {

    window.location.href =
        "reservations.html";

};

document.body.appendChild(backBtn);

// -------------------------------
// Logout
// -------------------------------

const logoutBtn =
document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.onclick = () => {

        localStorage.removeItem("user");

        window.location.href =
            "../index.html";

    };

}

console.log("HotelSphere Digital Key Loaded Successfully");