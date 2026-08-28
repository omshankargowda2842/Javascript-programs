const arr = [1, -70, 33, 44, 23, 45, 2, 3, 4, -4, 4, 5, 6, 7, 8, 9, 10, 20, 50, -70, 33, 44, 23, 45, 67];

function removeDuplicates(arr){
    UniqueArray=[];

    for (let num of arr){
        if(!UniqueArray.includes(num)){
            UniqueArray.push(num);
        }
    }
    return UniqueArray;

}
console.log(removeDuplicates(arr));