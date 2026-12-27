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
    allergyClose.setAttribute("aria-expanded", "true");
});

allergyClose.addEventListener("click", function() {
    hideUnhide([allergyClose, allergyAnswer], [allergyOpen]);
    allergyOpen.setAttribute("aria-expanded", "false");
});

const petsOpen = document.querySelector("#pets-open");
const petsClose = document.querySelector("#pets-close");
const petsAnswer = document.querySelector("#pets-answer");

petsOpen.addEventListener("click", function() {
    hideUnhide([petsOpen], [petsClose, petsAnswer]);
    petsClose.setAttribute("aria-expanded", "true");
});

petsClose.addEventListener("click", function() {
    hideUnhide([petsClose, petsAnswer], [petsOpen]);
    petsOpen.setAttribute("aria-expanded", "false");
});

const luggageOpen = document.querySelector("#luggage-open");
const luggageClose = document.querySelector("#luggage-close");
const luggageAnswer = document.querySelector("#luggage-answer");

luggageOpen.addEventListener("click", function() {
    hideUnhide([luggageOpen], [luggageClose, luggageAnswer]);
    luggageClose.setAttribute("aria-expanded", "true");
});

luggageClose.addEventListener("click", function() {
    hideUnhide([luggageClose, luggageAnswer], [luggageOpen]);
    luggageOpen.setAttribute("aria-expanded", "false");
});

const complaintsOpen = document.querySelector("#complaints-open");
const complaintsClose = document.querySelector("#complaints-close");
const complaintsAnswer = document.querySelector("#complaints-answer");

complaintsOpen.addEventListener("click", function() {
    hideUnhide([complaintsOpen], [complaintsClose, complaintsAnswer]);
    complaintsClose.setAttribute("aria-expanded", "true");
});

complaintsClose.addEventListener("click", function() {
    hideUnhide([complaintsClose, complaintsAnswer], [complaintsOpen]);
    complaintsOpen.setAttribute("aria-expanded", "false");
});

const publicOpen = document.querySelector("#public-open");
const publicClose = document.querySelector("#public-close");
const publicAnswer = document.querySelector("#public-answer");

publicOpen.addEventListener("click", function() {
    hideUnhide([publicOpen], [publicClose, publicAnswer]);
    publicClose.setAttribute("aria-expanded", "true");
});

publicClose.addEventListener("click", function() {
    hideUnhide([publicClose, publicAnswer], [publicOpen]);
    publicOpen.setAttribute("aria-expanded", "false");
});

const companionOpen = document.querySelector("#companion-open");
const companionClose = document.querySelector("#companion-close");
const companionAnswer = document.querySelector("#companion-answer");

companionOpen.addEventListener("click", function() {
    hideUnhide([companionOpen], [companionClose, companionAnswer]);
    companionClose.setAttribute("aria-expanded", "true");
});

companionClose.addEventListener("click", function() {
    hideUnhide([companionClose, companionAnswer], [companionOpen]);
    companionOpen.setAttribute("aria-expanded", "false");
});

const fellowOpen = document.querySelector("#fellow-open");
const fellowClose = document.querySelector("#fellow-close");
const fellowAnswer = document.querySelector("#fellow-answer");

fellowOpen.addEventListener("click", function() {
    hideUnhide([fellowOpen], [fellowClose, fellowAnswer]);
    fellowClose.setAttribute("aria-expanded", "true");
});

fellowClose.addEventListener("click", function() {
    hideUnhide([fellowClose, fellowAnswer], [fellowOpen]);
    fellowOpen.setAttribute("aria-expanded", "false");
});

const termsOpen = document.querySelector("#terms-open");
const termsClose = document.querySelector("#terms-close");
const termsAnswer = document.querySelector("#terms-answer");

termsOpen.addEventListener("click", function() {
    hideUnhide([termsOpen], [termsClose, termsAnswer]);
    termsClose.setAttribute("aria-expanded", "true");
});

termsClose.addEventListener("click", function() {
    hideUnhide([termsClose, termsAnswer], [termsOpen]);
    termsOpen.setAttribute("aria-expanded", "false");
});

const travelOpen = document.querySelector("#travel-open");
const travelClose = document.querySelector("#travel-close");
const travelAnswer = document.querySelector("#travel-answer");

travelOpen.addEventListener("click", function() {
    hideUnhide([travelOpen], [travelClose, travelAnswer]);
    travelClose.setAttribute("aria-expanded", "true");
});

travelClose.addEventListener("click", function() {
    hideUnhide([travelClose, travelAnswer], [travelOpen]);
    travelOpen.setAttribute("aria-expanded", "false");
});

const warrantyOpen = document.querySelector("#warranty-open");
const warrantyClose = document.querySelector("#warranty-close");
const warrantyAnswer = document.querySelector("#warranty-answer");

warrantyOpen.addEventListener("click", function() {
    hideUnhide([warrantyOpen], [warrantyClose, warrantyAnswer]);
    warrantyClose.setAttribute("aria-expanded", "true");
});

warrantyClose.addEventListener("click", function() {
    hideUnhide([warrantyClose, warrantyAnswer], [warrantyOpen]);
    warrantyOpen.setAttribute("aria-expanded", "false");
});

const countryOpen = document.querySelector("#country-open");
const countryClose = document.querySelector("#country-close");
const countryAnswer = document.querySelector("#country-answer");

countryOpen.addEventListener("click", function() {
    hideUnhide([countryOpen], [countryClose, countryAnswer]);
    countryClose.setAttribute("aria-expanded", "true");
});

countryClose.addEventListener("click", function() {
    hideUnhide([countryClose, countryAnswer], [countryOpen]);
    countryOpen.setAttribute("aria-expanded", "false");
});

const sickOpen = document.querySelector("#sick-open");
const sickClose = document.querySelector("#sick-close");
const sickAnswer = document.querySelector("#sick-answer");

sickOpen.addEventListener("click", function() {
    hideUnhide([sickOpen], [sickClose, sickAnswer]);
    sickClose.setAttribute("aria-expanded", "true");
});

sickClose.addEventListener("click", function() {
    hideUnhide([sickClose, sickAnswer], [sickOpen]);
    sickOpen.setAttribute("aria-expanded", "false");
});