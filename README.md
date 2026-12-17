# Prime multiplication table

A small web app: enter a whole number **N** and it shows a multiplication table of the first N prime numbers.

For N = 3:

```
|   | 2  | 3  | 5  |
| 2 | 4  | 6  | 10 |
| 3 | 6  | 9  | 15 |
| 5 | 10 | 15 | 25 |
```

## How it works
1. The page asks the server for a table: `/api/table?n=10&algorithm=sieve`.
2. `src/validateInput.js` checks that N is a whole number from 1 to 300.
3. The chosen algorithm in `src/primes` generates the first N primes.
4. `src/buildPrimeTable.js` multiplies them, and the page displays the result.

To plug in another algorithm, write a function that takes a count and returns that many primes. Then add it to `src/primes/algorithms.js`, the dropdown in `public/index.html`, and the shared tests in `test/primes.test.js`.


## How to run it

Requires [Node.js](https://nodejs.org/) 22.12 or newer.

```bash
npm install       # install dependencies
npm start         # start the app, then open http://localhost:3000
npm test          # run the tests
npm run coverage  # run the tests and show test coverage
```

## What I'm pleased with

### The sieve is fast

Approximate timings on my machine:

| Primes    | Trial division | Sieve of Eratosthenes |
| --------- | -------------- | --------------------- |
| 1,000     | 0.8 ms         | 0.6 ms                |
| 100,000   | 203 ms         | 8 ms                  |
| 1,000,000 | 6.4 seconds    | 0.15 seconds          |

### The algorithms are easy to swap 

`buildPrimeTable` accepts any prime algorithm, and both algorithms pass the same set of tests. The simple one, trial division, is also used to check the Sieve of Eratosthenes.

### The limit on N is based on real measurements

Generating primes isn't what slows the app down: displaying the table is. A table for N = 300 appeared in about 0.9 seconds, and N = 1,000 took 10, so I set the limit at 300.

### The page itself

I wanted it to feel soft and elegant while staying readable. The numbers fade in from the corner, unless your device is set to reduce motion.

### A great exercise in a simple full-stack application

## What I would do with more time

- **Support a much larger N** by loading only the part of the table on screen. The sieve can already generate 1,000,000 primes, but a full table of them would have a trillion products.
- **Add automated tests for the page.** The server code is well covered, but I checked the page itself in a browser.
- **Add a formatter** such as Biome. Two of my commits only fixed spacing, which a tool could do automatically.