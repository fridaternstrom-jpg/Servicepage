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
const dogOpen = document.querySelector("#dog-open");
const dogClose = document.querySelector("#dog-close");
const dogAnswer = document.querySelector("#dog-answer");

dogOpen.addEventListener("click", function() {
    hideUnhide([dogOpen], [dogClose, dogAnswer]);
});

dogClose.addEventListener("click", function() {
    hideUnhide([dogClose, dogAnswer], [dogOpen]);
});

const carOpen = document.querySelector("#car-open");
const carClose = document.querySelector("#car-close");
const carAnswer = document.querySelector("#car-answer");

carOpen.addEventListener("click", function() {
    hideUnhide([carOpen], [carClose, carAnswer]);
});

carClose.addEventListener("click", function() {
    hideUnhide([carClose, carAnswer], [carOpen]);
});

const costOpen = document.querySelector("#cost-open");
const costClose = document.querySelector("#cost-close");
const costAnswer = document.querySelector("#cost-answer");

costOpen.addEventListener("click", function() {
    hideUnhide([costOpen], [costClose, costAnswer]);
});

costClose.addEventListener("click", function() {
    hideUnhide([costClose, costAnswer], [costOpen]);
});

const skaneOpen = document.querySelector("#skane-open");
const skaneClose = document.querySelector("#skane-close");
const skaneAnswer = document.querySelector("#skane-answer");

skaneOpen.addEventListener("click", function() {
    hideUnhide([skaneOpen], [skaneClose, skaneAnswer]);
});

skaneClose.addEventListener("click", function() {
    hideUnhide([skaneClose, skaneAnswer], [skaneOpen]);
});

const howOpen = document.querySelector("#how-open");
const howClose = document.querySelector("#how-close");
const howAnswer = document.querySelector("#how-answer");

howOpen.addEventListener("click", function() {
    hideUnhide([howOpen], [howClose, howAnswer]);
});

howClose.addEventListener("click", function() {
    hideUnhide([howClose, howAnswer], [howOpen]);
});

const anyoneOpen = document.querySelector("#anyone-open");
const anyoneClose = document.querySelector("#anyone-close");
const anyoneAnswer = document.querySelector("#anyone-answer");

anyoneOpen.addEventListener("click", function() {
    hideUnhide([anyoneOpen], [anyoneClose, anyoneAnswer]);
});

anyoneClose.addEventListener("click", function() {
    hideUnhide([anyoneClose, anyoneAnswer], [anyoneOpen]);
});



