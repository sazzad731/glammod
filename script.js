window.addEventListener("DOMContentLoaded", function () {
    function handleNavbar() {
        const menuBar = document.querySelector(".menu-bar");
        const navClose = document.querySelector(".close");
        const navUl = document.querySelector(".nav-ul");

        menuBar.addEventListener("click", () => {
            navUl.classList.add("active")
            navClose.classList.add("active")
        })
        navClose.addEventListener("click", () => {
            navUl.classList.remove("active");
            navClose.classList.remove("active");
        })
    }
    handleNavbar();
})