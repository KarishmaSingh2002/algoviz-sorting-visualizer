async function insertionSort() {
    let bars = document.getElementsByClassName("bar");

    for (let i = 1; i < array.length; i++) {
        let key = array[i];
        let j = i - 1;

        while (j >= 0 && array[j] > key) {
            array[j + 1] = array[j];
            bars[j + 1].style.height = `${array[j]}px`;
            j--;

            await new Promise(r => setTimeout(r, 100));
        }

        array[j + 1] = key;
        bars[j + 1].style.height = `${key}px`;
    }
}
