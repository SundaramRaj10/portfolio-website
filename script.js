// Dynamic year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Smooth scrolling for navbar links
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});

// Highlight active section in navbar
window.addEventListener("scroll", () => {
    let sections = document.querySelectorAll("section");
    let navLinks = document.querySelectorAll("nav a");

    sections.forEach(section => {
        let top = window.scrollY;
        let offset = section.offsetTop - 100;
        let height = section.offsetHeight;
        let id = section.getAttribute("id");

        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => link.classList.remove("active"));
            document
                .querySelector(`nav a[href="#${id}"]`)
                .classList.add("active");
        }
    });
});

// Toggle About Me text
function toggleAbout() {
    let text = document.getElementById("aboutText");

    if (text.innerText.includes("algorithms")) {
        text.innerText =
            "I am an aspiring Software Engineer who enjoys learning and building projects.";
    } else {
        text.innerText =
            "I am an aspiring Software Engineer with knowledge of data structures, algorithms, and web technologies.";
    }
}
