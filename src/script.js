// Get references to HTML elements
var nameInput = document.getElementById('nameInput');
var submitBtn = document.getElementById('submitBtn');
var displayName = document.getElementById('displayName');
var displayNumber = document.getElementById('displayNumber');
var numberIput = document.getElementById('numberInput');
// Function to display the name
function displayUserName() {
    var name = nameInput.value.trim();
    var numberstr = numberIput.value.trim();
    var number = Number(numberstr);
    if (name !== '') {
        displayName.textContent = name;
        displayName.classList.remove('placeholder-text');
        nameInput.value = ''; // Clear input after submission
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
// Event listener for button click
submitBtn.addEventListener('click', displayUserName);
// Event listener for Enter key press
nameInput.addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
        displayUserName();
    }
});
numberIput.addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
        displayUserName();
    }
});
