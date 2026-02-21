let menuIcon = document.querySelector(".menu-icon");
let navRight = document.querySelector(".nav-right");

menuIcon.addEventListener("click", () => {
    navRight.classList.toggle("show");
    menuIcon.classList.toggle("active");
});
