let array = [];
const container = document.getElementById("array");

function generateArray() {
    container.innerHTML = "";
    array = [];

    for (let i = 0; i < 20; i++) {
        let value = Math.floor(Math.random() * 300) + 20;
        array.push(value);

        let bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = `${value}px`;
        container.appendChild(bar);
    }
}
generateArray();
