// ===========================
// Load Guests
// ===========================

let guests = JSON.parse(localStorage.getItem("guests")) || [];

const table = document.getElementById("guestTable").querySelector("tbody");
const search = document.getElementById("guestSearch");

// ===========================
// Render Guests
// ===========================

function renderGuests(){

table.innerHTML="";

guests.forEach((guest,index)=>{

table.innerHTML+=`

<tr>

<td>${guest.id}</td>

<td>${guest.name}</td>

<td>${guest.email}</td>

<td>${guest.phone}</td>

<td>${guest.country}</td>

<td>${guest.room}</td>

<td>${guest.vip?"<span class='vip'>YES</span>":"No"}</td>

<td><span class="badge success">${guest.status}</span></td>

<td>

<button class="action view">View</button>

<button class="action edit">Edit</button>

</td>

</tr>

`;

});

localStorage.setItem("guests",JSON.stringify(guests));

}

renderGuests();

// ===========================
// Search
// ===========================

search.addEventListener("keyup",()=>{

const value=search.value.toLowerCase();

const rows=table.querySelectorAll("tr");

rows.forEach(row=>{

row.style.display=row.innerText.toLowerCase().includes(value)?"":"none";

});

});