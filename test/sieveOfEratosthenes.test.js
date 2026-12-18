import { describe, expect, it } from 'vitest';
import { sieveOfEratosthenes } from '../src/primes/sieveOfEratosthenes.js';
import { trialDivision } from '../src/primes/trialDivision.js';

describe('sieveOfEratosthenes', () => {
  it('agrees with trial division for every count from 1 to 1,000', () => {
    const expected = trialDivision(1000);

    for (let count = 1; count <= 1000; count += 1) {
      expect(sieveOfEratosthenes(count)).toEqual(expected.slice(0, count));
    }
  });

  it('generates 1,000,000 primes in under 2 seconds', () => {
    const start = performance.now();
    const primes = sieveOfEratosthenes(1_000_000);
    const duration = performance.now() - start;

    expect(primes.at(-1)).toBe(15_485_863);
    expect(duration).toBeLessThan(2000);
  });
});
