# Prime multiplication table

A small web app: enter a whole number **N** and it shows a multiplication table of the first N prime numbers.

For N = 3:

```
|   | 2  | 3  | 5  |
| 2 | 4  | 6  | 10 |
| 3 | 6  | 9  | 15 |
| 5 | 10 | 15 | 25 |
```

## How to run it

Requires [Node.js](https://nodejs.org/) 22.12 or newer.

```bash
npm install     # install dependencies
npm test        # run the tests
npm run coverage  # run the tests and show test coverage
```

_Instructions for starting the web app will be added once it exists._

## What I'm pleased with

### How much faster is the Sieve? 
Approx. timings on my machine: 

Approximate timings on my computer:

| Primes    | Trial division | Sieve of Eratosthenes |
| --------- | -------------- | --------------------- |
| 1,000     | 0.8 ms         | 0.6 ms                |
| 100,000   | 203 ms         | 8 ms                  |
| 1,000,000 | 6.4 seconds    | 0.15 seconds          |

## What I would do with more time

* Extend MAX_N to see how far we can take it e.g. N = 1,000,000 
* Two commits were fixing spacing: would be nice to implement a linter/formatter like Biome  
