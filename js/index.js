"use strict";

const hamburgerMenu = document.querySelector("#hamburger-menu");
const menuEl = document.querySelector(".menu");

hamburgerMenu.addEventListener("click", function() {
    menuEl.classList.toggle("open");
    
});