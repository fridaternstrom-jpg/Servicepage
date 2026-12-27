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

/* Funktion för att lägga till och ta bort hidden */
function hideUnhide(hide, unhide) {
    hide.forEach(function(seenElement) {
        seenElement.classList.add("hidden");
    });

    unhide.forEach(function (hiddenElement) {
        hiddenElement.classList.remove("hidden");
    });
}

/* För att öppna de olika vanliga frågorna */
const allergyOpen = document.querySelector("#allergy-open");
const allergyClose = document.querySelector("#allergy-close");
const allergyAnswer = document.querySelector("#allergy-answer");

allergyOpen.addEventListener("click", function() {
    hideUnhide([allergyOpen], [allergyClose, allergyAnswer]);
});

allergyClose.addEventListener("click", function() {
    hideUnhide([allergyClose, allergyAnswer], [allergyOpen]);
});

const petsOpen = document.querySelector("#pets-open");
const petsClose = document.querySelector("#pets-close");
const petsAnswer = document.querySelector("#pets-answer");

petsOpen.addEventListener("click", function() {
    hideUnhide([petsOpen], [petsClose, petsAnswer]);
});

petsClose.addEventListener("click", function() {
    hideUnhide([petsClose, petsAnswer], [petsOpen]);
});

const luggageOpen = document.querySelector("#luggage-open");
const luggageClose = document.querySelector("#luggage-close");
const luggageAnswer = document.querySelector("#luggage-answer");

luggageOpen.addEventListener("click", function() {
    hideUnhide([luggageOpen], [luggageClose, luggageAnswer]);
});

luggageClose.addEventListener("click", function() {
    hideUnhide([luggageClose, luggageAnswer], [luggageOpen]);
});

const complaintsOpen = document.querySelector("#complaints-open");
const complaintsClose = document.querySelector("#complaints-close");
const complaintsAnswer = document.querySelector("#complaints-answer");

complaintsOpen.addEventListener("click", function() {
    hideUnhide([complaintsOpen], [complaintsClose, complaintsAnswer]);
});

complaintsClose.addEventListener("click", function() {
    hideUnhide([complaintsClose, complaintsAnswer], [complaintsOpen]);
});

const publicOpen = document.querySelector("#public-open");
const publicClose = document.querySelector("#public-close");
const publicAnswer = document.querySelector("#public-answer");

publicOpen.addEventListener("click", function() {
    hideUnhide([publicOpen], [publicClose, publicAnswer]);
});

publicClose.addEventListener("click", function() {
    hideUnhide([publicClose, publicAnswer], [publicOpen]);
});

const companionOpen = document.querySelector("#companion-open");
const companionClose = document.querySelector("#companion-close");
const companionAnswer = document.querySelector("#companion-answer");

companionOpen.addEventListener("click", function() {
    hideUnhide([companionOpen], [companionClose, companionAnswer]);
});

companionClose.addEventListener("click", function() {
    hideUnhide([companionClose, companionAnswer], [companionOpen]);
});

const fellowOpen = document.querySelector("#fellow-open");
const fellowClose = document.querySelector("#fellow-close");
const fellowAnswer = document.querySelector("#fellow-answer");

fellowOpen.addEventListener("click", function() {
    hideUnhide([fellowOpen], [fellowClose, fellowAnswer]);
});

fellowClose.addEventListener("click", function() {
    hideUnhide([fellowClose, fellowAnswer], [fellowOpen]);
});

const termsOpen = document.querySelector("#terms-open");
const termsClose = document.querySelector("#terms-close");
const termsAnswer = document.querySelector("#terms-answer");

termsOpen.addEventListener("click", function() {
    hideUnhide([termsOpen], [termsClose, termsAnswer]);
});

termsClose.addEventListener("click", function() {
    hideUnhide([termsClose, termsAnswer], [termsOpen]);
});

const travelOpen = document.querySelector("#travel-open");
const travelClose = document.querySelector("#travel-close");
const travelAnswer = document.querySelector("#travel-answer");

travelOpen.addEventListener("click", function() {
    hideUnhide([travelOpen], [travelClose, travelAnswer]);
});

travelClose.addEventListener("click", function() {
    hideUnhide([travelClose, travelAnswer], [travelOpen]);
});

const warrantyOpen = document.querySelector("#warranty-open");
const warrantyClose = document.querySelector("#warranty-close");
const warrantyAnswer = document.querySelector("#warranty-answer");

warrantyOpen.addEventListener("click", function() {
    hideUnhide([warrantyOpen], [warrantyClose, warrantyAnswer]);
});

warrantyClose.addEventListener("click", function() {
    hideUnhide([warrantyClose, warrantyAnswer], [warrantyOpen]);
});

const countryOpen = document.querySelector("#country-open");
const countryClose = document.querySelector("#country-close");
const countryAnswer = document.querySelector("#country-answer");

countryOpen.addEventListener("click", function() {
    hideUnhide([countryOpen], [countryClose, countryAnswer]);
});

countryClose.addEventListener("click", function() {
    hideUnhide([countryClose, countryAnswer], [countryOpen]);
});

const sickOpen = document.querySelector("#sick-open");
const sickClose = document.querySelector("#sick-close");
const sickAnswer = document.querySelector("#sick-answer");

sickOpen.addEventListener("click", function() {
    hideUnhide([sickOpen], [sickClose, sickAnswer]);
});

sickClose.addEventListener("click", function() {
    hideUnhide([sickClose, sickAnswer], [sickOpen]);
});