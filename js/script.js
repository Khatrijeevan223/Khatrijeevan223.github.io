/* ===================================
   SCROLL-REVEAL ANIMATION
=================================== */

const revealElements =
    document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.2
    }
);

revealElements.forEach((element) => {
    observer.observe(element);
});


const themeButton = 
	document.getElementById("theme-toggle");

const themeIcon = 
	document.getElementById("theme-icon");

function applyTheme(theme) {
    const isDark = theme === "dark";

    document.body.classList.toggle(
        "dark-mode",
        isDark
    );

    themeIcon.textContent =
        isDark ? "☀️" : "🌙";

    themeButton.setAttribute(
        "aria-pressed",
        String(isDark)
    );

    themeButton.setAttribute(
        "aria-label",
        isDark
            ? "Switch to light mode"
            : "Switch to dark mode"
    );
}

const savedTheme =
    localStorage.getItem("portfolio-theme");

applyTheme(savedTheme === "dark" ? "dark" : "light");

themeButton.addEventListener("click", () => {
    const isCurrentlyDark =
        document.body.classList.contains("dark-mode");

    const newTheme =
        isCurrentlyDark ? "light" : "dark";

    applyTheme(newTheme);

    localStorage.setItem(
        "portfolio-theme",
        newTheme
    );
});