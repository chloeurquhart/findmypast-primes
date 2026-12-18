import { describe, expect, it } from 'vitest';
import { ALGORITHMS } from '../src/primes/algorithms.js';

// Every algorithm in the list must pass the same tests, so they can be swapped
// freely. A new algorithm is tested here as soon as it is added to the list.
describe.each([...ALGORITHMS])('%s', (_name, generatePrimes) => {
  it('returns the first 10 primes in order', () => {
    expect(generatePrimes(10)).toEqual([2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
  });

  it('returns only 2 when asked for 1 prime', () => {
    expect(generatePrimes(1)).toEqual([2]);
  });

  it('returns 1,000 primes with the last being 7919', () => {
    const primes = generatePrimes(1000);
    expect(primes.length).toEqual(1000);
    expect(primes[999]).toEqual(7919);
  });
});
