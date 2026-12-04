
const searchButton =
    document.getElementById("searchButton");


if (searchButton) {

    const destinationInput =
        document.getElementById("destination");

    const checkinInput =
        document.getElementById("checkin");

    const checkoutInput =
        document.getElementById("checkout");

    const guestsInput =
        document.getElementById("guests");


    searchButton.addEventListener("click", function () {

        const destination =
            destinationInput.value.trim();

        const checkin =
            checkinInput.value;

        const checkout =
            checkoutInput.value;

        const guests =
            guestsInput.value;


        // Check destination

        if (destination === "") {

            alert(
                "Please enter a destination."
            );

            destinationInput.focus();

            return;
        }


        // Check check-in

        if (checkin === "") {

            alert(
                "Please select your check-in date."
            );

            checkinInput.focus();

            return;
        }


        // Check check-out

        if (checkout === "") {

            alert(
                "Please select your check-out date."
            );

            checkoutInput.focus();

            return;
        }


        // Make sure checkout is after checkin

        if (checkout <= checkin) {

            alert(
                "Your check-out date must be after your check-in date."
            );

            checkoutInput.focus();

            return;
        }


        // Save search information

        const searchData = {

            destination: destination,

            checkin: checkin,

            checkout: checkout,

            guests: guests

        };


        localStorage.setItem(
            "hotelSphereSearch",
            JSON.stringify(searchData)
        );


        // Redirect to results

        window.location.href =
            "pages/search.html";

    });

}


// =========================================================
// FAVORITE BUTTONS
// =========================================================

const favoriteButtons =
    document.querySelectorAll(
        ".favorite-button, .result-favorite"
    );


favoriteButtons.forEach(function (button) {

    button.addEventListener(
        "click",
        function () {

            if (
                button.textContent.trim() === "♡"
            ) {

                button.textContent = "♥";

            } else {

                button.textContent = "♡";

            }

        }
    );

});


// =========================================================
// NEWSLETTER
// =========================================================

const newsletterForm =
    document.getElementById(
        "newsletterForm"
    );


if (newsletterForm) {

    newsletterForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const newsletterEmail =
                document.getElementById(
                    "newsletterEmail"
                );


            if (
                !newsletterEmail ||
                newsletterEmail.value.trim() === ""
            ) {

                alert(
                    "Please enter your email address."
                );

                return;
            }


            alert(
                "Thanks for subscribing to HotelSphere!"
            );


            newsletterForm.reset();

        }
    );

}


// =========================================================
// CURRENT YEAR
// =========================================================

const currentYear =
    new Date().getFullYear();


console.log(
    `HotelSphere © ${currentYear}`
);
