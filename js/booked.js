"use strict";

/* För mobilmenyn */
const hamburgerMenu = document.querySelector("#hamburger-menu");
const menuEl = document.querySelector(".menu");
const closeMenu = document.querySelector(".close-menu");
const startMenuArrow = document.querySelector("#start-menu-arrow");
const startMenuArrowClose = document.querySelector("#start-menu-close-arrow");
const startSubMenu = document.querySelector(".start-submenu");
const infoSubMenu = document.querySelector(".info-submenu");
const infoArrow = document.querySelector("#info-arrow");
const infoCloseArrow = document.querySelector("#info-close-arrow");

hamburgerMenu.addEventListener("click", function () {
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
    startSubMenu.classList.toggle("open");
    startMenuArrow.classList.toggle("hidden");
    startMenuArrowClose.classList.toggle("visible");
});

startMenuArrowClose.addEventListener("click", function () {
    startSubMenu.classList.toggle("open");
    startMenuArrow.classList.toggle("hidden");
    startMenuArrowClose.classList.toggle("visible");
});

infoArrow.addEventListener("click", function () {
    infoSubMenu.classList.toggle("open");
    infoArrow.classList.toggle("hidden");
    infoCloseArrow.classList.toggle("visible");
});

infoCloseArrow.addEventListener("click", function () {
    infoSubMenu.classList.toggle("open");
    infoArrow.classList.toggle("hidden");
    infoCloseArrow.classList.toggle("visible");
});

/* Skapar resor som finns i localStorage när sidan laddas */

document.addEventListener("DOMContentLoaded", function () {
const bookedTripJson = localStorage.getItem("bookedTrip");

if (bookedTripJson === null) {
    return;
}

const bookedTrip = JSON.parse(bookedTripJson);
const bookedTripInfo = document.querySelector(".booking");

});