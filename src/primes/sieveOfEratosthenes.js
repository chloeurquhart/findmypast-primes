/**
 * Returns the first `count` primes, in order, using the Sieve of Eratosthenes:
 * go up through the numbers, and for each prime found, cross out its multiples.
 * Any number not crossed out by the time we reach it must be prime.
 */
export function sieveOfEratosthenes(count) {
  const limit = upperLimitForPrimes(count);
  const isCrossedOut = new Uint8Array(limit + 1);
  const primes = [];

  for (let number = 2; primes.length < count; number += 1) {
    if (!isCrossedOut[number]) {
      primes.push(number);

      // Smaller multiples were already crossed out by smaller primes.
      for (let multiple = number * number; multiple <= limit; multiple += number) {
        isCrossedOut[multiple] = 1;
      }
    }
  }

  return primes;
}

/**
 * Returns a number that is big enough to contain the first `count` primes.
 * For 6 or more primes, the nth prime is always below n * (ln n + ln ln n).
 */
function upperLimitForPrimes(count) {
  if (count < 6) {
    return 11; // the 5th prime
  }

  return Math.ceil(count * (Math.log(count) + Math.log(Math.log(count))));
}
