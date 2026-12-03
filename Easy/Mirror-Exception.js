/*
You are given an integer array nums.

An integer in nums is a Mirror Exception if reversing its digits (ignoring leading zeros) produces an integer that is not in nums.

Return the value of the Mirror Exception, or -1 if none exists.

It is guaranteed that at most one distinct value in nums is a Mirror Exception, even if it appears multiple times.

 

Example 1:

Input:
const nums = [19, 18, 18, 18, 91];


Output: 18

Explanation:

The distinct integers in nums are 18, 19, and 91.
The reverse of 19 is 91, which is present in nums.
The reverse of 91 is 19, which is present in nums.
The reverse of 18 is 81, which is not present in nums.
Therefore, 18 is the Mirror Exception.
Example 2:

Input:
const nums = [7];


Output: -1

Explanation:

The reverse of 7 is 7 itself, which is present in nums.
Therefore, no Mirror Exception exists, and we return -1.
 

Constraints:

1 <= nums.length <= 100
1 <= nums[i] <= 100
It is guaranteed that at most one distinct value in nums is a Mirror Exception.
*/

const nums = [19, 18, 18, 18, 91];

var reverseUniqueArray = function (arr) {
  return arr.map((num) => {
    let temp = num;
    let reversed = 0;

    while (temp > 0) {
      let lastDigit = temp % 10;
      reversed = reversed * 10 + lastDigit;
      temp = Math.floor(temp / 10);
    }
    return reversed;
  });
};

var findMirrorException = function (nums) {
  let uniqueArray = [...new Set(nums)];
  const reversedArray = reverseUniqueArray(uniqueArray);

  const matchs = uniqueArray.filter((num, index) => {
    return !uniqueArray.includes(reversedArray[index]);
  });

  return matchs.length > 0 ? matchs[0] : -1;
};

console.log(findMirrorException(nums));
