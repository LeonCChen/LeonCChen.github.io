// Order form behavior: the car lists, the gallon slider, the price, and the checks.
// Each answer opens the next question. Nothing is sent or saved.
// Do not log the address, the ZIP code, or the contact.

import { CARS } from "./cars.js";
import { DELIVERY_CENTS, GAS_CENTS_PER_GALLON, MIN_GALLONS, formatCents, quote } from "./pricing.js";

const NOT_LISTED = "not-listed";
const NOT_LISTED_MAX_GALLONS = 20;
const START_GALLONS = 10;

function find(selector) {
  const element = document.querySelector(selector);
  if (element === null) {
    throw new Error(
      `order.js: Element not found on the page. Got: null for "${selector}". Fix: add the element to index.html.`
    );
  }
  return element;
}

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
const contact = find("#contact");
const contactError = find("#contact-error");
const orderButton = find("#order-button");

const done = find("#order-done");
const doneTitle = find("#done-title");
const doneOrder = find("#done-order");
const doneAddress = find("#done-address");
const doneContact = find("#done-contact");

// The questions after the car, in order. The page shows the first `openSteps` of them.
const steps = [gallonsStep, addressStep, zipStep, contactStep];
let openSteps = 0;
let carChosen = false;
let tankKnown = false;

// A person can change the car later. The next questions hide until the new car is complete.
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
  feeLine.textContent = `${gallons} gal × ${formatCents(price.feeCentsPerGallon)}`;
  feeAmount.textContent = formatCents(price.feeCents);
  totalAmount.textContent = total;
  fullNote.hidden = !isFullTank();
  orderButton.textContent = `Request delivery · ${total}`;
}

// Checks

// An email has one "@", a "." after it, and no spaces.
function isEmail(text) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);
}

// A US phone number has exactly 10 digits.
// Spaces, "-", "(", ")", ".", and a leading "+1" or "1" are ignored.
function isPhone(text) {
  let digits = text.replace(/[\s\-().]/g, "");
  if (digits.startsWith("+1")) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("1")) {
    digits = digits.slice(1);
  }
  return /^\d{10}$/.test(digits);
}

function isZip(text) {
  return /^\d{5}$/.test(text);
}

function showError(input, message, text) {
  message.textContent = text;
  message.hidden = false;
  input.setAttribute("aria-invalid", "true");
}

function hideError(input, message) {
  message.textContent = "";
  message.hidden = true;
  input.removeAttribute("aria-invalid");
}

// Each check shows or hides its message. It gives true when the answer is correct.

function checkAddress() {
  if (address.value.trim() === "") {
    showError(address, addressError, "Enter the street address of your car.");
    return false;
  }
  hideError(address, addressError);
  return true;
}

function checkZip() {
  if (!isZip(zip.value)) {
    showError(zip, zipError, "Enter a 5-digit ZIP code.");
    return false;
  }
  hideError(zip, zipError);
  return true;
}

function checkContact() {
  const text = contact.value.trim();
  if (!isEmail(text) && !isPhone(text)) {
    showError(contact, contactError, "Enter an email address or a 10-digit phone number.");
    return false;
  }
  hideError(contact, contactError);
  return true;
}

// Moves to the next question

function leaveGallons() {
  openStep(addressStep);
  address.focus({ preventScroll: true });
  gallonsNext.hidden = true;
}

function leaveAddress() {
  if (!checkAddress()) {
    address.focus();
    return;
  }
  openStep(zipStep);
  zip.focus({ preventScroll: true });
  addressNext.hidden = true;
}

function leaveZip() {
  if (!checkZip()) {
    zip.focus();
    return;
  }
  openStep(contactStep);
  contact.focus({ preventScroll: true });
}

// The Enter key moves to the next question. It does not send the form too early.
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
contact.addEventListener("input", () => hideError(contact, contactError));

zip.addEventListener("input", () => {
  const digitsOnly = zip.value.replace(/\D/g, "").slice(0, 5);
  if (zip.value !== digitsOnly) {
    zip.value = digitsOnly;
  }
  hideError(zip, zipError);
  if (isZip(zip.value)) {
    openStep(contactStep);
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const results = [
    { input: address, correct: checkAddress() },
    { input: zip, correct: checkZip() },
    { input: contact, correct: checkContact() },
  ];
  const firstWrong = results.find(({ correct }) => !correct);
  if (firstWrong !== undefined) {
    firstWrong.input.focus();
    return;
  }

  doneOrder.textContent = `${gallonsText.textContent}, ${totalAmount.textContent}`;
  doneAddress.textContent = `${address.value.trim()}, ${zip.value}`;
  doneContact.textContent = contact.value.trim();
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
