let chances = Math.floor(Math.random() * 5) + 1;
let currentChance = 0;

// Move the submit button randomly
document.getElementById('submit-btn').addEventListener('mouseover', () => {
    if (currentChance < chances) {
        const x = Math.random() * (window.innerWidth - 100);
        const y = Math.random() * (window.innerHeight - 50);
        document.getElementById('submit-btn').style.top = `${y}px`;
        document.getElementById('submit-btn').style.left = `${x}px`;
        currentChance++;
    }
});

// Add event listener to submit button
document.getElementById('submit-btn').addEventListener('click', (e) => {
    e.preventDefault();
    if (currentChance >= chances) {
        document.getElementById('alternative-btn').style.display = 'block';
        document.getElementById('another-btn').style.display = 'block';
        document.getElementById('submit-btn').style.display = 'none';
    }
});

// Add event listeners to alternative buttons
document.getElementById('alternative-btn').addEventListener('click', showOptions);
document.getElementById('another-btn').addEventListener('click', showOptions);

function showOptions(e) {
    e.preventDefault();
    document.getElementById('option1-btn').style.display = 'block';
    document.getElementById('option2-btn').style.display = 'block';
    document.getElementById('alternative-btn').style.display = 'none';
    document.getElementById('another-btn').style.display = 'none';
}

// Add event listeners to option buttons
const optionButtons = document.querySelectorAll('.option-btn');
optionButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Your option is wrong! Choose Second one.');
        document.querySelectorAll('.option-btn').forEach(btn => btn.style.display = 'none');
        document.getElementById('alternative-btn').style.display = 'block';
        document.getElementById('another-btn').style.display = 'block';
    });
});