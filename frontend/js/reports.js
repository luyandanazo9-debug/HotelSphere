// ======================================
// HOTELSPHERE REPORTS
// ======================================

// ----------------------
// Authentication
// ----------------------

const user = localStorage.getItem("user");

if (!user) {
    window.location.href = "login.html";
}

// ----------------------
// Logged In User
// ----------------------

try {

    const currentUser = JSON.parse(user);

    document.querySelector(".profile h4").textContent =
        currentUser.name;

} catch (err) {}


// ----------------------
// Logout
// ----------------------

document
.getElementById("logoutBtn")
.addEventListener("click",function(e){

e.preventDefault();

localStorage.removeItem("user");
localStorage.removeItem("loggedIn");

window.location.href="login.html";

});

// ======================================
// Revenue Chart
// ======================================

new Chart(

document.getElementById("revenueChart"),

{

type:"line",

data:{

labels:[
"Jan",
"Feb",
"Mar",
"Apr",
"May",
"Jun",
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],

datasets:[{

label:"Revenue",

data:[
820000,
940000,
1050000,
1170000,
1350000,
1490000,
1650000,
1820000,
2140000,
2390000,
2710000,
3200000
],

borderWidth:4,

fill:true,

tension:.4

}]

},

options:{

responsive:true,

plugins:{

legend:{
display:true
}

}

}

}

);

// ======================================
// Occupancy
// ======================================

new Chart(

document.getElementById("occupancyChart"),

{

type:"bar",

data:{

labels:[

"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"

],

datasets:[{

label:"Occupancy %",

data:[

82,
85,
88,
91,
94,
98,
96

],

borderWidth:1

}]

},

options:{

responsive:true,

scales:{

y:{

beginAtZero:true,

max:100

}

}

}

}

);

// ======================================
// Search
// ======================================

const search=document.querySelector("input");

search.addEventListener("keyup",function(){

const value=search.value.toLowerCase();

document.querySelectorAll("tbody tr").forEach(row=>{

row.style.display=

row.innerText.toLowerCase().includes(value)

? ""

: "none";

});

});

// ======================================
// Report Buttons
// ======================================

document.querySelectorAll("tbody button")

.forEach(button=>{

button.addEventListener("click",function(){

alert(

"Report generation module will be connected to PDF export later."

);

});

});

// ======================================
// Generate Button
// ======================================

document.querySelector(".generate-btn")

.addEventListener("click",function(){

alert(

"Generating Executive Report...\n\nThis will later create a PDF and Excel report."

);

});

// ======================================
// Notification Bell
// ======================================

document.querySelector(".notification-btn")

.addEventListener("click",function(){

alert(

"8 analytics notifications."

);

});

// ======================================
// Live KPI Updates
// ======================================

const cards=document.querySelectorAll(".card h2");

setInterval(()=>{

cards[1].innerText=

"R"+(

3200000+

Math.floor(Math.random()*25000)

).toLocaleString();

},10000);