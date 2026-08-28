let arr=[1,2,3,4,5,6,7]
// Right Side Rotate 
function rotateArrayRight(arr,k){
    for(i=0;i<k;i++){
      var element= arr.pop();
      
       arr.unshift(element);
    }
    return arr
}
console.log(rotateArrayRight(arr,2))
let arr1=[1,2,3,4,5,6,7]

// Right Side Rotate 
function rotateArrayLeft(arr,k){
    for(i=0;i<k;i++){
      var element= arr.shift();
       arr.push(element);
    }
    return arr
}
console.log(rotateArrayLeft(arr1,2))