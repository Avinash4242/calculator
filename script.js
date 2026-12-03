
let display = document.getElementById("display");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let result = Function(
            '"use strict"; return (' + display.value + ')'
        )();

        display.value = Number.isFinite(result) ? result : "Error";
    } catch {
        display.value = "Error";
    }
}
