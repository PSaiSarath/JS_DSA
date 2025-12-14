let arr=[1,25,33,14,35,89,69]

let first = -Infinity
let second = -Infinity

for(let i=0 ; i<arr.length; i++){
    if(arr[i]> first ){
        second = first
        first = arr[i]
        console.log("inside loop for itertion :",i,"->first =",first,"second =",second)
    }else if(arr[i]> second && arr[i] < first){
        second = arr[i]
    }
}
    console.log(second)