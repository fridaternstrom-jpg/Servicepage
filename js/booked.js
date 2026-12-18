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

/*  document.addEventListener("DOMContentLoaded", function () {
const bookedTripsJson = localStorage.getItem("bookedTrips");

if (bookedTripsJson === null) {
    return;
}
const hidePreset = document.querySelector(".preset-booking");
hidePreset.classList.add("hidden");
const bookedTrips = JSON.parse(bookedTripsJson);

bookedTrips.forEach(trip => {
    const allTrips = document.querySelector(".booked-trips");
    const thisTrip = document.createElement("div");
    thisTrip.classList.add("booking");
    allTrips.appendChild(thisTrip);
    const dateForTrip = document.querySelector(".booking-date");
    thisTrip.appendChild(dateForTrip);

    const date = new Date(trip.date + "T12:00:00");
    dateForTrip.textContent = date.toLocaleDateString("sv-SE", {
        weekday: "long",
        day: "numeric",
        month: "long"
    });

});

});*/

/* const bookedTrip = {
            from: fromDestination.value,
            to: toDestination.value,
            date: dateInput.value,
            time: timeInput.value,
            deparr: depOrArr,
            returnFrom: fromDestinationReturn.value,
            returnTo: toDestinationReturn.value,
            returnDate: dateInputReturn.value,
            returnTime: timeInputReturn.value,
            returnDeparr: depOrArrReturn,
            tripType: typeOfTrip,
            recurringFrequency: frequency,
            recurringUntil: untilValue,
            seats: numberOfSeats,
            pets: ifPets,
            needs: [],
            extraInfo: moreInfo.value
        } */