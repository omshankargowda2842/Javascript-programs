
//Revers the given array Array
const Arr = [35, 55, 100, 72, 103, 22]
console.log(Arr.length);//6
var reversedArray = []
// i=Arr.length-1 because index start from 0 so the last first element will beindex of 5 as array length is 6 

for (i = Arr.length - 1; i >= 0; i--) {

    reversedArray.push(Arr[i])
}
console.log(reversedArray);