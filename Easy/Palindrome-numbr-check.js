/*
Given an integer x, return true if x is a palindrome, and false otherwise.


Example 1:

Input:
const x = 121;

Output: true
Explanation: 121 reads as 121 from left to right and from right to left.
Example 2:

Input:
const x = -121;

Output: false
Explanation: From left to right, it reads -121. From right to left, it becomes 121-. Therefore it is not a palindrome.
Example 3:

Input:
const x = 10;

Output: false
Explanation: Reads 01 from right to left. Therefore it is not a palindrome.

*/

const x = 121;

// Approach: 1
// var isPalindrome = function (x) {
//   const str = x.toString();

//   const reverse = str.split("").reverse().join("");

//   return str === reverse;
// };

// Approach: 2
var isPalindrome = function (x) {
  if (x < 0) return false;

  let original = x;
  let reversed = 0;

  while (x > 0) {
    let digit = x % 10;
    reversed = reversed * 10 + digit;

    x = Math.floor(x / 10);
  }

  return original === reversed;
};

console.log(isPalindrome(x));
