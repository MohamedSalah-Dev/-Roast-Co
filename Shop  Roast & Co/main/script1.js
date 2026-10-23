const menuBtn = document.getElementById("menuBtn");
const menuNav = document.getElementById("mobileNav");
const orderBtn = document.querySelector(".right-side > .btn-brown");
const darkModeBtn = document.getElementById("darkModeBtn");
const header = document.querySelector("header");

if (menuBtn && menuNav) {
    const positionOrderButton = () => {
        if (orderBtn?.classList.contains("show") && window.matchMedia("(max-width: 768px)").matches) {
            orderBtn.style.top = `${menuNav.offsetTop + menuNav.offsetHeight + 12}px`;
        }
    };

    menuBtn.addEventListener("click", () => {
        const isOpen = menuNav.classList.toggle("show");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
        orderBtn?.classList.toggle("show", isOpen);
        requestAnimationFrame(positionOrderButton);
    });

    window.addEventListener("resize", positionOrderButton);
}

const updateHeader = () => {
    header?.classList.toggle("scrolled", window.scrollY > 24);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

if (darkModeBtn) {
    const syncThemeIcon = () => {
        const isDark = document.body.classList.contains("dark-mode");
        darkModeBtn.classList.toggle("fa-moon", !isDark);
        darkModeBtn.classList.toggle("fa-sun", isDark);
        darkModeBtn.classList.toggle("fa-regular", !isDark);
        darkModeBtn.classList.toggle("fa-solid", isDark);
        darkModeBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
        darkModeBtn.setAttribute("role", "button");
        darkModeBtn.setAttribute("tabindex", "0");
    };

    const toggleTheme = () => {
        document.body.classList.toggle("dark-mode");
        syncThemeIcon();
    };

    syncThemeIcon();
    darkModeBtn.addEventListener("click", toggleTheme);
    darkModeBtn.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggleTheme();
        }
    });
}
