const checkBtn = document.getElementById("check-btn");
const input = document.getElementById("text-input");
const result = document.getElementById("result");

checkBtn.onclick = alertButton;

function alertButton() {
    const InputValue = input.value;
    if (InputValue === "") {
        alert("Please input a value");
    } else {
        const cleanInput = InputValue.replace(
            /[^a-zA-Z0-9]/g,
            ""
        ).toLowerCase();
        const reversedInput = cleanInput.split("").reverse().join("");

        if (cleanInput === reversedInput) {
            result.textContent = `${InputValue} is a palindrome`;
        }
        else {
            result.textContent = `${InputValue} is not a palindrome`;
        }
    }
}