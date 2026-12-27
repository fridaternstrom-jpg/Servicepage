"use strict";

const hamburgerMenu = document.querySelector("#hamburger-menu");
const menuEl = document.querySelector(".menu");
const closeMenu = document.querySelector(".close-menu");
const startMenuArrow = document.querySelector("#start-menu-arrow");
const startMenuArrowClose = document.querySelector("#start-menu-close-arrow");
const startSubMenu = document.querySelector(".start-submenu");
const infoSubMenu = document.querySelector(".info-submenu");
const infoArrow = document.querySelector("#info-arrow");
const infoCloseArrow = document.querySelector("#info-close-arrow");

    hamburgerMenu.addEventListener("click", function() {
    hamburgerMenu.setAttribute("aria-expanded", "true");
    menuEl.classList.toggle("open");
    hamburgerMenu.classList.toggle("hidden");
    closeMenu.classList.toggle("visible");
    
});

  closeMenu.addEventListener("click", function () {
    hamburgerMenu.setAttribute("aria-expanded", "false");
    menuEl.classList.toggle("open");
    closeMenu.classList.toggle("visible");
    hamburgerMenu.classList.toggle("hidden");
});

startMenuArrow.addEventListener("click", function () {
    startMenuArrow.setAttribute("aria-expanded", "true");
startSubMenu.classList.toggle("open");
startMenuArrow.classList.toggle("hidden");
startMenuArrowClose.classList.toggle("visible");
});

startMenuArrowClose.addEventListener("click", function () {
    startMenuArrow.setAttribute("aria-expanded", "false");
    startSubMenu.classList.toggle("open");
startMenuArrow.classList.toggle("hidden");
startMenuArrowClose.classList.toggle("visible");
});

infoArrow.addEventListener("click", function () {
    infoArrow.setAttribute("aria-expanded", "true");
    infoSubMenu.classList.toggle("open");
    infoArrow.classList.toggle("hidden");
    infoCloseArrow.classList.toggle("visible");
});

infoCloseArrow.addEventListener("click", function () {
    infoArrow.setAttribute("aria-expanded", "false");
    infoSubMenu.classList.toggle("open");
    infoArrow.classList.toggle("hidden");
    infoCloseArrow.classList.toggle("visible");
});

/* För att byta namn i menyfältet */
const moreInfo = document.querySelector("#moreinfo span");

function shortText() {
    if (window.matchMedia("(min-width: 900px)").matches) {
        moreInfo.textContent = "Information";
    } else {
        moreInfo.textContent ="Information om färdtjänst";
    }
}

shortText();

window.addEventListener("resize", shortText);


