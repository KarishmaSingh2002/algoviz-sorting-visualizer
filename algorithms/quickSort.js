async function quickSort() {
    await quickSortHelper(array, 0, array.length - 1);
}

async function quickSortHelper(arr, low, high) {
    if (low < high) {
        let pivotIndex = await partition(arr, low, high);
        await quickSortHelper(arr, low, pivotIndex - 1);
        await quickSortHelper(arr, pivotIndex + 1, high);
    }
}

async function partition(arr, low, high) {
    let bars = document.getElementsByClassName("bar");
    let pivot = arr[high];
    bars[high].style.backgroundColor = "yellow";

    let i = low - 1;

    for (let j = low; j < high; j++) {
        bars[j].style.backgroundColor = "red";
        await delay();

        if (arr[j] < pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
            bars[i].style.height = `${arr[i]}px`;
            bars[j].style.height = `${arr[j]}px`;
        }

        bars[j].style.backgroundColor = "cyan";
    }

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    bars[i + 1].style.height = `${arr[i + 1]}px`;
    bars[high].style.height = `${arr[high]}px`;
    bars[high].style.backgroundColor = "cyan";

    return i + 1;
}
