/*
twopointer.js
Common Two-Pointer pattern utilities and examples.

Functions included:
- twoSumSorted(nums, target): returns indices [i, j] for a sorted array where nums[i]+nums[j] == target or [-1,-1]
- removeDuplicates(nums): removes duplicates in-place for a sorted array, returns new length
- findClosestPair(nums, target): returns indices of pair whose sum is closest to target (sorted array)

Example usage at the bottom.
*/

// Find two indices in a sorted array that sum to target
function twoSumSorted(nums, target) {
  let l = 0;
  let r = nums.length - 1;
  while (l < r) {
    const s = nums[l] + nums[r];
    if (s === target) return [l, r];
    if (s < target) l++;
    else r--;
  }
  return [-1, -1];
}

// Remove duplicates in-place for a sorted array, return new length
function removeDuplicates(nums) {
  if (nums.length === 0) return 0;
  let i = 0;
  for (let j = 1; j < nums.length; j++) {
    if (nums[j] !== nums[i]) {
      i++;
      nums[i] = nums[j];
    }
  }
  return i + 1;
}

// Find pair with sum closest to target in a sorted array
function findClosestPair(nums, target) {
  let l = 0;
  let r = nums.length - 1;
  let bestDiff = Infinity;
  let bestPair = [-1, -1];
  while (l < r) {
    const s = nums[l] + nums[r];
    const diff = Math.abs(s - target);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestPair = [l, r];
    }
    if (s > target) r--;
    else l++;
  }
  return bestPair;
}

// Export functions for use in other files/tests
module.exports = {
  twoSumSorted,
  removeDuplicates,
  findClosestPair,
};

// Example usage (uncomment to run):
// const arr = [1,2,3,4,6];
// console.log(twoSumSorted(arr, 6)); // [1,3] -> 2+4=6
// console.log(findClosestPair(arr, 11)); // [3,4] -> 4+6=10 (closest to 11)
// let a = [1,1,2]; console.log(removeDuplicates(a), a.slice(0,2)); // 2, [1,2]
