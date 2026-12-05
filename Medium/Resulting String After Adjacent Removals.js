/* 
You are given a string s consisting of lowercase English letters.

You must repeatedly perform the following operation while the string s has at least two consecutive characters:

Remove the leftmost pair of adjacent characters in the string that are consecutive in the alphabet, in either order (e.g., 'a' and 'b', or 'b' and 'a').
Shift the remaining characters to the left to fill the gap.
Return the resulting string after no more operations can be performed.

Note: Consider the alphabet as circular, thus 'a' and 'z' are consecutive.

 

Example 1:

Input: s = "abc"

Output: "c"

Explanation:

Remove "ab" from the string, leaving "c" as the remaining string.
No further operations are possible. Thus, the resulting string after all possible removals is "c".
Example 2:

Input: s = "adcb"

Output: ""

Explanation:

Remove "dc" from the string, leaving "ab" as the remaining string.
Remove "ab" from the string, leaving "" as the remaining string.
No further operations are possible. Thus, the resulting string after all possible removals is "".
Example 3:

Input: s = "zadb"

Output: "db"

Explanation:

Remove "za" from the string, leaving "db" as the remaining string.
No further operations are possible. Thus, the resulting string after all possible removals is "db".
 

Constraints:

1 <= s.length <= 105
s consists only of lowercase English letters.
*/

// -------------------------------------------- SOlutions -----------------------------------------------
// This is normal js approach but it will give Time limit exceed error
// const s = "adcb";
// var resultingString = function (s) {
//   const arr = s.split("");
//   let i = 0;

//   while (i < arr.length - 1) {
//     let letter1 = arr[i].charCodeAt();
//     let letter2 = arr[i + 1].charCodeAt();

//     if (
//       Math.abs(letter1 - letter2) === 1 ||
//       Math.abs(letter1 - letter2) === 25
//     ) {
//       arr.splice(i, 2);
//       if (i > 0) {
//         i--;
//       }
//     } else {
//       i++;
//     }
//   }

//   return arr.join("");
// };
// console.log("Resulting String: ", resultingString(s));
// ------------------------------------------------------------------

const s = "abc";
var resultingString = function (s) {
  const stack = [];

  for (let i = 0; i < s.length; i++) {
    const current = s[i];

    if (stack.length > 0) {
      const last = stack[stack.length - 1];

      const letter1 = last.charCodeAt();
      const letter2 = current.charCodeAt();

      if (
        Math.abs(letter1 - letter2) === 1 ||
        Math.abs(letter1 - letter2) === 25
      ) {
        stack.pop();
        continue;
      }
    }

    stack.push(current);
  }
  return stack.join("");
};
console.log("Resulting String: ", resultingString(s));
