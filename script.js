const numberInputElement = document.getElementById("number-input");
const factTextElement = document.getElementById("fact-text");

function getFactFetch () {
    let number = numberInput.value;
    fetch('http://numbersapi.com'+number)
    .then(response => response.text())
    .then(data => {
        console.log(data);
    })
    .catch(err => console.log(err))
}