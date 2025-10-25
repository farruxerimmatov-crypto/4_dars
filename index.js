// 1-masaala
// function longestPalindromicSubstring(s) {
//   let res = "";
//   for (let i = 0; i < s.length; i++) {
//     for (let j = i; j < s.length; j++) {
//       let sub = s.slice(i, j + 1);
//       if (sub === sub.split("").reverse().join("") && sub.length > res.length) {
//         res = sub;
//       }
//     }
//   }
//   return res;
// }
// console.log(longestPalindromicSubstring("babad")); 

// 2-masala
// function rotateArray(arr, k) {
//   k = k % arr.length;
//   return arr.slice(k).concat(arr.slice(0, k));
// }
// console.log(rotateArray([1, 2, 3, 4, 5], 2)); 
// 3-masala
// function twoSum(nums, target) {
//   for (let i = 0; i < nums.length; i++) {
//     for (let j = i + 1; j < nums.length; j++) {
//       if (nums[i] + nums[j] === target) return [i, j];
//     }
//   }
// }
// console.log(twoSum([2, 7, 11, 15], 9)); 

// 4-masalaa
// function checkSum(arr, n) {
//   return arr.reduce((a, b) => a + b, 0) === n;
// }
// console.log(checkSum([2, 4, 1], 7));
// console.log(checkSum([2, 4, 2], 7)); 

// 5-masala


// function arrayDiff(a, b) {
//   return [...a.filter(x => !b.includes(x)), ...b.filter(x => !a.includes(x))];
// }
// console.log(arrayDiff([2, 4, 1], [2, 3, 8]));


// 6-masala

// function mostFrequentElement(arr) {
//   let count = {};
//   arr.forEach(n => count[n] = (count[n] || 0) + 1);
//   return Object.keys(count).reduce((a, b) => count[a] > count[b] ? a : b);
// }
// console.log(mostFrequentElement([1, 3, 1, 3, 2, 1]));


// 7-masala

// function incrementDigits(str) {
//   return str.replace(/\d/g, d => +d + 1);
// }
// console.log(incrementDigits("abc123")); 

// 8-masala

// function longestIncreasingSubarray(arr) {
//   let maxLen = 1, curLen = 1;
//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > arr[i - 1]) curLen++;
//     else curLen = 1;
//     maxLen = Math.max(maxLen, curLen);
//   }
//   return maxLen;
// }
// console.log(longestIncreasingSubarray([10, 20, 30, 10, 40, 50, 52, 55, 6])); 


// 9-masala

// function countOccurrences(arr) {
//   let obj = {};
//   arr.forEach(x => obj[x] = (obj[x] || 0) + 1);
//   return obj;
// }
// console.log(countOccurrences([1, 2, 2, 3, 4, 4, 4, 5]));

// 10-masalsa

// function matrixSum(matrix) {
//   return matrix.flat().reduce((a, b) => a + b, 0);
// }
// console.log(matrixSum([[1, 2, 3], [4, 5, 6], [7, 8, 9]])); 

