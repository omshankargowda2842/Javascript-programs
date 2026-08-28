const arr = [1, -70, 33, 44, 23, 45, 2, 3, 4, -4, 4, 5, 6, 7, 8, 9, 10, 20, 50, -70, 33, 44, 23, 45, 67];

// using sort method 
function findKthLargest(arr, k) {

    let top10 = [];
    for (let num of arr) {
        if (!top10.includes(num)) {
            top10.push(num)
            top10.sort((a,b)=>b-a);
        }
        if(top10.length>k){
            top10.pop()
        }
    }
    return top10[k-1];

}
console.log(findKthLargest(arr, 10));


// without using sort method

function findNthLargest(arr, n) {
    sortedArray = []

    for (let num of arr) {
        if (!sortedArray.includes(num)) {
            if (sortedArray.length > 0) {
                var inserted = false;
                for (i = 0; i < sortedArray.length; i++) {
                    if (num > sortedArray[i]) {
                        sortedArray.splice(i, 0, num)
                        var inserted = true;
                        break;
                    }
                }
                if (!inserted) {
                    sortedArray.push(num)
                }
            }
            else { sortedArray.push(num) }
        }
        if(sortedArray.length>n){
            sortedArray.pop();
        }
    }
    return sortedArray.at(-1);
}

console.log(findNthLargest(arr, 10));