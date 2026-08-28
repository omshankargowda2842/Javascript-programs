// Pointers works only when the array is already sorted.

const arr=[1,2,3,4,5,6,7,8,9]
function reverseArray(arr){
    let first=0;
    let last=arr.length-1;

    for(let num of nums){

        if (first<last){
            arr[first],arr[last]=arr[last],arr[first];
            first++;
            last--;
        }   
    }
    return arr;
}
console.log(arr);