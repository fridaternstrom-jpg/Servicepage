"use-strict";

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


/* För bokningsformuläret */

const toDestination = document.querySelector("#to-destination");
const fromDestination = document.querySelector("#from-destination");
const dateInput = document.querySelector("#dateInput");
const timeInput = document.querySelector("#time-input");
const departureChoice = document.querySelector("#departure-box");
const arrivalChoice = document.querySelector("#arrival-box");
const departureCheck = document.querySelector("#check-departure");
const arrivalCheck = document.querySelector("#check-arrival");

departureChoice.addEventListener("click", function () {
    departureChoice.classList.add("active");
    arrivalChoice.classList.remove("active");
    departureCheck.classList.remove("hidden");
    arrivalCheck.classList.add("hidden");
});

arrivalChoice.addEventListener("click", function () {
    departureChoice.classList.remove("active");
    arrivalChoice.classList.add("active");
    departureCheck.classList.add("hidden");
    arrivalCheck.classList.remove("hidden");
});

/* För valen av typ av resa */

const typeOfTripArrow = document.querySelector("#trip-arrow-down");
const singleTrip = document.querySelector("#single-trip");
const roundTrip = document.querySelector("#round-trip");
const recurrentTrip = document.querySelector("#recurrent-trip");
const typeOfTripArrowHide = document.querySelector("#trip-arrow-up");


typeOfTripArrow.addEventListener("click", function () {
typeOfTripArrowHide.classList.toggle("hidden");
    typeOfTripArrow.classList.toggle("hidden");
    singleTrip.classList.toggle("activated");
    roundTrip.classList.remove("hidden");
    roundTrip.classList.add("alternatives");
    recurrentTrip.classList.remove("hidden");
    recurrentTrip.classList.add("alternatives");
});

typeOfTripArrowHide.addEventListener("click", function () {
    typeOfTripArrowHide.classList.toggle("hidden");
    typeOfTripArrow.classList.toggle("hidden");
    singleTrip.classList.toggle("activated");
    roundTrip.classList.add("hidden");
    recurrentTrip.classList.add("hidden");
});

