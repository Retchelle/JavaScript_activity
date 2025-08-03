// Starter data
const cart = [
  { name: "Pen", price: 20, quantity: 3 },
  { name: "Notebook", price: 50, quantity: 2 },
  { name: "Pencil", price: 10, quantity: 5 }
];

// Start coding here...

// 1. Calculate total price for each item
const itemTotals = cart.map(item => ({
  ...item,
  total: item.price * item.quantity
}));

// 2. Generate a new array of item descriptions (e.g., `"Pen - ₱20"`).
const itemDescriptions = cart.map(item => `${item.name} - ₱${item.price}`);

// 3.  Compute the total cart value using `reduce()`.
const totalCartValue = itemTotals.reduce((sum, item) => sum + item.total, 0);

// 4. Output all results
const outputDiv = document.getElementById('shopping-output');
outputDiv.innerHTML = `
  <h2 id="desc-title">Item Descriptions:</h2>
  <ul id="desc-list">
    ${itemDescriptions.map(desc => `<li>${desc}</li>`).join('')}
  </ul>
  <h2 id="totals-title">Item Totals:</h2>
  <ul id="totals-list">
    ${itemTotals.map(item => `<li>${item.name}: ₱${item.price} × ${item.quantity} = ₱${item.total}</li>`).join('')}
  </ul>
  <h2 id="total-value">Total Cart Value: ₱${totalCartValue}</h2>
`;

// 5. Style 
document.getElementById("desc-title").style.color = "blue";
document.getElementById("desc-title").style.fontSize = "1.5rem";

document.getElementById("totals-title").style.color = "green";
document.getElementById("totals-title").style.fontSize = "1.5rem";

document.getElementById("total-value").style.color = "red";
document.getElementById("total-value").style.fontSize = "2rem";
