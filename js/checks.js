// Shared code for the two forms. Do not log what the person types.

export function find(selector) {
  const element = document.querySelector(selector);
  if (element === null) {
    throw new Error(
      `checks.js: Element not found on the page. Got: null for "${selector}". Fix: add the element to index.html.`
    );
  }
  return element;
}

function isEmail(text) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);
}

// 10 digits, with or without a leading "+1" or "1".
function isPhone(text) {
  return /^(\+?1)?\d{10}$/.test(text.replace(/[\s\-().]/g, ""));
}

export function isZip(text) {
  return /^\d{5}$/.test(text);
}

function setError(input, message, text) {
  message.textContent = text;
  message.hidden = text === "";
  input.setAttribute("aria-invalid", String(text !== ""));
}

export function hideError(input, message) {
  setError(input, message, "");
}

function check(input, message, correct, text) {
  setError(input, message, correct ? "" : text);
  return correct;
}

export function checkFilled(input, message, text) {
  return check(input, message, input.value.trim() !== "", text);
}

export function checkEmail(input, message) {
  return check(input, message, isEmail(input.value.trim()), "Enter your email address. Example: you@email.com");
}

export function checkOptionalPhone(input, message) {
  const text = input.value.trim();
  return check(input, message, text === "" || isPhone(text), "Enter a 10-digit phone number, or leave this field empty.");
}

export function checkZip(input, message) {
  return check(input, message, isZip(input.value), "Enter a 5-digit ZIP code.");
}

export function keepZipDigits(input) {
  const digits = input.value.replace(/\D/g, "").slice(0, 5);
  if (input.value !== digits) {
    input.value = digits;
  }
}
