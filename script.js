function isPrime(n) {
    if (n < 2) {
        return false;
    }

    for (let i = 2; i < n; i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}

function printPrimes(limit) {
    let result = '';

    for (let i = 2; i <= limit; i++) {
        if (isPrime(i)) {
            result += `${i} `;
        }
    }

    console.log(result.trim());
}

function countPrimes(limit) {
    let count = 0;

    for (let i = 2; i <= limit; i++) {
        if (isPrime(i)) {
            count++;
        }
    }

    return count;
}

console.log(isPrime(7));
console.log(isPrime(9));
console.log(isPrime(2));
console.log(isPrime(1));
printPrimes(30);
console.log(`100-მდე მარტივი რიცხვები: ${countPrimes(100)}`);