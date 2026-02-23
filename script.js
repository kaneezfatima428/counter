var count = 0;
var counterDisplay = document.getElementById("counter");

document.getElementById("increase").addEventListener("click", function () {
    count++;
    counterDisplay.innerText = count;
});

document.getElementById("decrease").addEventListener("click", function () {
    count--;
    counterDisplay.innerText = count;
});