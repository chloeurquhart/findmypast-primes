import { sieveOfEratosthenes } from './primes/sieveOfEratosthenes.js';

/**
 * Builds a multiplication table of the first `count` primes, as a list of rows.
 * The first row and first column are the primes, and the top-left corner is empty (null).
 * `generatePrimes` can be any function that takes a count and returns that many primes.
 */
export function buildPrimeTable(count, generatePrimes = sieveOfEratosthenes) {
  const primes = generatePrimes(count);

  const headerRow = [null, ...primes];
  const rows = primes.map((rowPrime) => [
    rowPrime,
    ...primes.map((columnPrime) => rowPrime * columnPrime),
  ]);

  return [headerRow, ...rows];
}
