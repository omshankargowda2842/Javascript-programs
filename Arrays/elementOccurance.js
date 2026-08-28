const arr = [1, -70, 33, 44, 23, 45, 2, 3, 4, -4, 4, 5, 6, 7, 8, 9, 10, 20, 50, -70, 33, 44, 23, 45, 67];

function elementOccurance(arr) {

    var frequency={};

    for (let num of arr) {
        if (frequency[num]) {
           frequency[num]++;
        }
        else{
            frequency[num]=1;
        }
    }
    return frequency;

}
console.log(elementOccurance(arr));