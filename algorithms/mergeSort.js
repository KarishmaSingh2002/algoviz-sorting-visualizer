async function mergeSort() {
    await mergeSortHelper(array, 0, array.length - 1);
}

async function mergeSortHelper(arr, left, right) {
    if (left >= right) return;

    const mid = Math.floor((left + right) / 2);
    await mergeSortHelper(arr, left, mid);
    await mergeSortHelper(arr, mid + 1, right);
    await merge(arr, left, mid, right);
}

async function merge(arr, left, mid, right) {
    let bars = document.getElementsByClassName("bar");

    let leftArr = arr.slice(left, mid + 1);
    let rightArr = arr.slice(mid + 1, right + 1);

    let i = 0, j = 0, k = left;

    while (i < leftArr.length && j < rightArr.length) {
        bars[k].style.backgroundColor = "red";
        await delay();

        if (leftArr[i] <= rightArr[j]) {
            arr[k] = leftArr[i++];
        } else {
            arr[k] = rightArr[j++];
        }

        bars[k].style.height = `${arr[k]}px`;
        bars[k].style.backgroundColor = "cyan";
        k++;
    }

    while (i < leftArr.length) {
        bars[k].style.backgroundColor = "red";
        await delay();
        arr[k] = leftArr[i++];
        bars[k].style.height = `${arr[k]}px`;
        bars[k].style.backgroundColor = "cyan";
        k++;
    }

    while (j < rightArr.length) {
        bars[k].style.backgroundColor = "red";
        await delay();
        arr[k] = rightArr[j++];
        bars[k].style.height = `${arr[k]}px`;
        bars[k].style.backgroundColor = "cyan";
        k++;
    }
}
