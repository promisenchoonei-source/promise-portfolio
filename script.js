
// Wait until the HTML document has loaded
document.addEventListener("DOMContentLoaded", function () {

    // Display a welcome message
    console.log("Welcome to Promise's Portfolio!");

    // Get the menu button
    const menuToggle = document.getElementById("menu-toggle");

    // Get the navigation menu using its class
    const navLinks = document.querySelector(".nav-links");

    // Get all navigation links
    const navItems = document.querySelectorAll(".nav-links a");


    // MOBILE NAVIGATION
    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            const isOpen = navLinks.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

            menuToggle.textContent = isOpen ? "✕" : "☰";
        });

        // Close menu when a navigation link is clicked
        navItems.forEach(function (link) {

            link.addEventListener("click", function () {

                console.log("You clicked: " + link.textContent);

                navLinks.classList.remove("active");

                menuToggle.textContent = "☰";

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            });

        });

    } else {
        console.warn("Menu button or navigation menu was not found.");
    }


    // SCROLL REVEAL ANIMATIONS
   const revealElements = document.querySelectorAll(
    ".section-heading, .about-content, .skill-card, .project-card, .contact-content"
);

    // Add reveal class
    revealElements.forEach(function (element) {
        element.classList.add("reveal");
    });

    // Check browser support
    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.15
        });

        // Observe each element
        revealElements.forEach(function (element) {
            observer.observe(element);
        });

    } else {

        // Show elements if IntersectionObserver is unavailable
        revealElements.forEach(function (element) {
            element.classList.add("active");
        });

    }

    // Display number of elements found
    console.log("Elements found:", revealElements.length);

});

// Hide the loading screen when the website finishes loading
window.addEventListener("load", function () {
    const loader = document.getElementById("loader");

    if (loader) {
        setTimeout(function () {
            loader.classList.add("hidden");
        }, 600);
    }
});