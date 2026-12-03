/*
An ugly number is a positive integer that is divisible by a, b, or c.

Given four integers n, a, b, and c, return the nth ugly number.

 

Example 1:

Input: n = 3, a = 2, b = 3, c = 5
Output: 4
Explanation: The ugly numbers are 2, 3, 4, 5, 6, 8, 9, 10... The 3rd is 4.
Example 2:

Input: n = 4, a = 2, b = 3, c = 4
Output: 6
Explanation: The ugly numbers are 2, 3, 4, 6, 8, 9, 10, 12... The 4th is 6.
Example 3:

Input: n = 5, a = 2, b = 11, c = 13
Output: 10
Explanation: The ugly numbers are 2, 4, 6, 8, 10, 11, 12, 13... The 5th is 10.
 

Constraints:

1 <= n, a, b, c <= 109
1 <= a * b * c <= 1018
It is guaranteed that the result will be in range [1, 2 * 109]. 
*/

const n = 3;
const a = 2;
const b = 3;
const c = 5;

// Approach: 1
var nthUglyNumber = function (n, a, b, c) {
  let count = 0;

  for (let num = 1; ; num++) {
    if (num % a === 0 || num % b === 0 || num % c === 0) {
      count++;
    }
    if (count === n) {
      return num;
    }
  }
};


// Approach: 2
const MAX = 2 * 10 ** 9;

// 1. GCD
function gcd(x, y) {
    while (y !== 0) {
        let temp = y;
        y = x % y;
        x = temp;
    }
    return x;
}

// 2. LCM
function lcm(x, y, MAX) {
    if (!Number.isFinite(x)) return Infinity;

    let result = x / gcd(x, y);

    if (result > MAX / y) return Infinity;

    return result * y;
}

// 3. Count ugly numbers
function countUgly(mid, a, b, c, ab, ac, bc, abc) {
    return (
        Math.floor(mid / a) +
        Math.floor(mid / b) +
        Math.floor(mid / c) -
        Math.floor(mid / ab) -
        Math.floor(mid / ac) -
        Math.floor(mid / bc) +
        Math.floor(mid / abc)
    );
}

// 4. Binary Search
function binarySearch(n, a, b, c, ab, ac, bc, abc) {
    let low = 1;
    let high = MAX;

    while (low < high) {
        let mid = Math.floor((low + high) / 2);

        let count = countUgly(
            mid, a, b, c, ab, ac, bc, abc
        );

        if (count >= n) {
            high = mid;
        } else {
            low = mid + 1;
        }
    }

    return low;
}

// 5. Main function
var nthUglyNumber = function(n, a, b, c) {
    let ab = lcm(a, b, MAX);
    let ac = lcm(a, c, MAX);
    let bc = lcm(b, c, MAX);
    let abc = lcm(ab, c, MAX);

    return binarySearch(
        n, a, b, c, ab, ac, bc, abc
    );
};

// Testing
console.log(nthUglyNumber(3, 2, 3, 5));   // 4
console.log(nthUglyNumber(4, 2, 3, 4));   // 6
console.log(nthUglyNumber(5, 2, 11, 13)); // 10


console.log(nthUglyNumber(n, a, b, c));
