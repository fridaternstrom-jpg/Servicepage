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

/* Skapar resor som finns i localStorage när sidan laddas */

document.addEventListener("DOMContentLoaded", function () {

    /* Tittar vilka resor som finns sparade */
    const bookedTripsJson = localStorage.getItem("bookedTrips");

    /* Om det inte finns några, gör inget (då kommer "du har inga bokade resor" visas)*/
    if (bookedTripsJson === null) {
        return;
    }
    /* Om det finns, göm "du har inga bokade resor" */
    const hidePreset = document.querySelector(".preset-booking");
    hidePreset.classList.add("hidden");

    /* Gör om resorna från storage till sin originalform */
    const bookedTrips = JSON.parse(bookedTripsJson);

    /* Lägger dem i ordning efter datum */
    bookedTrips.sort((a, b) => {
        return new Date(a.date) - new Date(b.date);
    });

    /* Hämtar info om nya resor, om inga finns - tom array */
    let newBookingIDs = JSON.parse(sessionStorage.getItem("newBookingIDs")) || [];

    /* Loopar resorna var för sig */
    bookedTrips.forEach(trip => {

        /* Hämtar mall för nya bokningar genom kloning*/
        const template = document.querySelector(".for-bookings");
        const thisTrip = template.cloneNode(true);
        thisTrip.classList.remove("hidden");
        thisTrip.classList.remove("for-bookings");
        document.querySelector(".booked-trips").appendChild(thisTrip);

        

        /* Skapar en "Den här resan är ny! från sessionstorage" */
        if (newBookingIDs.includes(trip.id)) {
            const newTrip = thisTrip.querySelector(".new-trip");
            newTrip.classList.remove("hidden");
            const newInfo = document.createElement("p");
            newInfo.classList.add("new-notice");
            newInfo.textContent = "Resan är bokad!";
            newTrip.appendChild(newInfo);
        }

        /* Lägger in datan från själva resan */

        /* Datum */
        const dateForTrip = thisTrip.querySelector(".booking-date");

        const thisDate = new Date(trip.date + "T12:00:00");

        let formattedDate = thisDate.toLocaleDateString("sv-SE", {
            weekday: "long",
            day: "numeric",
            month: "long"
        });
        /* Gör veckodagens första bokstav stor */
        dateForTrip.textContent = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);



        /* Om det är avgång eller ankomst */
        const depArr = thisTrip.querySelector(".deparr");
        depArr.textContent = trip.deparr;

        /* Tid */
        const timeForTrip = thisTrip.querySelector(".booking-time");
        timeForTrip.textContent = trip.time;

        /* Resan går från */
        const fromTrip = thisTrip.querySelector(".from");
        fromTrip.textContent = trip.from;

        /* Resan går till */
        const toTrip = thisTrip.querySelector(".to");
        toTrip.textContent = trip.to;

        /* Särskilda behov, och alla som är i små blå rutor*/
        const blueBox = thisTrip.querySelector(".blue-infoboxes");

        (trip.needs || []).forEach(need => {
            const newNeed = document.createElement("div");
            newNeed.classList.add("blue-p");

            const newIcon = document.createElement("img");
            newIcon.src = "images/check.svg";
            newIcon.alt = "ikryssad";

            const newText = document.createElement("p");
            newText.textContent = need;

            newNeed.appendChild(newIcon);
            newNeed.appendChild(newText);
            blueBox.appendChild(newNeed);
        });

        /* Sittplatser */
        const newSeating = document.createElement("div");
        newSeating.classList.add("blue-p");
        const numberOfSeats = document.createElement("p");
        const seatingIcon = document.createElement("img");
        seatingIcon.src = "images/check.svg";
        seatingIcon.alt = "ikryssad";
        numberOfSeats.textContent = trip.seats;
        newSeating.appendChild(seatingIcon);
        newSeating.appendChild(numberOfSeats);
        blueBox.appendChild(newSeating);

        const newPets = document.createElement("div");
        newPets.classList.add("blue-p");
        const ifPets = document.createElement("p");
        const petsIcon = document.createElement("img");
        petsIcon.src = "images/check.svg";
        petsIcon.alt = "ikryssad";
        ifPets.textContent = trip.pets;
        newPets.appendChild(petsIcon);
        newPets.appendChild(ifPets);
        blueBox.appendChild(newPets);

        /* Om det är en återkommande resa */
        if (trip.tripType === "Återkommande enkelresa" || trip.tripType === "Återkommande tur och retur") {
            const recurringInfo = thisTrip.querySelector(".recurring-info");
            recurringInfo.classList.remove("hidden");
            const recurringAlternatives = document.createElement("p");
            recurringAlternatives.classList.add("recurring-alternatives");

            /* Om det finns en array med (för val av egna dagar) */
            if (Array.isArray(trip.recurringFrequency)) {
                recurringAlternatives.textContent = trip.recurringFrequency.join(", ");
            } else {
                recurringAlternatives.textContent = trip.recurringFrequency;
            }
            recurringInfo.appendChild(recurringAlternatives);
        }

        if (trip.extraInfo.trim() !== "") {
            const infoField = thisTrip.querySelector(".info-field");
            infoField.classList.remove("hidden");
            const userInfo = document.createElement("p");
            userInfo.classList.add("user-info");
            userInfo.textContent = trip.extraInfo;
            infoField.appendChild(userInfo);
        }
    });

    if (newBookingIDs.length > 0) {
        const bookingNotice = document.querySelector(".new-booking-notice");
        bookingNotice.classList.remove("hidden");
        const confirmation = document.createElement("p");
        confirmation.classList.add("new-booking");

        const newTrips = bookedTrips.filter(trip =>
            newBookingIDs.includes(trip.id)
        );

        const newDates = [];

        newTrips.forEach(trip => {
            const tripDate = new Date(trip.date + "T12:00:00");

            let rightDate = tripDate.toLocaleDateString("sv-SE", {
                weekday: "long",
                day: "numeric",
                month: "long"
            });

            /* Skapar rätt format på utskriften */
            let dateParts = rightDate.split(" ");
            rightDate = dateParts[0].charAt(0) + dateParts[0].slice(1) + "en den " + dateParts.slice(1).join(" ");
            
            newDates.push(rightDate);
        });

        if (newDates.length > 1) {
            confirmation.textContent = `Resorna ${newDates[0]} och ${newDates[1]} har bokats!`;
        } else { confirmation.textContent = `Resan ${newDates[0]} har bokats!`; }
        
        bookingNotice.appendChild(confirmation);
    }

        /* Tar bort "nya" resor från storage */
        sessionStorage.removeItem("newBookingIDs");   
});
