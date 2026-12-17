// The largest N we'll accept. Measured in the browser: 300 shows in about a second, 1,000 took 10.
export const MAX_N = 300;

const DIGITS_ONLY = /^[0-9]+$/;

/**
 * Checks whether the user's input is a whole number between 1 and MAX_N (inclusive).
 * If so, it returns an object with ok: true and the value as a number.
 * Otherwise, it returns an object with ok: false and an error message.
 */
export function validateInput(input) {
  const text = String(input).trim();
  const value = Number(text);

  if (!DIGITS_ONLY.test(text) || value < 1 || value > MAX_N) {
    return { ok: false, error: `Enter a whole number from 1 to ${MAX_N}.` };
  }

  return { ok: true, value };
}
