/* 
Question:- 
You are given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.
You may assume that each input would have exactly one solution, and you may not use the same element twice.
You can return the answer in any order.

Input:
const nums = [2, 7, 11, 15];
const target = 9;

Output: 
[0,1]

Explanation: 
The sum of nums[0] and nums[1] is 2 + 7 = 9, which equals the target. Therefore, the indices [0, 1] are returned.
 */

const nums = [5, 12, 4, 9, 3, 6];
const target = 10;

// Approach:-1
// var twoSum = function (nums, target) {
//   for (let i = 0; i < nums.length; i++) {
//     for (let j = i + 1; j < nums.length; j++) {
//       if (nums[i] + nums[j] === target) {
//         return [i, j];
//       }
//     }
//   }
// };

Approach: 2;
var twoSum = function (nums, target) {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    const x = target - nums[i];

    if (map.has(x)) {
      return [map.get(x), i];
    }
    map.set(nums[i], i);
  }
};

console.log(twoSum(nums, target));
