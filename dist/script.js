"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const nameInput = document.getElementById('nameInput');
const submitBtn = document.getElementById('submitBtn');
const displayName = document.getElementById('displayName');
const displayNumber = document.getElementById('displayNumber');
const numberIput = document.getElementById('numberInput');
function displayUserName() {
    const name = nameInput.value.trim();
    const numberstr = numberIput.value.trim();
    const number = Number(numberstr);
    if (name !== '') {
        displayName.textContent = name;
        displayName.classList.remove('placeholder-text');
        nameInput.value = '';
    }
    else {
        alert('Please enter a name!');
    }
    if (numberstr !== '' && !isNaN(number)) {
        displayNumber.textContent = numberstr;
        displayNumber.classList.remove('placeholder-number');
        numberIput.value = '';
    }
    else if (numberstr !== '') {
        alert('Please enter a valid number');
    }
}
submitBtn.addEventListener('click', displayUserName);
nameInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        displayUserName();
    }
});
numberIput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        displayUserName();
    }
});
//# sourceMappingURL=script.js.map