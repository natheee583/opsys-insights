/* =========================
   MOBILE MENU
========================= */

const menuButton = document.getElementById("menuButton");

const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", function () {

    navLinks.classList.toggle("mobile-menu");

});


/* =========================
   CONTACT FORM
========================= */

const form = document.querySelector(".contact-form");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    const email = document.getElementById("email").value;

    const company = document.getElementById("company").value;

    const service = document.getElementById("service").value;

    const message = document.getElementById("message").value;


    const subject =
        "Opsys Insights Website Enquiry";


    const body =
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Company: " + company + "\n" +
        "Service: " + service + "\n\n" +
        "Message:\n" + message;


    window.location.href =
        "mailto:info@opsysinsights.com" +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);

});


/* =========================
   NAVIGATION
========================= */

document.querySelectorAll('a[href^="#"]').forEach(function(link) {

    link.addEventListener("click", function(event) {

        const target =
            document.querySelector(
                this.getAttribute("href")
            );

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});