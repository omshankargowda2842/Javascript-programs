function BubbleSort(arr){
    let n=arr.length;
    // return length;

    for(i=0;i<n-1;i++){
        for(j=0;j<n-1-i;j++){
            if(arr[j]>arr[j+1]){
                  // Swap
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }

        }
    }
    console.log(arr.at(-1))
    console.log(arr.at(-2))
    return arr;


}
const array=[3,9,1,2,7,9,5,10,8,7,6,2,4]
console.log(BubbleSort(array))