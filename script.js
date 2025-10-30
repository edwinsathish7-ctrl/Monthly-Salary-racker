let salary = 0;
let totalExpense = 0;

function setSalary() {
  salary = parseFloat(document.getElementById('salary').value) || 0;
  updateSummary();
}

function addExpense() {
  const name = document.getElementById('expenseName').value;
  const amount = parseFloat(document.getElementById('expenseAmount').value) || 0;

  if (!name || amount <= 0) {
    alert('Please enter valid expense details.');
    return;
  }

  totalExpense += amount;

  const li = document.createElement('li');
  li.textContent = `${name}: ₹${amount}`;
  document.getElementById('expenseList').appendChild(li);

  document.getElementById('expenseName').value = '';
  document.getElementById('expenseAmount').value = '';

  updateSummary();
}

function updateSummary() {
  document.getElementById('totalExpense').textContent = totalExpense;
  document.getElementById('balance').textContent = (salary - totalExpense).toFixed(2);
}
