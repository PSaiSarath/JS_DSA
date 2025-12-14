//Given an array nums and a target value t, find two numbers that add up to t.
// Return their indices.
// Example:
// nums = [2, 7, 11, 15], target = 9

//solution steps
// 1 create a map
// 2 iterate over every element in array 
// 3.consider current i as first element and for finding second element consider second = (target - first element) 
// 4. for current iteration(ex i =0 )now you know first element, target and second element so if you found 2nd element(target - first element) 
// 5 for every iteration of i check if that map has that second element present in there or not.
// 6 if yes then print that current index(first element ) and second index(found element)
// 7 if no then add that element in map


function twoSum(arr,target){
let map = new Map();
for(let i=0; i<arr.length; i++){
    let first = arr[i]; // first + second = target
    let second = target - first;
    if(map.has(second)){
        return [map.get(second),i]
    }
    map.set(arr[i],i)
}

return []
}

console.log(twoSum([2,5,7,9,11],20))

//to run this,go to file location in cmd in vs code , type  node TwoSum.js 
