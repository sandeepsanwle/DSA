// Given a 1-indexed array of integers sorted in non-decreasing order, return the 1-based indices of the two numbers that add up to a given target — so the first element is index 1, not 0. Exactly one solution exists, and you may not use the same element twice.

// array = [2,5,8,11,15,19], target = 19

let arr = [2,5,8,11,15,19];
let target = 24;

function findTwoSum(arr,target){

    let left = 0;
    let right = arr.length -1;
    
    while(left < right){
        let sum = arr[left] + arr[right];

        if(target == sum ){
            return [left+1, right+1]
        }

        if(sum < target){
            left++;
        }else{
            right--;
        }

    }


}

let result = findTwoSum(arr,target);
console.log(result)
