/* ========================================
   WR AGENCY — JAVASCRIPT
======================================== */


/* ========================================
   STICKY HEADER
======================================== */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (header) {

        if (window.scrollY > 50) {
            header.classList.add("sticky");
        } else {
            header.classList.remove("sticky");
        }

    }

});


/* ========================================
   ACTIVE NAVIGATION
======================================== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


/* ========================================
   SMOOTH NAVIGATION
======================================== */

navLinks.forEach(link => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (targetId && targetId.startsWith("#")) {

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        }

    });

});


/* ========================================
   CONTACT FORM
======================================== */

const contactForm = document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = contactForm.querySelector(
            'input[type="text"]'
        ).value;

        const email = contactForm.querySelector(
            'input[type="email"]'
        ).value;

        const message = contactForm.querySelector(
            "textarea"
        ).value;

        const subject = encodeURIComponent(
            "New Project Inquiry - WR Agency"
        );

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nProject Details:\n" + message
        );

        window.location.href =
            "mailto:wahidurrehmanofficial461@gmail.com" +
            "?subject=" + subject +
            "&body=" + body;

    });

}


/* ========================================
   CURRENT YEAR
======================================== */

const yearElement = document.querySelector(".copyright");

if (yearElement) {

    yearElement.innerHTML =
        `© ${new Date().getFullYear()} WR Agency. All Rights Reserved.`;

}