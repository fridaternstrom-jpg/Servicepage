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
const moreMenuInfo = document.querySelector("#moreinfo span");

function shortText() {
    if (window.matchMedia("(min-width: 900px)").matches) {
        moreMenuInfo.textContent = "Information";
    } else {
        moreMenuInfo.textContent ="Information om färdtjänst";
    }
}

shortText();

window.addEventListener("resize", shortText);

/* För bokningsformuläret */

const toDestination = document.querySelector("#to-destination");
const fromDestination = document.querySelector("#from-destination");
const departureChoice = document.querySelector("#departure-box");
const arrivalChoice = document.querySelector("#arrival-box");
const departureCheck = document.querySelector("#check-departure");
const arrivalCheck = document.querySelector("#check-arrival");
const switchTrip = document.querySelector("#switch-trip");

/* Funktion för att lägga till och ta bort hidden, för att spara lite rader */
function reverseChoice(activate, elementsToHide) {
    activate.forEach(function (hiddenElement) {
        hiddenElement.classList.remove("hidden");
    });

    elementsToHide.forEach(function (seenElement) {
        seenElement.classList.add("hidden");
    });
}

/* Funktion som hjälper element byta mellan aktiv och inaktiv klass */
function activeInactive(activated, anAlternative) {
    activated.forEach(function (toBeActivated) {
        toBeActivated.classList.add("activated");
        toBeActivated.classList.remove("alternatives");
    });

    anAlternative.forEach(function (toBeAlternative) {
        toBeAlternative.classList.add("alternatives");
        toBeAlternative.classList.remove("activated");

    });
}

switchTrip.addEventListener("click", function () {
    let fromValue = fromDestination.value;
    let toValue = toDestination.value;

    fromDestination.value = toValue;
    toDestination.value = fromValue;
});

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
const checkRoundTrip = document.querySelector("#check-round-trip");
const checkSingleTrip = document.querySelector("#check-single-trip");
const checkRecurrentTrip = document.querySelector("#check-recurrent-trip");
const ChoicesForRecurrentTrips = document.querySelector(".recurrent-choices");
const switchReturnTrip = document.querySelector("#switch-return-trip");
const fromDestinationReturn = document.querySelector("#from-destination-return");
const toDestinationReturn = document.querySelector("#to-destination-return");
const dateInputReturn = document.querySelector("#date-input-return");
const timeInputReturn = document.querySelector("#time-input-return");


/* För att ändra textinnehållet i startläget */
const presetText = document.querySelector("#type-of-trip-text");

/* Öppnar typ av resa */
typeOfTripArrow.addEventListener("click", function (event) {
    event.stopPropagation();
    if (recurrentTrip.classList.contains("active")) {
        presetText.textContent = "Enkelresa";
        reverseChoice(
            [roundTrip, recurrentTrip, checkRecurrentTrip, ChoicesForRecurrentTrips],
            [checkSingleTrip]
        )
        singleTrip.classList.remove("activated");
        singleTrip.classList.remove("before");
        singleTrip.classList.add("alternatives");
        recurrentTrip.classList.add("active");

    } else if (roundTrip.classList.contains("active")) {
        presetText.textContent = "Enkelresa";
        reverseChoice(
            [roundTrip, checkRoundTrip, recurrentTrip],
            [checkSingleTrip]
        )
        singleTrip.classList.remove("activated");
        singleTrip.classList.remove("before");
        singleTrip.classList.add("alternatives");
    } else {
        singleTrip.classList.add("activated");
        singleTrip.classList.remove("before");
        roundTrip.classList.add("alternatives");
        recurrentTrip.classList.add("alternatives");
        roundTrip.classList.remove("hidden");
        recurrentTrip.classList.remove("hidden");
    }
    typeOfTripArrow.classList.add("hidden");
    typeOfTripArrowHide.classList.remove("hidden");
    typeOfTripArrowHide.setAttribute("aria-expanded","true");
});

function validateRecurring() {
    const recurringErrors = document.querySelector("#recurring-errors");
    const checkButtonsRecurring = document.querySelector(".checkbuttons-recurring-trip");
    recurringDate.style.border = "none";
    checkButtonsRecurring.style.border = "none";
    recurringErrors.innerHTML = "";
    recurringErrors.classList.add("hidden");
    let errorArr = [];


    if (recurringDate.value === "" && !recurringCheck.checked) {
        errorArr.push(`Ange sluttid för den återkommande resan`);
        recurringDate.style.border = "2px solid red";
    }

    if (recurringChoose.classList.contains("activated")) {

        let atLeastOneChecked = false;

        weekdayChoice.forEach(day => {
            if (day.checked) {
                atLeastOneChecked = true;
            }
        });

        if (!atLeastOneChecked) {
            errorArr.push(`Ange vilka dagar som resan ska gälla för`);
            checkButtonsRecurring.style.border = "2px solid red";
        }
    }

    errorArr.forEach(error => {
        const errorLi = document.createElement("li");
        const errorText = document.createTextNode(error);

        errorLi.appendChild(errorText);
        recurringErrors.appendChild(errorLi);
    });
    if (errorArr.length > 0) {
        recurringErrors.classList.remove("hidden");
        return false;
    }
    return true;

}


/* Gömmer typ av resa */
typeOfTripArrowHide.addEventListener("click", function () {

    if (
        singleTrip.classList.contains("activated")) {
        reverseChoice(
            [checkSingleTrip],
            [roundTrip, recurrentTrip]
        )
        presetText.textContent = "Enkelresa";
        singleTrip.classList.remove("activated");
        singleTrip.classList.remove("alternatives");
        singleTrip.classList.add("before");
        reverseChoice([typeOfTripArrow], [typeOfTripArrowHide, ChoicesForRecurrentTrips])
    }

    else if (
        roundTrip.classList.contains("active")) {
        presetText.textContent = "Tur och retur";
        reverseChoice([checkSingleTrip], [roundTrip, recurrentTrip])
        singleTrip.classList.remove("activated");
        singleTrip.classList.remove("alternatives");
        singleTrip.classList.add("before");
        reverseChoice([typeOfTripArrow], [typeOfTripArrowHide, ChoicesForRecurrentTrips])
    }

    else if (recurrentTrip.classList.contains("active")) {

        if (validateRecurring() === true) {
            presetText.textContent = "Återkommande";
            reverseChoice([checkSingleTrip], [roundTrip, recurrentTrip])
            singleTrip.classList.remove("activated");
            singleTrip.classList.remove("alternatives");
            singleTrip.classList.add("before");
            reverseChoice([typeOfTripArrow], [typeOfTripArrowHide, ChoicesForRecurrentTrips])
        }
    } 
    typeOfTripArrow.setAttribute("aria-expanded","false");
});


/* För klick i valen mellan olika sorters resor */

singleTrip.addEventListener("click", function () {
    /* Om pilen INTE är dold, händer detta. Annars händer inget när man trycker
    på enkelresan */
    if (typeOfTripArrow.classList.contains("hidden")) {
        reverseChoice(
            [checkSingleTrip],
            [checkRoundTrip, checkRecurrentTrip, returnTrip, ChoicesForRecurrentTrips]
        )
        singleTrip.classList.add("activated");
        recurrentTrip.classList.remove("active");
        roundTrip.classList.remove("active");
    }
});


roundTrip.addEventListener("click", function () {
    /* Om pilen för fler val ÄR dold, så går det att klicka på alternativen */
    if (typeOfTripArrow.classList.contains("hidden")) {
        reverseChoice([checkRoundTrip, returnTrip], [checkSingleTrip, checkRecurrentTrip, ChoicesForRecurrentTrips])
        roundTrip.classList.add("active");
        singleTrip.classList.remove("activated");
        singleTrip.classList.add("alternatives");
        recurrentTrip.classList.remove("active");

        /* Skapar returresedestinationer av redan skrivna värden under första resan */
        let fromValueReturn = fromDestination.value;
        let toValueReturn = toDestination.value;

        fromDestinationReturn.value = toValueReturn;
        toDestinationReturn.value = fromValueReturn;
    }
});


/* För returresan */
const returnTrip = document.querySelector(".for-return-trip");
const departureChoiceReturn = document.querySelector("#departure-box-return");
const arrivalChoiceReturn = document.querySelector("#arrival-box-return");
const checkReturnDeparture = document.querySelector("#check-return-departure");
const checkReturnArrival = document.querySelector("#check-return-arrival");

/* För återkommande resor */
const recurringRoundTrip = document.querySelector("#recurring-round-trip");
const recurringSingleTrip = document.querySelector("#recurring-single-trip");
const recurringDay = document.querySelector("#recurring-day");
const recurringWeek = document.querySelector("#recurring-week");
const recurringMonth = document.querySelector("#recurring-month");
const recurringChoose = document.querySelector("#recurring-choose");
const everyDayCheck = document.querySelector("#every-day-check");
const everyWeekCheck = document.querySelector("#every-week-check");
const everyMonthCheck = document.querySelector("#every-month-check");
const chooseCheck = document.querySelector("#recurrent-by-choice-check");
const choiceOfDays = document.querySelector(".checkbuttons-recurring-trip");
const recurringUntil = document.querySelector(".recurring-until");
const recurringCheck = document.querySelector("#recurring-check");
const recurringDate = document.querySelector("#recurring-date");
const weekdayChoice = document.querySelectorAll(`input[name="weekday-choice"]`);

/* Val för återkommande resor */
recurrentTrip.addEventListener("click", function () {

    if (typeOfTripArrow.classList.contains("hidden")) {
        reverseChoice([ChoicesForRecurrentTrips, recurringUntil, checkRecurrentTrip],
            [checkRoundTrip, checkSingleTrip, returnTrip])
        recurrentTrip.classList.add("active");
        roundTrip.classList.remove("active");
        singleTrip.classList.remove("activated");
        singleTrip.classList.add("alternatives");
    }
});

/* Lyssnar på tur och retur eller enkelresa för de återkommande resorna */
recurringRoundTrip.addEventListener("change", function () {
    if (recurringRoundTrip.checked) {
        returnTrip.classList.remove("hidden");

        /* Skapar returresedestinationer av redan skrivna värden under första resan */
        let fromValueReturn = fromDestination.value;
        let toValueReturn = toDestination.value;

        fromDestinationReturn.value = toValueReturn;
        toDestinationReturn.value = fromValueReturn;
    }
});

recurringSingleTrip.addEventListener("change", function () {
    if (recurringSingleTrip.checked) {
        returnTrip.classList.add("hidden");
    }
});

/* Knapparna för i vilken frekvens de återkommande resorna är */

recurringDay.addEventListener("click", function () {
    reverseChoice([everyDayCheck], [everyWeekCheck, everyMonthCheck, chooseCheck, choiceOfDays])
    activeInactive([recurringDay], [recurringWeek, recurringMonth, recurringChoose])
});

recurringWeek.addEventListener("click", function () {
    reverseChoice([everyWeekCheck],
        [everyDayCheck, everyMonthCheck, chooseCheck, choiceOfDays])
    activeInactive([recurringWeek],
        [recurringDay, recurringMonth, recurringChoose])
});

recurringMonth.addEventListener("click", function () {
    reverseChoice([everyMonthCheck],
        [everyDayCheck, everyWeekCheck, chooseCheck, choiceOfDays])
    activeInactive([recurringMonth],
        [recurringDay, recurringWeek, recurringChoose])
});

recurringChoose.addEventListener("click", function () {
    reverseChoice([chooseCheck, choiceOfDays],
        [everyDayCheck, everyWeekCheck, everyMonthCheck])
    activeInactive([recurringChoose],
        [recurringDay, recurringWeek, recurringMonth])
});


/* Om checkbox för tills vidare är ikryssad, tas datumalternativet bort */
recurringCheck.addEventListener("change", function () {

    if (recurringCheck.checked) {
        recurringDate.classList.add("hidden");
    } else {
        recurringDate.classList.remove("hidden");
    }
});


/* Returresa */

departureChoiceReturn.addEventListener("click", function () {

    departureChoiceReturn.classList.add("active");
    arrivalChoiceReturn.classList.remove("active");
    checkReturnDeparture.classList.remove("hidden");
    checkReturnArrival.classList.add("hidden");
});

arrivalChoiceReturn.addEventListener("click", function () {
    departureChoiceReturn.classList.remove("active");
    arrivalChoiceReturn.classList.add("active");
    checkReturnDeparture.classList.add("hidden");
    checkReturnArrival.classList.remove("hidden");
});

switchReturnTrip.addEventListener("click", function () {
    let fromValue = fromDestinationReturn.value;
    let toValue = toDestinationReturn.value;

    fromDestinationReturn.value = toValue;
    toDestinationReturn.value = fromValue;
});

/* För särskilda behov */

const openNeeds = document.querySelector("#needs-arrow-down");
const closeNeeds = document.querySelector("#needs-arrow-up");
const noNeeds = document.querySelector("#no-needs");
const wheelChair = document.querySelector("#wheel-chair");
const extraHelp = document.querySelector("#extra-help");
const specialCar = document.querySelector("#special-car");
const noNeedsCheck = document.querySelector("#check-no-needs");
const wheelChairCheck = document.querySelector("#check-wheel-chair");
const extraHelpCheck = document.querySelector("#check-extra-help");
const specialCarCheck = document.querySelector("#check-special-car");
const presetNeedsText = document.querySelector("#needs-text");

openNeeds.addEventListener("click", function (event) {
    event.stopPropagation();
    if (
        wheelChair.classList.contains("active") ||
        extraHelp.classList.contains("active") ||
        specialCar.classList.contains("active")
    ) {
        presetNeedsText.textContent = "Inga särskilda behov"
        noNeeds.classList.remove("activated");
        noNeedsCheck.classList.add("hidden");
        noNeeds.classList.add("alternatives");
        noNeeds.classList.remove("before");
    }
    else {
        noNeeds.classList.add("activated");
        presetNeedsText.textContent = "Inga särskilda behov"
    }

    reverseChoice([specialCar, extraHelp, closeNeeds, wheelChair],
        [openNeeds]);
    closeNeeds.setAttribute("aria-expanded", "true");
});

closeNeeds.addEventListener("click", function () {
    if (
        wheelChair.classList.contains("active") ||
        extraHelp.classList.contains("active") ||
        specialCar.classList.contains("active")
    ) {
        presetNeedsText.textContent = "Behov är angivna"
        noNeeds.classList.add("before");
    }
    reverseChoice([noNeedsCheck],
        [wheelChair, extraHelp, specialCar, closeNeeds])
    noNeeds.classList.remove("activated");
    noNeeds.classList.remove("alternatives");
    noNeeds.classList.add("before");
    openNeeds.classList.remove("hidden");
    openNeeds.setAttribute("aria-expanded", "false");
});

noNeeds.addEventListener("click", function () {
    if (openNeeds.classList.contains("hidden")) {
        reverseChoice([noNeedsCheck],
            [wheelChairCheck, extraHelpCheck, specialCarCheck])
        noNeeds.classList.add("activated");
        noNeeds.classList.remove("before");
        wheelChair.classList.remove("active");
        extraHelp.classList.remove("active");
        specialCar.classList.remove("active");
    }
});

wheelChair.addEventListener("click", function () {
    if (wheelChair.classList.contains("active")) {
        wheelChair.classList.remove("active");
        wheelChairCheck.classList.add("hidden");
    } else {
        wheelChair.classList.add("active");
        noNeeds.classList.add("alternatives");
        noNeeds.classList.remove("activated");
        noNeeds.classList.remove("before");
        noNeedsCheck.classList.add("hidden");
        wheelChairCheck.classList.remove("hidden")
    }
});

extraHelp.addEventListener("click", function () {
    if (extraHelp.classList.contains("active")) {
        extraHelp.classList.remove("active");
        extraHelpCheck.classList.add("hidden");
    } else {
        extraHelp.classList.add("active");
        extraHelpCheck.classList.remove("hidden");
        noNeeds.classList.add("alternatives");
        noNeeds.classList.remove("before");
        noNeeds.classList.remove("activated");
        noNeedsCheck.classList.add("hidden");
    }
});

specialCar.addEventListener("click", function () {
    if (specialCar.classList.contains("active")) {
        specialCar.classList.remove("active");
        specialCarCheck.classList.add("hidden");
    } else {
        specialCar.classList.add("active");
        specialCarCheck.classList.remove("hidden");
        noNeeds.classList.add("alternatives");
        noNeeds.classList.remove("activated");
        noNeeds.classList.remove("before");
        noNeedsCheck.classList.add("hidden");
    }
}
);

/* För sittplatser */
const oneSeat = document.querySelector("#one-seat");
const oneSeatCheck = document.querySelector("#check-one-seat");
const twoSeats = document.querySelector("#two-seats");
const twoSeatsCheck = document.querySelector("#check-two-seats");
const threeSeats = document.querySelector("#three-seats");
const threeSeatsCheck = document.querySelector("#check-three-seats");
const seatsArrowOpen = document.querySelector("#seats-arrow-down");
const seatsArrowClose = document.querySelector("#seats-arrow-up");
const seatsText = document.querySelector("#seats-text");

seatsArrowOpen.addEventListener("click", function (event) {
    event.stopPropagation();
    if (twoSeats.classList.contains("active") ||
        threeSeats.classList.contains("active")) {
        oneSeat.classList.add("alternatives");
        oneSeat.classList.remove("before");
        seatsText.textContent = "1 sittplats"
        oneSeatCheck.classList.add("hidden");
    } else {
        oneSeat.classList.add("activated");
        oneSeat.classList.remove("alternatives");
        oneSeat.classList.remove("before");
    }
    reverseChoice([twoSeats, threeSeats, seatsArrowClose], [seatsArrowOpen]);
    seatsArrowClose.setAttribute("aria-expanded", "true");
});

seatsArrowClose.addEventListener("click", function () {
    if (twoSeats.classList.contains("active")) {
        seatsText.textContent = "2 sittplatser"
        oneSeat.classList.remove("alternatives");
    } else if (threeSeats.classList.contains("active")) {
        seatsText.textContent = "3 sittplatser"
        oneSeat.classList.remove("alternatives");
    }
    oneSeat.classList.remove("activated");
    oneSeat.classList.remove("alternatives");
    oneSeat.classList.add("before");
    reverseChoice([oneSeatCheck, seatsArrowOpen], [twoSeats, threeSeats, seatsArrowClose]);
    seatsArrowOpen.setAttribute("aria-expanded", "false");
});

oneSeat.addEventListener("click", function () {
    if (seatsArrowOpen.classList.contains("hidden")) {
        oneSeat.classList.add("activated");
        oneSeat.classList.remove("alternatives");
        oneSeatCheck.classList.remove("hidden");
    }
    twoSeats.classList.remove("active");
    threeSeats.classList.remove("active");
    twoSeatsCheck.classList.add("hidden");
    threeSeatsCheck.classList.add("hidden");
});

twoSeats.addEventListener("click", function () {
    reverseChoice([twoSeatsCheck], [oneSeatCheck, threeSeatsCheck])
    twoSeats.classList.add("active");
    oneSeat.classList.remove("activated");
    oneSeat.classList.add("alternatives");
    oneSeat.classList.remove("before");
    threeSeats.classList.remove("active");
});

threeSeats.addEventListener("click", function () {
    reverseChoice([threeSeatsCheck], [oneSeatCheck, twoSeatsCheck])
    threeSeats.classList.add("active");
    twoSeats.classList.remove("active");
    oneSeat.classList.remove("activated");
    oneSeat.classList.add("alternatives");
    oneSeat.classList.remove("before");
});

const noPets = document.querySelector("#no-pets");
const petsPresent = document.querySelector("#pets-present");
const assistancePetsPresent = document.querySelector("#assistance-pets-present");
const noPetsCheck = document.querySelector("#check-no-pets");
const petsPresentCheck = document.querySelector("#check-pets-present");
const assistancePetsCheck = document.querySelector("#check-assistance-present");
const petsOpen = document.querySelector("#pets-arrow-down");
const petsClose = document.querySelector("#pets-arrow-up");
const petsText = document.querySelector("#pets-text");

petsOpen.addEventListener("click", function (event) {
    event.stopPropagation();
    if (petsPresent.classList.contains("active") ||
        assistancePetsPresent.classList.contains("active")) {
        noPets.classList.remove("activated");
        noPets.classList.remove("before");
        noPetsCheck.classList.add("hidden");
        noPets.classList.add("alternatives");
        petsText.textContent = "Inga djur"
    } else {
        noPets.classList.add("activated");
        noPets.classList.remove("alternatives");
    }
    reverseChoice([petsPresent, assistancePetsPresent, petsClose], [petsOpen]);
    petsClose.setAttribute("aria-expanded", "true");
});

petsClose.addEventListener("click", function () {
    if (petsPresent.classList.contains("active") ||
        assistancePetsPresent.classList.contains("active")) {
        petsText.textContent = "Djur medtages"
        noPetsCheck.classList.remove("hidden");
    }
    noPets.classList.remove("activated");
    noPets.classList.remove("alternatives");
    noPets.classList.add        ("before");
    reverseChoice([petsOpen], [petsClose, petsPresent, assistancePetsPresent]);
    petsOpen.setAttribute("aria-expanded", "false");
});

noPets.addEventListener("click", function () {
    if (petsOpen.classList.contains("hidden")) {
        noPets.classList.add("activated");
        noPetsCheck.classList.remove("hidden");
        noPets.classList.remove("alternatives");
    }
    petsPresent.classList.remove("active");
    assistancePetsPresent.classList.remove("active");
    petsPresentCheck.classList.add("hidden");
    assistancePetsCheck.classList.add("hidden");
});

petsPresent.addEventListener("click", function () {
    reverseChoice([petsPresentCheck], [assistancePetsCheck, noPetsCheck]);
    noPets.classList.remove("activated");
    noPets.classList.add("alternatives");
    noPets.classList.remove("before");
    petsPresent.classList.add("active");
    assistancePetsPresent.classList.remove("active");
});

assistancePetsPresent.addEventListener("click", function () {
    reverseChoice([assistancePetsCheck], [petsPresentCheck, noPetsCheck]);
    noPets.classList.remove("activated");
    noPets.classList.add("alternatives");
    noPets.classList.remove("before");
    petsPresent.classList.remove("active");
    assistancePetsPresent.classList.add("active");
});

const bookingForm = document.querySelector(".booking-form");
const timeInput = document.querySelector("#time-input");
const dateInput = document.querySelector("#date-input");


/* Validering för formulär */
function validateForm() {
    const errorEl = document.querySelector("#errors");
    const errorBox = document.querySelector(".error-box");

    errorEl.innerHTML = "";
    errorBox.classList.add("hidden");
    fromDestination.style.border = "1px solid black";
    dateInput.style.border = "1px solid black";
    timeInput.style.border = "1px solid black";
    toDestination.style.border = "1px solid black";

    let errorArr = []; //tom array för errors

    if (fromDestination.value.trim() === "") {
        errorArr.push(`Ange en plats att resa från`);
        fromDestination.style.border = "2px solid red";
    }

    if (toDestination.value.trim() === "") {
        errorArr.push(`Ange en plats att resa till`);
        toDestination.style.border = "2px solid red";
    }

    if (timeInput.value === "") {
        errorArr.push(`Ange en tid för resan`);
        timeInput.style.border = "2px solid red";
    }

    if (dateInput.value === "") {
        errorArr.push(`Ange ett datum för resan`);
        dateInput.style.border = "2px solid red";
    }

    /* För returresan */
    fromDestinationReturn.style.border = "1px solid black";
    toDestinationReturn.style.border = "1px solid black";
    dateInputReturn.style.border = "1px solid black";
    timeInputReturn.style.border = "1px solid black";

    if (!returnTrip.classList.contains("hidden")) {

        if (fromDestinationReturn.value.trim() === "") {
            errorArr.push(`Ange en plats i returresan att resa från`);
            fromDestinationReturn.style.border = "2px solid red";
        }
        if (toDestinationReturn.value.trim() === "") {
            errorArr.push(`Ange en plats i returresan att resa till`)
            toDestinationReturn.style.border = "2px solid red";
        }
        if (dateInputReturn.value === "") {
            errorArr.push(`Ange ett datum för returresan`);
            dateInputReturn.style.border = "2px solid red";
        }
        if (timeInputReturn.value === "") {
            errorArr.push(`Ange en tid för returrresan`);
            timeInputReturn.style.border = "2px solid red";
        }
    }

        if (errorArr.length > 0) {
        

        errorArr.forEach(error => {
        const errorLi = document.createElement("li");
        const errorText = document.createTextNode(error);

        errorLi.appendChild(errorText);
        errorEl.appendChild(errorLi);
    });
        errorBox.classList.remove("hidden");
        errorBox.focus();
        return false;
    }
    return true;
}

/* Läser in om det gäller avgång - då ska den ha klassen active*/
const departure = document.querySelector("#departure-box");
/* Samma, fast för ankomst */
const arrival = document.querySelector("#arrival-box");

const departureReturn = document.querySelector("#departure-box-return");
const arrivalReturn = document.querySelector("#arrival-box-return");
const moreInfo = document.querySelector("#more-info");
const frequencyDaily = document.querySelector("#recurring-day");
const frequencyWeekly = document.querySelector("#recurring-week");
const frequencyMonthly = document.querySelector("#recurring-month");
const frequencyChoose = document.querySelector("#recurring-choose");

bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (validateForm() === true) {


let typeOfTrip = "";
        if (!singleTrip.classList.contains("alternatives") && presetText.textContent === "Enkelresa"){
            typeOfTrip = "Enkelresa";
        } else if (roundTrip.classList.contains("active")) {
            typeOfTrip = "Tur och retur";
        } else if (recurrentTrip.classList.contains("active")){
            if(recurringSingleTrip.checked){
                typeOfTrip = "Återkommande enkelresa"
            } else if (recurringRoundTrip.checked) {
            typeOfTrip = "Återkommande tur och retur"
            }
        }

        let depOrArr = "";
        if (departure.classList.contains("active")) {
            depOrArr = "Avgång";
        } else if (arrival.classList.contains("active")) {
            depOrArr = "Ankomst";
        }


        let numberOfSeats = "";
        if (!oneSeat.classList.contains("alternatives") && seatsText.textContent === "1 sittplats") {
            numberOfSeats = "1 sittplats";
        } else if (twoSeats.classList.contains("active")) {
            numberOfSeats = "2 sittplatser";
        } else if (threeSeats.classList.contains("active")) {
            numberOfSeats = "3 sittplatser"
        }

        let ifPets = "";
        if (!noPets.classList.contains("alternatives") && petsText.textContent === "Inga djur") {
            ifPets = "Inga djur";
        } else if (petsPresent.classList.contains("active")) {
            ifPets = "Djur medtages"
        } else if (assistancePetsPresent.classList.contains("active")) {
            ifPets = "Djur medtages"
        }

        let frequency = "";
        if (frequencyDaily.classList.contains("activated")) {
            frequency = "Återkommer Måndag-Fredag";
        } else if (frequencyWeekly.classList.contains("activated")) {
            frequency = "Återkommer varje vecka";
        } else if (frequencyMonthly.classList.contains("activated")) {
            frequency = "Återkommer varje månad";
        } else if (frequencyChoose.classList.contains("activated")) {
            let selectedDays = [];

            weekdayChoice.forEach(day => {
                if(day.checked) {
                    selectedDays.push(day.value);
                }
            });
            frequency = selectedDays;
        }

        let  untilValue = "";
        if (recurringDate.value !== ""){
            untilValue = recurringDate.value;
        } else if (recurringCheck.checked) {
            untilValue = "Tills vidare";
        }

        /* Skapar ny array att lägga resorna i */
        let bookedTrips = [];

        const bookedTrip = {
            /* Lägger unikt ID på just denna resa */
            id: crypto.randomUUID(),
            from: fromDestination.value,
            to: toDestination.value,
            date: dateInput.value,
            time: timeInput.value,
            deparr: depOrArr,
            tripType: typeOfTrip,
            recurringFrequency: frequency,
            recurringUntil: untilValue,
            seats: numberOfSeats,
            pets: ifPets,
            needs: [],
            extraInfo: moreInfo.value
        }

        let returnTrip = null;

        if (fromDestinationReturn.value.trim() !== ""){

        let depOrArrReturn = "";
        if (departureReturn.classList.contains("active")) {
            depOrArrReturn = "Avgång";
        } else if (arrivalReturn.classList.contains("active")) {
            depOrArrReturn = "Ankomst";
        }
            returnTrip = {
            id: crypto.randomUUID(),
            from: fromDestinationReturn.value,
            to: toDestinationReturn.value,
            date: dateInputReturn.value,
            time: timeInputReturn.value,
            deparr: depOrArrReturn,
            tripType: typeOfTrip,
            recurringFrequency: frequency,
            recurringUntil: untilValue,
            seats: numberOfSeats,
            pets: ifPets,
            needs: [],
            extraInfo: moreInfo.value
        }
        
        if (wheelChair.classList.contains("active")) {
                returnTrip.needs.push("Rullstol medtages");
            }

        if (extraHelp.classList.contains("active")) {
                returnTrip.needs.push("Extra hjälp behövs");
        }
        if (specialCar.classList.contains("active")) {
            
                returnTrip.needs.push("Specialutrustad bil behövs");
        }
        
        }



        if (wheelChair.classList.contains("active")) {
            bookedTrip.needs.push("Rullstol medtages");
        }

        if (extraHelp.classList.contains("active")) {
            bookedTrip.needs.push("Extra hjälp behövs");
        }

        if (specialCar.classList.contains("active")) {
            bookedTrip.needs.push("Specialutrustad bil behövs");
        }

    

        /* Hämtar eventuella redan bokade resor från storage */
        let bookedTripsJson = localStorage.getItem("bookedTrips");

        

        /* Om det finns resor, fyll arrayen med dem */
        if(bookedTripsJson !== null) {
            bookedTrips = JSON.parse(bookedTripsJson);
        }

        /* Pushar den nya resan/resorna in i arrayen */
        bookedTrips.push(bookedTrip);

        if (returnTrip !== null) {
             bookedTrips.push(returnTrip);
        }

        /* Lägger till de nya resorna i sessionstorage - för att kunna visa att de just bokats */
        let newBookingIDs = [bookedTrip.id];
        if (returnTrip !== null) {
            newBookingIDs.push(returnTrip.id);
        }

        sessionStorage.setItem("newBookingIDs", JSON.stringify(newBookingIDs));


        /* Lägger in arrayen i storage, och omvandlar den till JSON */
        localStorage.setItem("bookedTrips", JSON.stringify(bookedTrips));



        /* ladda in till nytt fönster */
        window.location.href = "booked.html";

    }

});