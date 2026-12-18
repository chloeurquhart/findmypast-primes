import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { app } from '../src/app.js';
import { ALGORITHMS } from '../src/primes/algorithms.js';
import { MAX_N } from '../src/validateInput.js';

const TABLE_FOR_3 = [
  [null, 2, 3, 5],
  [2, 4, 6, 10],
  [3, 6, 9, 15],
  [5, 10, 15, 25],
];

describe('GET /', () => {
  it('serves the web page', async () => {
    const response = await request(app).get('/');

    expect(response.status).toBe(200);
    expect(response.text).toContain('<table></table>');
  });

  it('does not reveal that the server uses Express', async () => {
    const response = await request(app).get('/');

    expect(response.headers['x-powered-by']).toBeUndefined();
  });
});

describe('GET /api/table', () => {
  it('returns the table for N', async () => {
    const response = await request(app).get('/api/table?n=3');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ table: TABLE_FOR_3 });
  });

  it.each([...ALGORITHMS.keys()])('returns the same table using %s', async (algorithm) => {
    const response = await request(app).get(`/api/table?n=3&algorithm=${algorithm}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ table: TABLE_FOR_3 });
  });

  it('uses the algorithm the user chose', async () => {
    ALGORITHMS.set('fake', () => [7, 11]);

    try {
      const response = await request(app).get('/api/table?n=2&algorithm=fake');

      expect(response.body.table[0]).toEqual([null, 7, 11]);
    } finally {
      // Runs even if the test fails, so the fake algorithm never leaks into other tests.
      ALGORITHMS.delete('fake');
    }
  });

  it('rejects an invalid N with a helpful message', async () => {
    const response = await request(app).get('/api/table?n=abc');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: `Enter a whole number from 1 to ${MAX_N}.` });
  });

  it('rejects a missing N', async () => {
    const response = await request(app).get('/api/table');

    expect(response.status).toBe(400);
  });

  it('rejects an unknown algorithm', async () => {
    const response = await request(app).get('/api/table?n=3&algorithm=magic');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'Choose one of the listed algorithms.' });
  });
});
