// =========================
// MOBILE MENU
// =========================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");


menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});


// Close mobile menu after clicking a link

const navigationLinks = document.querySelectorAll(".nav-links a");


navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});


// =========================
// BOOKING FORM
// =========================

const bookingForm = document.getElementById("bookingForm");

const formMessage = document.getElementById("formMessage");


bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const date = document.getElementById("date").value;

    const guests = document.getElementById("guests").value;


    if (
        name === "" ||
        email === "" ||
        date === "" ||
        guests === ""
    ) {

        formMessage.textContent =
            "Please complete all required fields.";

        return;

    }


    formMessage.textContent =
        "Thank you, " + name +
        ". Your booking request has been received.";


    bookingForm.reset();

});