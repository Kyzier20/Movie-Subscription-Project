const theatherInput = document.querySelector('#theather');
const checkButton = document.querySelector('#checkButton');
const result = document.querySelector('#result');
checkButton.addEventListener('click', function() {
  
    const theather = theatherInput.value;

    console.log("Button clicked!");
    console.log(theather);

    if (theather === "tickets") {
        result.textContent = "Check out the AMC subscription options.";
    } else if (theather === "concessions") {
        result.textContent = "Check out the Cinemark subscription options.";
    } else if (theather === "both") {
        result.textContent = "Check out the Regal subscription options.";
    } else {
        result.textContent = "Please enter a valid movie choice.";
    }
}); 
const expenseForm = document.getElementById('expenseForm');
const categorySelect = document.getElementById('category');
const amountInput = document.getElementById('amount');
const expenseList = document.getElementById('expenseList');
const totalAmountDisplay = document.getElementById('totalAmount');

let totalSpent = 0;

expenseForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const category = categorySelect.value;
    const amount = parseFloat(amountInput.value);

    if (!category || isNaN(amount) || amount <= 0) return;

    // Update total
    totalSpent += amount;
    updateTotalDisplay();

    // Create list item
    const li = document.createElement('li');
    li.innerHTML = `
        <span>${category}</span>
        <div>
            <strong>$${amount.toFixed(2)}</strong>
            <button type="button" class="delete-btn" title="Remove">✕</button>
        </div>
    `;

    // Handle deleting an item
    li.querySelector('.delete-btn').addEventListener('click', function() {
        totalSpent -= amount;
        updateTotalDisplay();
        li.remove();
    });

    expenseList.appendChild(li);

    // Reset inputs for next entry
    expenseForm.reset();
    categorySelect.focus();
});

function updateTotalDisplay() {
    // Math.max prevents "-$0.00" due to floating-point rounding
    totalAmountDisplay.textContent = `$${Math.max(0, totalSpent).toFixed(2)}`;
} 
const API_KEY = "YOUR_GOOGLE_MAPS_API_KEY";

const form = document.querySelector("#cinema-form");
const radiusSelect = document.querySelector("#radius");
const statusText = document.querySelector("#status");
const cinemaName = document.querySelector("#cinema-name");
const address = document.querySelector("#address");
const rating = document.querySelector("#rating");
const cinemasList = document.querySelector("#cinemasList");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const selectedRadius = Number(radiusSelect.value);
    cinemasList.innerHTML = "";
});