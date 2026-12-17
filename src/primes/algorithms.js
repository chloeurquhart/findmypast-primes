import { sieveOfEratosthenes } from './sieveOfEratosthenes.js';
import { trialDivision } from './trialDivision.js';

// The algorithms a user can choose from. To plug in another, add it here and to
// the list in public/index.html.
export const ALGORITHMS = new Map([
  ['sieve', sieveOfEratosthenes],
  ['trial-division', trialDivision],
]);
