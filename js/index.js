"use strict";

const hamburgerMenu = document.querySelector("#hamburger-menu");
const menuEl = document.querySelector(".menu");
const closeMenu = document.querySelector(".close-menu");
const startMenuArrow = document.querySelector("#start-menu-arrow");
const startMenuArrowClose = document.querySelector("#start-menu-close-arrow");
const subMenu = document.querySelector(".submenu");

hamburgerMenu.addEventListener("click", function() {
    menuEl.classList.toggle("open");
    hamburgerMenu.classList.toggle("hidden");
    closeMenu.classList.toggle("visible");
    
});

  closeMenu.addEventListener("click", function () {
    menuEl.classList.toggle("open");
    closeMenu.classList.toggle("visible");
    hamburgerMenu.classList.toggle("hidden");
});

startMenuArrow.addEventListener("click", function () {
subMenu.classList.toggle("open");
startMenuArrow.classList.toggle("hidden");
startMenuArrowClose.classList.toggle("visible");
});

startMenuArrowClose.addEventListener("click", function () {
    subMenu.classList.toggle("open");
startMenuArrow.classList.toggle("hidden");
startMenuArrowClose.classList.toggle("visible");
});