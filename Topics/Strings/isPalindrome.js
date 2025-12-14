const isPalindrome =(str)=>{
let left = 0;
let right = str.length - 1;

while(left < right ){
    if(str[left] === " "){
        left ++;
        continue;
    }
     if(str[right] === " "){
        right --;
        continue;
    }
    if(str[left] !== str[right]){
       return false
    }
    left++;
    right--;
}
return true;
}

console.log(isPalindrome("race car"))

//remove if(str[]=== " ") condition if you want to consider spaces  



//const isPalindrome = (str) => {
//   let left = 0;
//   let right = str.length - 1;

//   while (left < right) {
//     // convert to lowercase manually
//     let leftChar = str[left].toLowerCase();
//     let rightChar = str[right].toLowerCase();

//     // skip non-alphanumeric characters
//     if (
//       !((leftChar >= 'a' && leftChar <= 'z') || (leftChar >= '0' && leftChar <= '9'))
//     ) {
//       left++;
//       continue;
//     }

//     if (
//       !((rightChar >= 'a' && rightChar <= 'z') || (rightChar >= '0' && rightChar <= '9'))
//     ) {
//       right--;
//       continue;
//     }

//     // compare characters
//     if (leftChar !== rightChar) {
//       return false;
//     }

//     left++;
//     right--;
//   }

//   return true;
// };

// console.log(isPalindrome("A man, a plan, a canal: Panama")); // ✅ true
// console.log(isPalindrome("No lemon, no melon"));             // ✅ true
// console.log(isPalindrome("Hello, World!"));                  // ❌ false
