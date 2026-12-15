/*

* Returns the first 'count' primes, in order, using trial division:
The idea is to take each number in turn and keep it if nothing smaller divides it exactly. 
* This is a simple but slow algorithm, and is not suitable for generating large numbers of primes.
But shall be used as a baseline against Sieve of Erathosthenes.

*/

export function trialDivision(count) {
  const primes = [];
  let candidate = 2;

  while (primes.length < count) {
    if(isPrime(candidate)) {
        primes.push(candidate);
    }
    candidate += 1;
    }

    return primes;
}

function isPrime(number) {
    //Divisors come in pairs, so we only need to check up to the square root of the number.
    for (let divisor = 2; divisor * divisor <= number; divisor += 1) {
        if (number % divisor === 0) {
            return false;
        }
    }
    return true;
}