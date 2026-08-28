const arr=[2,4,8,7,3,5]
function secondHighest(arr){
    let largest=-Infinity;
    let secondLargest=-Infinity;

    for(let num of arr){
        if(num>largest){
            secondLargest=largest;
            largest=num
        }else if(num<largest && num>secondLargest){
            secondLargest=num
        }
    }
    return secondLargest;
}
console.log(secondHighest(arr));
