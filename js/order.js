// Order page behavior: gallon options, price estimate, and the address check.
// Nothing is sent or saved.

import { GAS_CENTS_PER_GALLON, FEE_CENTS_PER_GALLON, OPTIONS, formatCents, quote } from "./pricing.js";

function find(selector) {
  const element = document.querySelector(selector);
  if (element === null) {
    throw new Error(
      `order.js: Element not found on the page. Got: null for "${selector}". Fix: add the element to order.html.`
    );
  }
  return element;
}

const gasPrice = find("#gas-price");
const gasLine = find("#gas-line");
const gasAmount = find("#gas-amount");
const feeLine = find("#fee-line");
const feeAmount = find("#fee-amount");
const totalAmount = find("#total-amount");
const fullNote = find("#full-note");
const form = find("#order-form");
const address = find("#address");
const addressError = find("#address-error");
const sent = find("#order-sent");
const orderButton = find("#order-button");

const optionButtons = Array.from(document.querySelectorAll("[data-option]"));
const optionsOnPage = optionButtons.map((button) => button.dataset.option);
if (optionsOnPage.join(",") !== OPTIONS.join(",")) {
  throw new Error(
    `order.js: Gallon buttons do not match the options. Got: ${JSON.stringify(optionsOnPage)}. Fix: use ${JSON.stringify(OPTIONS)} in order.html.`
  );
}

const gas = formatCents(GAS_CENTS_PER_GALLON);
const fee = formatCents(FEE_CENTS_PER_GALLON);

function showPrice(option) {
  const price = quote(option);

  for (const button of optionButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.option === option));
  }

  if (price.full) {
    gasLine.textContent = `Full tank × ${gas} per gallon`;
    feeLine.textContent = `Full tank × ${fee} per gallon`;
    gasAmount.textContent = `${formatCents(price.gasCents)}/gal`;
    feeAmount.textContent = `${formatCents(price.feeCents)}/gal`;
    totalAmount.textContent = `${formatCents(price.totalCents)}/gal`;
    orderButton.textContent = "Request a full tank";
  } else {
    gasLine.textContent = `${price.gallons} gal × ${gas}`;
    feeLine.textContent = `${price.gallons} gal × ${fee}`;
    gasAmount.textContent = formatCents(price.gasCents);
    feeAmount.textContent = formatCents(price.feeCents);
    totalAmount.textContent = formatCents(price.totalCents);
    orderButton.textContent = `Request delivery · ${formatCents(price.totalCents)}`;
  }
  fullNote.hidden = !price.full;
}

function hideAddressError() {
  addressError.hidden = true;
  addressError.textContent = "";
  address.removeAttribute("aria-invalid");
}

gasPrice.textContent = gas;
showPrice("5");

for (const button of optionButtons) {
  button.addEventListener("click", () => {
    sent.hidden = true;
    showPrice(button.dataset.option);
  });
}

address.addEventListener("input", () => {
  sent.hidden = true;
  hideAddressError();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (address.value.trim() === "") {
    sent.hidden = true;
    addressError.textContent = "Enter the street address of your car.";
    addressError.hidden = false;
    address.setAttribute("aria-invalid", "true");
    address.focus();
    return;
  }

  hideAddressError();
  sent.hidden = false;
});
