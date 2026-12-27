"use strict";

const logInButton = document.querySelector("#log-in-button");
const customerNr = document.querySelector("#customer-nr");
const PINEl = document.querySelector("#PIN");
const errorDiv = document.querySelector(".log-in-error");
const errorList = document.querySelector("#no-log-in");

function validateLogIn() {
    let errors = [];
    if(customerNr.value.trim().length !== 6){
        customerNr.style.border = "red solid 2px";
        errors.push("Ange ett giltigt kundnummer");
    }

    if(PINEl.value.trim().length !== 4){
        PINEl.style.border = "red solid 2px";
        errors.push("Ange en giltig PIN-kod");
    }

    if(errors.length > 0) {
        errors.forEach(error => {
            let errorLi = document.createElement("li");
            let errorText = document.createTextNode(error);
            errorLi.appendChild(errorText);
            errorList.appendChild(errorLi);
        });
        errorDiv.classList.remove("hidden");
        errorDiv.focus();
        return false;
    }
    return true;
}


logInButton.addEventListener("click", function () {
customerNr.style.border = "black solid 1px";
    PINEl.style.border = "black solid 1px";
    errorDiv.classList.add("hidden");
    errorList.innerHTML = "";


    if(validateLogIn() === true){
        window.location.href = "/start.html";
    }
});

