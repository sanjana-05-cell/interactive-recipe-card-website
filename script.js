// script.js

const toggleIngredients = document.getElementById('toggleIngredients');
const toggleSteps = document.getElementById('toggleSteps');
const ingredients = document.getElementById('ingredients');
const steps = document.getElementById('steps');
const startCooking = document.getElementById('startCooking');
const nextStep = document.getElementById('nextStep');
const progressBar = document.getElementById('progressBar');

let currentStep = 0;

// Toggle Ingredients
toggleIngredients.addEventListener('click', () => {
    ingredients.classList.toggle('hidden');
    toggleIngredients.textContent = ingredients.classList.contains('hidden') ? 'Show Ingredients' : 'Hide Ingredients';
});

// Toggle Steps
toggleSteps.addEventListener('click', () => {
    steps.classList.toggle('hidden');
    toggleSteps.textContent = steps.classList.contains('hidden') ? 'Show Steps' : 'Hide Steps';
});

// Start Cooking
startCooking.addEventListener('click', () => {
    startCooking.classList.add('hidden');
    nextStep.classList.remove('hidden');
    currentStep = 0;
    updateProgress();
});

// Next Step
nextStep.addEventListener('click', () => {
    if (currentStep < steps.children.length) {
        steps.children[currentStep].style.backgroundColor = '#ffd'; // highlight current step
        if (currentStep > 0) steps.children[currentStep - 1].style.backgroundColor = '';
        currentStep++;
        updateProgress();
    } else {
        alert('All steps completed!');
        nextStep.classList.add('hidden');
        startCooking.classList.remove('hidden');
    }
});

// Update Progress Bar
function updateProgress() {
    const total = steps.children.length;
    progressBar.style.width = ((currentStep / total) * 100) + '%';
}