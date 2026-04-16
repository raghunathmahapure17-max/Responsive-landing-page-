window.addEventListener("scroll", function() {
    let navbar = document.getElementById("navbar");
    let sections = document.querySelectorAll(".section");
    let navLinks = document.querySelectorAll("#navbar ul li a");

    // Navbar color change
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

    // Active menu
    let current = "";

    sections.forEach(section => {
        let sectionTop = section.offsetTop - 100;
        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }
    });
});

// Fade animation
let sections = document.querySelectorAll(".section");

function revealSections() {
    let triggerBottom = window.innerHeight * 0.8;

    sections.forEach(section => {
        let sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < triggerBottom) {
            section.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealSections);
revealSections();
