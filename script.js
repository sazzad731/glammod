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




    function handleMarquee() {
        const marqueeDiv = document.querySelector(".marquee-div");

        const clone = marqueeDiv.innerHTML;
        marqueeDiv.innerHTML = clone + clone + clone;

        let speed = 1;
        let position = 0;

        function scrollTicker() {
          position -= speed;

          if (Math.abs(position) >= marqueeDiv.scrollWidth / 2) {
            position = 0;
          }

          marqueeDiv.style.transform = `translateX(${position}px)`;

          requestAnimationFrame(scrollTicker);
        }

        scrollTicker();
      }
      handleMarquee();
})