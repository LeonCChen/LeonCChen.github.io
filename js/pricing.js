// The only file with the prices. All amounts are whole cents.

export const MIN_GALLONS = 2;
export const GAS_CENTS_PER_GALLON = 400;
export const FEE_CENTS_PER_GALLON = 50;
export const DELIVERY_CENTS = 500;

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function formatCents(cents) {
  if (!Number.isInteger(cents) || cents < 0) {
    throw new Error(
      `pricing.js: Amount is not a whole number of cents. Got: ${JSON.stringify(cents)}. Fix: give a whole number that is 0 or more.`
    );
  }
  return dollars.format(cents / 100);
}

export function quote(gallons) {
  if (!Number.isInteger(gallons) || gallons < MIN_GALLONS) {
    throw new Error(
      `pricing.js: Gallons are not correct. Got: ${JSON.stringify(gallons)}. Fix: give a whole number that is ${MIN_GALLONS} or more.`
    );
  }

  const gasCents = gallons * GAS_CENTS_PER_GALLON;
  const feeCents = gallons * FEE_CENTS_PER_GALLON;
  return { gasCents, feeCents, totalCents: gasCents + feeCents + DELIVERY_CENTS };
}
