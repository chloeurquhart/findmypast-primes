import { describe, expect, it } from 'vitest';
import { buildPrimeTable } from '../src/buildPrimeTable.js';

describe('buildPrimeTable', () => {
  it('matches the example in the brief when N is 3', () => {
    expect(buildPrimeTable(3)).toEqual([
      [null, 2, 3, 5],
      [2, 4, 6, 10],
      [3, 6, 9, 15],
      [5, 10, 15, 25],
    ]);
  });

  it('builds the smallest table when N is 1', () => {
    expect(buildPrimeTable(1)).toEqual([
      [null, 2],
      [2, 4],
    ]);
  });

  it('has N + 1 rows and N + 1 columns', () => {
    const table = buildPrimeTable(10);

    expect(table).toHaveLength(11);
    for (const row of table) {
      expect(row).toHaveLength(11);
    }
  });

  it('uses whichever prime algorithm it is given', () => {
    const fakeAlgorithm = () => [7, 11];

    expect(buildPrimeTable(2, fakeAlgorithm)).toEqual([
      [null, 7, 11],
      [7, 49, 77],
      [11, 77, 121],
    ]);
  });
});
