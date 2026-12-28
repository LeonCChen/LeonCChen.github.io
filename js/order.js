// Order form. Do not log what the person types.

import { CARS } from "./cars.js";
import { checkEmail, checkFilled, checkOptionalPhone, checkZip, find, hideError, isZip, keepZipDigits } from "./checks.js";
import { DELIVERY_CENTS, FEE_CENTS_PER_GALLON, GAS_CENTS_PER_GALLON, MIN_GALLONS, formatCents, quote } from "./pricing.js";

const NOT_LISTED = "not-listed";
const NOT_LISTED_MAX_GALLONS = 20;
const START_GALLONS = 10;

const form = find("#order-form");
const makeList = find("#make");
const modelField = find("#model-field");
const modelList = find("#model");
const yearsField = find("#years-field");
const yearsList = find("#years");

const gallonsStep = find("#gallons-step");
const tankNote = find("#tank-note");
const gallonsText = find("#gallons-text");
const slider = find("#gallons");
const sliderStart = find("#slider-start");
const sliderEnd = find("#slider-end");
const gasLine = find("#gas-line");
const gasAmount = find("#gas-amount");
const feeLine = find("#fee-line");
const feeAmount = find("#fee-amount");
const deliveryAmount = find("#delivery-amount");
const totalAmount = find("#total-amount");
const fullNote = find("#full-note");
const gallonsNext = find("#gallons-next");

const addressStep = find("#address-step");
const address = find("#address");
const addressError = find("#address-error");
const addressNext = find("#address-next");

const zipStep = find("#zip-step");
const zip = find("#zip");
const zipError = find("#zip-error");

const contactStep = find("#contact-step");
const email = find("#email");
const emailError = find("#email-error");
const phone = find("#phone");
const phoneError = find("#phone-error");
const orderButton = find("#order-button");

const done = find("#order-done");
const doneTitle = find("#done-title");
const doneOrder = find("#done-order");
const doneAddress = find("#done-address");
const doneContact = find("#done-contact");

// The page shows the first `openSteps` of these.
const steps = [gallonsStep, addressStep, zipStep, contactStep];
let openSteps = 0;
let carChosen = false;
let tankKnown = false;

function showSteps() {
  steps.forEach((step, index) => {
    step.hidden = !carChosen || index >= openSteps;
  });
}

function openStep(step) {
  openSteps = Math.max(openSteps, steps.indexOf(step) + 1);
  showSteps();
  step.scrollIntoView({ block: "nearest" });
}

// Car lists

function fillList(list, prompt, choices) {
  const first = new Option(prompt, "", true, true);
  first.disabled = true;
  const options = choices.map(({ text, value }) => new Option(text, value));
  list.replaceChildren(first, ...options, new Option("Not listed", NOT_LISTED));
}

function openList(field, list, prompt, choices) {
  fillList(list, prompt, choices);
  field.hidden = false;
  field.scrollIntoView({ block: "nearest" });
}

function findCar() {
  const car = CARS.find(({ make, model }) => make === makeList.value && model === modelList.value);
  if (car === undefined) {
    throw new Error(
      `order.js: Car not found. Got: "${makeList.value} ${modelList.value}". Fix: add the car to js/cars.js.`
    );
  }
  return car;
}

function yearsText([firstYear, lastYear]) {
  return firstYear === lastYear ? String(firstYear) : `${firstYear} to ${lastYear}`;
}

function setSlider(maxGallons) {
  slider.max = String(maxGallons);
  slider.value = String(START_GALLONS);
  carChosen = true;
  showPrice();
  openStep(gallonsStep);
}

function useListedCar(car, tank) {
  const tankGallons = tank[2];
  tankKnown = true;
  tankNote.textContent = `A ${yearsText(tank)} ${car.make} ${car.model} holds about ${tankGallons} gallons.`;
  sliderEnd.textContent = "Full tank";
  setSlider(Math.floor(tankGallons));
}

function useCarNotListed() {
  tankKnown = false;
  tankNote.textContent = `That is OK. You can order up to ${NOT_LISTED_MAX_GALLONS} gallons.`;
  sliderEnd.textContent = `${NOT_LISTED_MAX_GALLONS} gallons`;
  setSlider(NOT_LISTED_MAX_GALLONS);
}

makeList.addEventListener("change", () => {
  carChosen = false;
  showSteps();
  yearsField.hidden = true;

  if (makeList.value === NOT_LISTED) {
    modelField.hidden = true;
    useCarNotListed();
    return;
  }
  const models = CARS.filter(({ make }) => make === makeList.value);
  openList(modelField, modelList, "Choose the model", models.map(({ model }) => ({ text: model, value: model })));
});

modelList.addEventListener("change", () => {
  carChosen = false;
  showSteps();

  if (modelList.value === NOT_LISTED) {
    yearsField.hidden = true;
    useCarNotListed();
    return;
  }
  const { tanks } = findCar();
  openList(yearsField, yearsList, "Choose the year", tanks.map((tank, index) => ({ text: yearsText(tank), value: String(index) })));
});

yearsList.addEventListener("change", () => {
  if (yearsList.value === NOT_LISTED) {
    useCarNotListed();
    return;
  }
  const car = findCar();
  useListedCar(car, car.tanks[Number(yearsList.value)]);
});

// Gallons and price

function isFullTank() {
  return tankKnown && slider.value === slider.max;
}

function showPrice() {
  const gallons = Number(slider.value);
  const price = quote(gallons);
  const total = formatCents(price.totalCents);
  const amount = isFullTank() ? "Full tank" : `${gallons} gallons`;

  gallonsText.textContent = amount;
  slider.setAttribute("aria-valuetext", `${amount}, ${total}`);
  gasLine.textContent = `${gallons} gal × ${formatCents(GAS_CENTS_PER_GALLON)}`;
  gasAmount.textContent = formatCents(price.gasCents);
  feeLine.textContent = `${gallons} gal × ${formatCents(FEE_CENTS_PER_GALLON)}`;
  feeAmount.textContent = formatCents(price.feeCents);
  totalAmount.textContent = total;
  fullNote.hidden = !isFullTank();
  orderButton.textContent = `Request delivery · ${total}`;
}

// Checks

function addressIsCorrect() {
  return checkFilled(address, addressError, "Enter the street address of your car.");
}

// Moves to the next question

function leaveGallons() {
  openStep(addressStep);
  address.focus({ preventScroll: true });
  gallonsNext.hidden = true;
}

function openContactIfZipIsComplete() {
  if (isZip(zip.value)) {
    openStep(contactStep);
  }
}

function leaveAddress() {
  if (!addressIsCorrect()) {
    address.focus();
    return;
  }
  openContactIfZipIsComplete();
  openStep(zipStep);
  zip.focus({ preventScroll: true });
  addressNext.hidden = true;
}

function leaveZip() {
  if (!checkZip(zip, zipError)) {
    zip.focus();
    return;
  }
  openStep(contactStep);
  email.focus({ preventScroll: true });
}

function onEnter(input, action) {
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      action();
    }
  });
}

slider.addEventListener("input", showPrice);
gallonsNext.addEventListener("click", leaveGallons);
addressNext.addEventListener("click", leaveAddress);
onEnter(slider, leaveGallons);
onEnter(address, leaveAddress);
onEnter(zip, leaveZip);

address.addEventListener("input", () => hideError(address, addressError));
email.addEventListener("input", () => hideError(email, emailError));
phone.addEventListener("input", () => hideError(phone, phoneError));

zip.addEventListener("input", () => {
  keepZipDigits(zip);
  hideError(zip, zipError);
  openContactIfZipIsComplete();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const results = [
    { input: address, correct: addressIsCorrect() },
    { input: zip, correct: checkZip(zip, zipError) },
    { input: email, correct: checkEmail(email, emailError) },
    { input: phone, correct: checkOptionalPhone(phone, phoneError) },
  ];
  const firstWrong = results.find(({ correct }) => !correct);
  if (firstWrong !== undefined) {
    firstWrong.input.focus();
    return;
  }

  doneOrder.textContent = `${gallonsText.textContent}, ${totalAmount.textContent}`;
  doneAddress.textContent = `${address.value.trim()}, ${zip.value}`;
  const phoneText = phone.value.trim();
  doneContact.textContent = phoneText === "" ? email.value.trim() : `${email.value.trim()}, ${phoneText}`;
  form.hidden = true;
  done.hidden = false;
  doneTitle.focus();
});

// Start

const makes = Array.from(new Set(CARS.map(({ make }) => make)));
fillList(makeList, "Choose the make", makes.map((make) => ({ text: make, value: make })));
slider.min = String(MIN_GALLONS);
sliderStart.textContent = `${MIN_GALLONS} gallons`;
deliveryAmount.textContent = formatCents(DELIVERY_CENTS);
