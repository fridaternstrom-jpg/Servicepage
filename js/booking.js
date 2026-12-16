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
const switchTrip = document.querySelector("#switch-trip");


switchTrip.addEventListener("click", function () {
    let fromValue = fromDestination.value;
    let toValue = toDestination.value;

    fromDestination. value = toValue;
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
const ChoicesForRecurrentTrips=document.querySelector(".recurrent-choices");
const switchReturnTrip = document.querySelector("#switch-return-trip");
const fromDestinationReturn = document.querySelector("#from-destination-return");
const toDestinationReturn = document.querySelector("#to-destination-return");



/* För att ändra textinnehållet i startläget */
const presetText = document.querySelector("#type-of-trip-text");

typeOfTripArrow.addEventListener("click", function () {
    typeOfTripArrowHide.classList.remove("hidden");
    typeOfTripArrow.classList.add("hidden");
    singleTrip.classList.remove("activated");
    roundTrip.classList.remove("hidden");
    roundTrip.classList.add("alternatives");
    recurrentTrip.classList.remove("hidden");
    recurrentTrip.classList.add("alternatives");
    presetText.textContent = "Enkelresa";
});


typeOfTripArrowHide.addEventListener("click", function () {

    if (
        singleTrip.classList.contains("activated")) 
        {
        presetText.textContent = "Enkelresa";
        singleTrip.classList.remove("activated");
        checkSingleTrip.classList.remove("hidden");
        roundTrip.classList.add("hidden");
        recurrentTrip.classList.add("hidden");
    }

    else if (
        roundTrip.classList.contains("active")) 
        {
        presetText.textContent = "Tur och retur";
        roundTrip.classList.add("hidden");
        recurrentTrip.classList.add("hidden");
        singleTrip.classList.remove("activated");
        checkSingleTrip.classList.remove("hidden");
        singleTrip.classList.remove("alternatives");
    }

    else if (
        recurrentTrip.classList.contains("active"))
    {
        presetText.textContent = "Återkommande";
        roundTrip.classList.add("hidden");
        recurrentTrip.classList.add("hidden");
        singleTrip.classList.remove("activated");
        checkSingleTrip.classList.remove("hidden");
        singleTrip.classList.remove("alternatives");
    }

        typeOfTripArrowHide.classList.add("hidden");
        typeOfTripArrow.classList.remove("hidden");
        ChoicesForRecurrentTrips.classList.add("hidden");

});


/* För klick i valen mellan olika sorters resor */

singleTrip.addEventListener("click", function () {
    /* Om pilen INTE är dold, händer detta. Annars händer inget när man trycker
    på enkelresan */
    if (typeOfTripArrow.classList.contains("hidden")) 
        {
        singleTrip.classList.remove("alternatives");
        checkSingleTrip.classList.remove("hidden");
        singleTrip.classList.add("activated");
        recurrentTrip.classList.remove("active");
        checkRecurrentTrip.classList.add("hidden");
        roundTrip.classList.remove("active");
        checkRoundTrip.classList.add("hidden");
        returnTrip.classList.add("hidden");
        ChoicesForRecurrentTrips.classList.add("hidden");
    }

});


roundTrip.addEventListener("click", function () {
/* Om pilen för fler val ÄR dold, så går det att klicka på alternativen */
    if (typeOfTripArrow.classList.contains("hidden")) 
        {
        roundTrip.classList.add("active");
        checkRoundTrip.classList.remove("hidden");
        singleTrip.classList.remove("activated");
        singleTrip.classList.add("alternatives");
        checkSingleTrip.classList.add("hidden");
        recurrentTrip.classList.remove("active");
        checkRecurrentTrip.classList.add("hidden");
        returnTrip.classList.remove("hidden");

        /* Skapar returresedestinationer av redan skrivna värden under första resan */
        let fromValueReturn = fromDestination.value;
        let toValueReturn = toDestination.value;

        fromDestinationReturn.value = toValueReturn;
        toDestinationReturn.value = fromValueReturn;

        ChoicesForRecurrentTrips.classList.add("hidden");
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

/* Val för återkommande resor */
recurrentTrip.addEventListener("click", function () {
   
   if (typeOfTripArrow.classList.contains("hidden"))
   {
    recurrentTrip.classList.add("active");
    checkRecurrentTrip.classList.remove("hidden");
    roundTrip.classList.remove("active");
    checkRoundTrip.classList.add("hidden");
    singleTrip.classList.remove("activated");
    singleTrip.classList.add("alternatives");
    checkSingleTrip.classList.add("hidden");
    returnTrip.classList.add("hidden");
    ChoicesForRecurrentTrips.classList.remove("hidden");
    recurringUntil.classList.remove("hidden");
}
});

/* Lyssnar på tur och retur eller enkelresa för de återkommande resorna */
recurringRoundTrip.addEventListener("change", function () {
    if (recurringRoundTrip.checked){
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

recurringDay.addEventListener("click", function ()
{
    recurringDay.classList.add("activated");
    recurringDay.classList.remove("alternatives");
    everyDayCheck.classList.remove("hidden");
    recurringWeek.classList.remove("activated");
    recurringWeek.classList.add("alternatives");
    everyWeekCheck.classList.add("hidden");
    recurringMonth.classList.remove("activated");
    recurringMonth.classList.add("alternatives");
    everyMonthCheck.classList.add("hidden");
    recurringChoose.classList.remove("activated");
    recurringChoose.classList.add("alternatives");
    chooseCheck.classList.add("hidden");
    choiceOfDays.classList.add("hidden");
});

recurringWeek.addEventListener("click", function ()
{
    recurringDay.classList.remove("activated");
    recurringDay.classList.add("alternatives");
    everyDayCheck.classList.add("hidden");
    recurringWeek.classList.add("activated");
    recurringWeek.classList.remove("alternatives");
    everyWeekCheck.classList.remove("hidden");
    recurringMonth.classList.remove("activated");
    recurringMonth.classList.add("alternatives");
    everyMonthCheck.classList.add("hidden");
    recurringChoose.classList.remove("activated");
    recurringChoose.classList.add("alternatives");
    chooseCheck.classList.add("hidden");
    choiceOfDays.classList.add("hidden");
});

recurringMonth.addEventListener("click", function () {
    recurringDay.classList.remove("activated");
    recurringDay.classList.add("alternatives");
    everyDayCheck.classList.add("hidden");
    recurringWeek.classList.remove("activated");
    recurringWeek.classList.add("alternatives");
    everyWeekCheck.classList.add("hidden");
    recurringMonth.classList.add("activated");
    recurringMonth.classList.remove("alternatives");
    everyMonthCheck.classList.remove("hidden");
    recurringChoose.classList.remove("activated");
    recurringChoose.classList.add("alternatives");
    chooseCheck.classList.add("hidden");
    choiceOfDays.classList.add("hidden");
});

recurringChoose.addEventListener("click", function () {
    recurringDay.classList.remove("activated");
    recurringDay.classList.add("alternatives");
    everyDayCheck.classList.add("hidden");
    recurringWeek.classList.remove("activated");
    recurringWeek.classList.add("alternatives");
    everyWeekCheck.classList.add("hidden");
    recurringMonth.classList.remove("activated");
    recurringMonth.classList.add("alternatives");
    everyMonthCheck.classList.add("hidden");
    recurringChoose.classList.add("activated");
    recurringChoose.classList.remove("alternatives");
    chooseCheck.classList.remove("hidden");
    choiceOfDays.classList.remove("hidden");
});


/* Om checkbox för tills vidare är ikryssad, tas datumalternativet bort */
recurringCheck.addEventListener("change", function () {

    if (recurringCheck.checked){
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
const extraHelpCheck = document. querySelector("#check-extra-help");
const specialCarCheck = document.querySelector("#check-special-car");

const presetNeedsText = document.querySelector("#needs-text");

openNeeds.addEventListener("click", function () {
    noNeeds.classList.add("activated");
    openNeeds.classList.add("hidden");
    closeNeeds.classList.remove("hidden");
    wheelChair.classList.remove("hidden");
    extraHelp.classList.remove("hidden");
    specialCar.classList.remove("hidden");
    presetNeedsText.textContent = "Inga särskilda behov"
});

closeNeeds.addEventListener("click", function () {
   if(
    wheelChair.classList.contains("active") ||
    extraHelp.classList.contains("active") ||
    specialCar.classList.contains("active")
   ) {
    presetNeedsText.textContent = "Behov är angivna"
   }
    noNeeds.classList.remove("activated");
    noNeeds.classList.remove("alternatives");
    noNeedsCheck.classList.remove("hidden");
    wheelChair.classList.add("hidden");
    extraHelp.classList.add("hidden");
    specialCar.classList.add("hidden");
    closeNeeds.classList.add("hidden");

});

noNeeds.addEventListener("click", function () {
    if (openNeeds.classList.contains("hidden")){
        noNeeds.classList.add("activated");
        noNeedsCheck.classList.remove("hidden");
        wheelChair.classList.remove("active");
        wheelChairCheck.classList.add("hidden");
        extraHelp.classList.remove("active");
        extraHelpCheck.classList.add("hidden");
        specialCar.classList.remove("active");
        specialCarCheck.classList.add("hidden");
    }
});

wheelChair.addEventListener("click", function () {
    noNeeds.classList.add("alternatives");
    noNeeds.classList.remove("activated");
    noNeedsCheck.classList.add("hidden");
    wheelChair.classList.add("active");
    wheelChairCheck.classList.remove("hidden");
    extraHelp.classList.remove("active");
    extraHelpCheck.classList.add("hidden");
    specialCar.classList.remove("active");
    specialCarCheck.classList.add("hidden");
});

extraHelp.addEventListener("click", function () {
    extraHelp.classList.add("active");
    extraHelpCheck.classList.remove("hidden");
    noNeeds.classList.add("alternatives");
    noNeeds.classList.remove("activated");
    noNeedsCheck.classList.add("hidden");
    wheelChair.classList.remove("active");
    wheelChairCheck.classList.add("hidden");
    specialCar.classList.remove("active");
    specialCarCheck.classList.add("hidden");
});

specialCar.addEventListener("click", function () {
    extraHelp.classList.remove("active");
    extraHelpCheck.classList.add("hidden");
    noNeeds.classList.add("alternatives");
    noNeeds.classList.remove("activated");
    noNeedsCheck.classList.add("hidden");
    wheelChair.classList.remove("active");
    wheelChairCheck.classList.add("hidden");
    specialCar.classList.add("active");
    specialCarCheck.classList.remove("hidden");
});

