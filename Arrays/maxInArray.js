
// Find Maximum number in the Array
const Arr=[35,55,100,72,103,22]
var maxValue=Arr[1]
for(i=1;i<Arr.length;i++){
    if(Arr[i]>maxValue){
       maxValue= Arr[i];
    }
    
}
console.log(maxValue);