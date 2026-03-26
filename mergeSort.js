function merge(left, right) {
    let sortedArr = [];
    let i = 0;
    let j = 0;

    while (i < left.length && j < right.length) {
        if(left[i] < right[j]) {
            sortedArr.push(left[i++]);
        } else {
            sortedArr.push(right[j++]);
        }
    }
    // any items not sorted with just be added onto the end of the sorted array
    for (i; i< left.length; i++) {
        sortedArr.push(left[i]);
    }

    for (j; j< right.length; j++) {
        sortedArr.push(right[j]);
    }

    return sortedArr;
}

function mergeSort(arr) {
    if (arr.length === 0) {
        return [];
    } else if (arr.length === 1) {
        return arr;
    } else {
        let middle = Math.floor((arr.length)/2);
        let lowerHalf = arr.slice(0, middle);
        let upperHalf = arr.slice(middle, arr.length);
        const sortedLeft = mergeSort(lowerHalf);
        const sortedRight = mergeSort(upperHalf);
        const finalResult = merge(sortedLeft, sortedRight);
        return finalResult;
    }
}

export default mergeSort;