
// Welcome Message
window.addEventListener("load", function () {
    console.log("Welcome to My Portfolio Website!");
});

// Navbar Click Message
const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        console.log("You clicked: " + link.textContent);
    });
});

// View My Work Button
const workButton = document.querySelector(".btn");

workButton.addEventListener("click", function () {
    alert("Welcome to my Projects Section!");
});
