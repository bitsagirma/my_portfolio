// Select the menu button
const menuBtn = document.getElementById("menuBtn");

// Select navigation links
const navLinks = document.getElementById("navLinks");

// Open and close mobile menu
menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});

// Close menu after clicking a link
const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});

// Welcome message
console.log("Welcome to my personal portfolio!");