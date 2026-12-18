import { join } from 'node:path';
import express from 'express';
import { buildPrimeTable } from './buildPrimeTable.js';
import { ALGORITHMS } from './primes/algorithms.js';
import { validateInput } from './validateInput.js';

export const app = express();

app.disable('x-powered-by');

// Found from this file's folder, so the page loads wherever the app is started from.
app.use(express.static(join(import.meta.dirname, '..', 'public')));

// Example: /api/table?n=10&algorithm=sieve
app.get('/api/table', (request, response) => {
  const { n, algorithm = 'sieve' } = request.query;

  const input = validateInput(n);
  if (!input.ok) {
    return response.status(400).json({ error: input.error });
  }

  const generatePrimes = ALGORITHMS.get(algorithm);
  if (!generatePrimes) {
    return response.status(400).json({ error: 'Choose one of the listed algorithms.' });
  }

  return response.json({ table: buildPrimeTable(input.value, generatePrimes) });
});
