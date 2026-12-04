const user = localStorage.getItem("user");

if (!user) {

    window.location.href = "login.html";

}

// ---------------------------
// Logged In User
// ---------------------------

try{

    const currentUser = JSON.parse(user);

    document.querySelector(".profile h4").textContent =
    currentUser.name;

}catch(error){

    console.log(error);

}

// ---------------------------
// Logout
// ---------------------------

document
.getElementById("logoutBtn")
.addEventListener("click",function(e){

    e.preventDefault();

    localStorage.removeItem("user");
    localStorage.removeItem("loggedIn");

    window.location.href="login.html";

});

// ---------------------------
// Toast Notification
// ---------------------------

function showToast(message,color="#2563eb"){

    const toast=document.createElement("div");

    toast.innerHTML=message;

    toast.style.position="fixed";
    toast.style.top="25px";
    toast.style.right="25px";
    toast.style.padding="15px 22px";
    toast.style.background=color;
    toast.style.color="white";
    toast.style.borderRadius="10px";
    toast.style.fontWeight="600";
    toast.style.boxShadow="0 10px 25px rgba(0,0,0,.25)";
    toast.style.opacity="0";
    toast.style.transition=".3s";
    toast.style.zIndex="9999";

    document.body.appendChild(toast);

    setTimeout(()=>{

        toast.style.opacity="1";

    },100);

    setTimeout(()=>{

        toast.style.opacity="0";

        setTimeout(()=>{

            toast.remove();

        },300);

    },2500);

}

// ---------------------------
// Save Button
// ---------------------------

const saveButton=document.querySelector(".save-btn");

saveButton.addEventListener("click",function(){

    const settings={

        hotelName:
        document.querySelectorAll(".settings-grid input")[0].value,

        email:
        document.querySelectorAll(".settings-grid input")[1].value,

        phone:
        document.querySelectorAll(".settings-grid input")[2].value,

        website:
        document.querySelectorAll(".settings-grid input")[3].value,

        city:
        document.querySelectorAll(".settings-grid input")[4].value,

        country:
        document.querySelectorAll(".settings-grid input")[5].value

    };

    localStorage.setItem(

        "hotelSettings",

        JSON.stringify(settings)

    );

    showToast(

        "Settings Saved Successfully",

        "#10b981"

    );

});

// ---------------------------
// Load Settings
// ---------------------------

const saved=

localStorage.getItem("hotelSettings");

if(saved){

    const settings=JSON.parse(saved);

    const inputs=document.querySelectorAll(".settings-grid input");

    inputs[0].value=settings.hotelName || "";
    inputs[1].value=settings.email || "";
    inputs[2].value=settings.phone || "";
    inputs[3].value=settings.website || "";
    inputs[4].value=settings.city || "";
    inputs[5].value=settings.country || "";

}

// ---------------------------
// Toggle Switches
// ---------------------------

document.querySelectorAll(

".toggle-list input"

).forEach(toggle=>{

toggle.addEventListener("change",function(){

showToast(

toggle.checked

?

"Setting Enabled"

:

"Setting Disabled",

toggle.checked

?

"#10b981"

:

"#ef4444"

);

});

});

// ---------------------------
// Integration Buttons
// ---------------------------

document.querySelectorAll(

".integration-card button"

).forEach(button=>{

button.addEventListener("click",function(){

const service=

button.parentElement.querySelector("h3").innerText;

showToast(

service+" integration will be available in Phase 2."

);

});

});

// ---------------------------
// Security Buttons
// ---------------------------

document.querySelectorAll(

"tbody button"

).forEach(button=>{

button.addEventListener("click",function(){

const feature=

button.closest("tr").children[0].innerText;

showToast(

feature+" configuration coming soon."

);

});

});

// ---------------------------
// Welcome
// ---------------------------

setTimeout(()=>{

showToast(

"Welcome to HotelSphere Settings"

);

},600);