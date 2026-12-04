// ===========================================
// HOTELSPHERE PAYMENTS & FINANCE
// ===========================================

// ============================
// Authentication
// ============================

const user = localStorage.getItem("user");

if (!user) {
    window.location.href = "login.html";
}

// ============================
// Logout
// ============================

const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", function(e){

    e.preventDefault();

    localStorage.removeItem("user");
    localStorage.removeItem("loggedIn");

    window.location.href = "login.html";

});

// ============================
// Logged In User
// ============================

try{

    const currentUser = JSON.parse(user);

    const profileName = document.querySelector(".profile h4");

    profileName.textContent = currentUser.name;

}catch(error){

    console.log(error);

}

// ============================
// Toast Notification
// ============================

function showToast(message,color="#2563eb"){

    const toast = document.createElement("div");

    toast.innerHTML = message;

    toast.style.position="fixed";
    toast.style.top="25px";
    toast.style.right="25px";
    toast.style.padding="15px 22px";
    toast.style.background=color;
    toast.style.color="white";
    toast.style.borderRadius="10px";
    toast.style.boxShadow="0 10px 25px rgba(0,0,0,.25)";
    toast.style.fontWeight="600";
    toast.style.opacity="0";
    toast.style.transition=".35s";
    toast.style.zIndex="9999";

    document.body.appendChild(toast);

    setTimeout(()=>{

        toast.style.opacity="1";

    },100);

    setTimeout(()=>{

        toast.style.opacity="0";

        setTimeout(()=>{

            toast.remove();

        },350);

    },2800);

}

// ============================
// Search
// ============================

const search=document.querySelector(".top-actions input");

search.addEventListener("keyup",function(){

    const value=search.value.toLowerCase();

    document.querySelectorAll("tbody tr").forEach(row=>{

        row.style.display=row.innerText.toLowerCase().includes(value)
        ? ""
        : "none";

    });

});

// ============================
// View Buttons
// ============================

document.querySelectorAll("tbody button").forEach(button=>{

    button.addEventListener("click",function(){

        const row=button.closest("tr");

        const data=[...row.children].map(td=>td.innerText);

        alert(

`Transaction Details

Reference: ${data[0]}

Guest: ${data[1]}

Room: ${data[2]}

Amount: ${data[3]}

Payment Method: ${data[4]}

Status: ${data[5]}

Invoice tools coming soon.`

        );

    });

});

// ============================
// Payment Methods
// ============================

document.querySelectorAll(".method").forEach(method=>{

    method.addEventListener("click",function(){

        document.querySelectorAll(".method").forEach(card=>{

            card.style.border="none";

        });

        method.style.border="3px solid #2563eb";

        showToast(

            "Payment Method Selected:<br>"+method.innerText,

            "#10b981"

        );

    });

});

// ============================
// New Payment
// ============================

const paymentBtn=document.querySelector(".new-payment-btn");

paymentBtn.addEventListener("click",function(){

    const guest=prompt("Guest Name");

    if(!guest) return;

    const amount=prompt("Amount");

    if(!amount) return;

    showToast(

        "Payment Created For "+guest,

        "#2563eb"

    );

});

// ============================
// Notification Bell
// ============================

const bell=document.querySelector(".notification-btn");

bell.addEventListener("click",function(){

    showToast(

        "5 Financial Notifications",

        "#f59e0b"

    );

});

// ============================
// Live Alerts
// ============================

const alerts=[

"Payment received from Room 204",

"Invoice INV-3204 generated",

"Refund request awaiting approval",

"Card payment approved",

"Outstanding invoice reminder",

"EFT payment confirmed",

"Guest deposit received"

];

setInterval(function(){

    const random=

    alerts[Math.floor(Math.random()*alerts.length)];

    showToast(random);

},25000);

// ============================
// Revenue Animation
// ============================

const revenueCard=document.querySelector(".revenue h2");

let revenue=124580;

setInterval(function(){

    revenue+=Math.floor(Math.random()*900);

    revenueCard.innerText=

    "R"+revenue.toLocaleString();

},12000);

// ============================
// Future Payment API
// ============================

/*

Future Integrations

Stripe

PayPal

Ozow

PayFast

Peach Payments

Yoco

Bank API

HotelSphere Payment Gateway

*/