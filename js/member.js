// Member form. Do not log what the person types.

import { checkEmail, checkFilled, checkOptionalPhone, checkZip, find, hideError, keepZipDigits } from "./checks.js";

const card = find("#member-card");
const form = find("#member-form");
const name = find("#member-name");
const nameError = find("#member-name-error");
const email = find("#member-email");
const emailError = find("#member-email-error");
const phone = find("#member-phone");
const phoneError = find("#member-phone-error");
const zip = find("#member-zip");
const zipError = find("#member-zip-error");
const done = find("#member-done");
const doneTitle = find("#member-done-title");

name.addEventListener("input", () => hideError(name, nameError));
email.addEventListener("input", () => hideError(email, emailError));
phone.addEventListener("input", () => hideError(phone, phoneError));
zip.addEventListener("input", () => {
  keepZipDigits(zip);
  hideError(zip, zipError);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const results = [
    { input: name, correct: checkFilled(name, nameError, "Enter your name.") },
    { input: email, correct: checkEmail(email, emailError) },
    { input: phone, correct: checkOptionalPhone(phone, phoneError) },
    { input: zip, correct: checkZip(zip, zipError) },
  ];
  const firstWrong = results.find(({ correct }) => !correct);
  if (firstWrong !== undefined) {
    firstWrong.input.focus();
    return;
  }

  doneTitle.textContent = `Thanks, ${name.value.trim()}!`;
  card.hidden = true;
  done.hidden = false;
  doneTitle.focus();
});
