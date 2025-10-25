// Get references to HTML elements
const nameInput = document.getElementById('nameInput') as HTMLInputElement;
const submitBtn = document.getElementById('submitBtn') as HTMLButtonElement;
const displayName = document.getElementById('displayName') as HTMLHeadingElement;
const displayNumber = document.getElementById('displayNumber') as HTMLHeadingElement;
const numberIput = document.getElementById('numberInput') as HTMLInputElement;


// Function to display the name
function displayUserName(): void {
    const name: string = nameInput.value.trim();
    const numberstr: string = numberIput.value.trim();
    const number: number = Number(numberstr)
    
    if (name !== '') {
        displayName.textContent = name;
        displayName.classList.remove('placeholder-text');
        nameInput.value = ''; // Clear input after submission
    } else {
        alert('Please enter a name!');
    }
    if(numberstr !== '' && !isNaN(number)) {
        displayNumber.textContent = numberstr;
        displayNumber.classList.remove('placeholder-number');
        numberIput.value = ''
    }
    else if(numberstr !== ''){
        alert('Please enter a valid number')
    }
}

// Event listener for button click
submitBtn.addEventListener('click', displayUserName);

// Event listener for Enter key press
nameInput.addEventListener('keypress', (event: KeyboardEvent) => {
    if (event.key === 'Enter') {
        displayUserName();
    }
});
numberIput.addEventListener('keypress', (event: KeyboardEvent) => {
    if (event.key === 'Enter') {
        displayUserName();
    }
});