// =========================
// LOADING SCREEN
// =========================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.classList.add("hidden");
    }, 800);

});

// =========================
// ANIMATED LOADING TEXT
// =========================

const loadingText = document.getElementById("loadingText");

let dots = 1;

setInterval(() => {

    dots++;

    if (dots > 3) {
        dots = 1;
    }

    loadingText.textContent = "Loading" + ".".repeat(dots);

}, 500);

// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const icon = menuToggle.querySelector("i");

    if (navLinks.classList.contains("active")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }

});


// Close menu when clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        const icon = menuToggle.querySelector("i");

        icon.classList.replace("fa-xmark", "fa-bars");

    });

});


// =========================
// ACTIVE NAVIGATION LINK
// =========================

const sections = document.querySelectorAll("section");
const navigationLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute("id");
        }

    });

    navigationLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


// =========================
// CONTACT FORM
// =========================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

// Replace this with your actual Formspree endpoint.
const formEndpoint = "https://formspree.io/f/xgakbzga";

contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = contactForm.querySelector(
        'button[type="submit"]'
    );

    const originalButtonText = submitButton.innerHTML;

    // Show the sending state.
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    formMessage.textContent = "";
    formMessage.classList.remove("form-error");

    try {
        const response = await fetch(formEndpoint, {
            method: "POST",
            body: new FormData(contactForm),
            headers: {
                Accept: "application/json"
            }
        });

        if (!response.ok) {
            throw new Error("Message could not be sent.");
        }

        const name = document.getElementById("name").value;

        formMessage.textContent =
            `Thanks, ${name}! Your message has been sent successfully.`;

        contactForm.reset();

    } catch (error) {
        formMessage.textContent =
            "Sorry, something went wrong. Please try again.";

        formMessage.classList.add("form-error");

    } finally {
        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonText;
    }
});


// =========================
// AUTOMATIC COPYRIGHT YEAR
// =========================

document.getElementById("year").textContent =
    new Date().getFullYear();


// =========================
// ANIMATED SCROLL INDICATOR
// =========================

const scrollIndicator = document.getElementById("scrollIndicator");

let scrollTimer;

function isNearBottom() {

    const scrollPosition = window.scrollY + window.innerHeight;

    const pageHeight = document.documentElement.scrollHeight;

    return pageHeight - scrollPosition < 150;

}

function updateScrollIndicator() {

    if (isNearBottom()) {
        scrollIndicator.classList.add("hidden");
        clearTimeout(scrollTimer);
        return;
    }

    scrollIndicator.classList.add("hidden");

    clearTimeout(scrollTimer);

    scrollTimer = setTimeout(() => {

        if (!isNearBottom()) {
            scrollIndicator.classList.remove("hidden");
        }

    }, 5000);

}

window.addEventListener("scroll", updateScrollIndicator);

window.addEventListener("load", updateScrollIndicator);

window.addEventListener("resize", updateScrollIndicator);
