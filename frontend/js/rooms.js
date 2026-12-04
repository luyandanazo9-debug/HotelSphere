const grid=document.getElementById("roomsGrid");

const search=document.getElementById("roomSearch");

const reservations=

JSON.parse(localStorage.getItem("reservations"))||[];

const roomTypes={

101:"Standard",

102:"Standard",

103:"Standard",

104:"Standard",

201:"Deluxe",

202:"Deluxe",

203:"Deluxe",

204:"Deluxe",

301:"Executive",

302:"Executive",

303:"Executive",

304:"Executive",

401:"Presidential Suite",

402:"Presidential Suite"

};

function roomStatus(number){

const reservation=

reservations.find(r=>

Number(r.room)===number &&

r.status==="Checked In"

);

if(reservation){

return{

status:"Occupied",

class:"occupied"

};

}

return{

status:"Available",

class:"available"

};

}

function renderRooms(){

grid.innerHTML="";

Object.keys(roomTypes).forEach(room=>{

const info=

roomStatus(Number(room));

grid.innerHTML+=`

<div class="room-card">

<div class="room-number">

Room ${room}

</div>

<div class="room-type">

${roomTypes[room]}

</div>

<span class="status ${info.class}">

${info.status}

</span>

<button>

View Room

</button>

</div>

`;

});

}

renderRooms();

search.addEventListener("keyup",()=>{

const value=

search.value.toLowerCase();

const cards=

document.querySelectorAll(".room-card");

cards.forEach(card=>{

card.style.display=

card.innerText.toLowerCase().includes(value)

?

""

:

"none";

});

});