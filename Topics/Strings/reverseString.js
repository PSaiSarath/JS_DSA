function reverseString(str){
let arr = [];
for(let i=0;i<str.length; i++){
    arr[i]=str[i];
}
    let left=0;
    let right =arr.length-1;
    while(left< right){
        let temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp
        left++;
        right--;

    }

let revVal= ""
for(let i = 0; i<arr.length; i++){
    revVal += arr[i]
}
console.log(revVal)

}
reverseString("hello hii");

