// Price math for GasDrop. This file has no page code.
// This is the only file that holds the prices. All amounts are whole cents.

export const GAS_CENTS_PER_GALLON = 400;
export const FEE_CENTS_PER_GALLON = 50;

// The gallon options on the Order page. "full" has no fixed total.
export const OPTIONS = ["2", "5", "10", "full"];

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

// Show whole cents as US dollars. Example: 2250 gives "$22.50".
export function formatCents(cents) {
  if (!Number.isInteger(cents) || cents < 0) {
    throw new Error(
      `pricing.js: Amount is not a whole number of cents. Got: ${JSON.stringify(cents)}. Fix: give a whole number that is 0 or more.`
    );
  }
  return dollars.format(cents / 100);
}

// Give the price for one gallon option.
// A fixed option gives totals. The "full" option gives prices per gallon.
export function quote(option) {
  if (!OPTIONS.includes(option)) {
    throw new Error(
      `pricing.js: Gallon option not known. Got: ${JSON.stringify(option)}. Fix: use ${OPTIONS.join(", ")}.`
    );
  }

  if (option === "full") {
    return {
      full: true,
      gasCents: GAS_CENTS_PER_GALLON,
      feeCents: FEE_CENTS_PER_GALLON,
      totalCents: GAS_CENTS_PER_GALLON + FEE_CENTS_PER_GALLON,
    };
  }

  const gallons = Number(option);
  const gasCents = gallons * GAS_CENTS_PER_GALLON;
  const feeCents = gallons * FEE_CENTS_PER_GALLON;
  return { full: false, gallons, gasCents, feeCents, totalCents: gasCents + feeCents };
}
