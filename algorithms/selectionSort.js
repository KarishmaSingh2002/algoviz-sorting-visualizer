async function selectionSort() {
    let bars = document.getElementsByClassName("bar");

    for (let i = 0; i < array.length; i++) {
        let min = i;
        bars[min].style.backgroundColor = "yellow";

        for (let j = i + 1; j < array.length; j++) {
            bars[j].style.backgroundColor = "red";
            await new Promise(r => setTimeout(r, 100));

            if (array[j] < array[min]) {
                bars[min].style.backgroundColor = "cyan";
                min = j;
                bars[min].style.backgroundColor = "yellow";
            } else {
                bars[j].style.backgroundColor = "cyan";
            }
        }

        [array[i], array[min]] = [array[min], array[i]];
        bars[i].style.height = `${array[i]}px`;
        bars[min].style.height = `${array[min]}px`;
        bars[min].style.backgroundColor = "cyan";
    }
}
