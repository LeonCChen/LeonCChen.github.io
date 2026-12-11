// Check my area page behavior: the contact and ZIP checks and the success card.
// Nothing is sent or saved. Do not log the contact or the ZIP code.

function find(selector) {
  const element = document.querySelector(selector);
  if (element === null) {
    throw new Error(
      `area.js: Element not found on the page. Got: null for "${selector}". Fix: add the element to area.html.`
    );
  }
  return element;
}

const form = find("#area-form");
const contact = find("#contact");
const contactError = find("#contact-error");
const zip = find("#zip");
const zipError = find("#zip-error");
const done = find("#area-done");
const doneTitle = find("#done-title");
const doneContact = find("#done-contact");
const doneZip = find("#done-zip");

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

contact.addEventListener("input", () => hideError(contact, contactError));

zip.addEventListener("input", () => {
  const digitsOnly = zip.value.replace(/\D/g, "").slice(0, 5);
  if (zip.value !== digitsOnly) {
    zip.value = digitsOnly;
  }
  hideError(zip, zipError);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const contactValue = contact.value.trim();
  const zipValue = zip.value.trim();
  const contactOk = isEmail(contactValue) || isPhone(contactValue);
  const zipOk = isZip(zipValue);

  if (contactOk) {
    hideError(contact, contactError);
  } else {
    showError(contact, contactError, "Enter an email address or a 10-digit phone number.");
  }

  if (zipOk) {
    hideError(zip, zipError);
  } else {
    showError(zip, zipError, "Enter a 5-digit ZIP code.");
  }

  if (!contactOk) {
    contact.focus();
    return;
  }
  if (!zipOk) {
    zip.focus();
    return;
  }

  doneContact.textContent = contactValue;
  doneZip.textContent = zipValue;
  form.hidden = true;
  done.hidden = false;
  doneTitle.focus();
});
