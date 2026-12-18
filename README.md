# Prime multiplication table

**The task:** "Write an application that takes numeric input (N) from a user and outputs a multiplication table of (N) prime
numbers"

**The solution:** A small web app: enter a whole number **N** and it shows a multiplication table of the first N prime numbers.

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

To plug in another algorithm, write a function that takes a count and returns that many primes. Then add it to `src/primes/algorithms.js` and the dropdown in `public/index.html`. The shared tests in `test/primes.test.js` run every algorithm in that list, so the new one is tested straight away.

## How to run it

Requires [Node.js](https://nodejs.org/) 22.12 or newer.

```bash
npm install       # install dependencies
npm start         # start the app, then open http://localhost:3000
npm test          # run the tests
npm run coverage  # run the tests and show test coverage
```

If port 3000 is already in use, the app says so and stops. Choose another port with `PORT`:

```bash
PORT=4000 npm start         # macOS, Linux or Git Bash
$env:PORT=4000; npm start   # Windows PowerShell
```

## What I'm pleased with

### My choice of algorithm: Sieve of Eratosthenes is measurably fast

Approximate timings on my machine:

| Primes    | Trial division | Sieve of Eratosthenes |
| --------- | -------------- | --------------------- |
| 1,000     | 0.8 ms         | 0.6 ms                |
| 100,000   | 203 ms         | 8 ms                  |
| 1,000,000 | 6.4 seconds    | 0.15 seconds          |

### The app is extendable as algorithms are easy to swap 

`buildPrimeTable` accepts any prime algorithm, and both algorithms pass the same set of tests. The simple one, trial division, is also used to check the Sieve of Eratosthenes.

### The limit on N is based on real measurements through development

Generating primes isn't what slows the app down: displaying the table is. A table for N = 300 appeared in about 0.9 seconds, and N = 1,000 took 10, so I set the limit at 300.

### The page itself

I wanted it to feel soft and elegant while staying readable. The numbers fade in from the corner, unless your device is set to reduce motion.

## What I would do with more time

- **Support a much larger N** by loading only the part of the table on screen. The sieve can already generate 1,000,000 primes, but a full table of them would have a trillion products.
- **Add a runtime comparison for different algorithms on the webpage.** At N = 300 both algorithms take about 0.1 ms, so the comparison would need a much larger count than the table to show a real difference.
- **Add automated tests for the page.** The server code is well covered, but I checked the page itself in a browser.
- **Add a formatter** such as Biome. Two of my commits only fixed spacing, which a tool could do automatically.
