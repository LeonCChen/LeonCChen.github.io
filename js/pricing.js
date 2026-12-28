// Price math for GasDrop. This file has no page code.
// This is the only file that holds the prices. All amounts are whole cents.

export const MIN_GALLONS = 2;
export const GAS_CENTS_PER_GALLON = 400;
export const DELIVERY_CENTS = 500;

// The per-gallon fee is highest at MIN_GALLONS.
// It goes down by the step for each extra gallon, and it stops at the lowest fee.
const HIGHEST_FEE_CENTS = 100;
const FEE_STEP_CENTS = 5;
const LOWEST_FEE_CENTS = 25;

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

// Show whole cents as US dollars. Example: 5100 gives "$51.00".
export function formatCents(cents) {
  if (!Number.isInteger(cents) || cents < 0) {
    throw new Error(
      `pricing.js: Amount is not a whole number of cents. Got: ${JSON.stringify(cents)}. Fix: give a whole number that is 0 or more.`
    );
  }
  return dollars.format(cents / 100);
}

// Give the price for a number of gallons.
export function quote(gallons) {
  if (!Number.isInteger(gallons) || gallons < MIN_GALLONS) {
    throw new Error(
      `pricing.js: Gallons are not correct. Got: ${JSON.stringify(gallons)}. Fix: give a whole number that is ${MIN_GALLONS} or more.`
    );
  }

  const extraGallons = gallons - MIN_GALLONS;
  const feeCentsPerGallon = Math.max(LOWEST_FEE_CENTS, HIGHEST_FEE_CENTS - extraGallons * FEE_STEP_CENTS);
  const gasCents = gallons * GAS_CENTS_PER_GALLON;
  const feeCents = gallons * feeCentsPerGallon;
  return { gasCents, feeCentsPerGallon, feeCents, totalCents: gasCents + feeCents + DELIVERY_CENTS };
}
