document.addEventListener('DOMContentLoaded', () => {
  const expenseForm = document.getElementById('expense-form');
  const titleInput = document.getElementById('title');
  const amountInput = document.getElementById('amount');
  const categoryInput = document.getElementById('category');
  const dateInput = document.getElementById('date');
  const clearBtn = document.getElementById('clear-expenses');

  const expenseList = document.getElementById('expense-list');
  const totalSpentEl = document.getElementById('total-spent');
  const submitBtn = document.getElementById('add-expense');

  let expenses = [];
  let editIndex = -1;

  function formatCurrency(value) {
    return Number(value).toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD'
    });
  }

  function saveExpenses() {
    localStorage.setItem('expenses-tracker', JSON.stringify(expenses));
  }

  function loadExpenses() {
    const stored = localStorage.getItem('expenses-tracker');
    expenses = stored ? JSON.parse(stored) : [];
  }

  function renderExpenses() {
    expenseList.innerHTML = '';
    let total = 0;

    expenses.forEach((expense, index) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${expense.title}</td>
        <td>${formatCurrency(expense.amount)}</td>
        <td>${expense.category}</td>
        <td>${expense.date}</td>
        <td>
          <button class="small-action" data-action="edit" data-index="${index}">Edit</button>
          <button class="small-action" data-action="delete" data-index="${index}">Delete</button>
        </td>
      `;
      expenseList.appendChild(tr);
      total += Number(expense.amount) || 0;
    });

    totalSpentEl.textContent = total.toFixed(2);
  }

  function addExpense(event) {
    event.preventDefault();

    const title = titleInput.value.trim();
    const amount = Number(amountInput.value);
    const category = categoryInput.value;
    const date = dateInput.value;

    if (!title || !amount || !category || !date || amount <= 0) {
      alert('Please fill in all fields with valid values.');
      return;
    }

    if (editIndex >= 0) {
      expenses[editIndex] = { title, amount, category, date };
      editIndex = -1;
      submitBtn.textContent = 'Add Expense';
    } else {
      expenses.push({ title, amount, category, date });
    }

    saveExpenses();
    renderExpenses();
    expenseForm.reset();
    submitBtn.textContent = 'Add Expense';
    titleInput.focus();
  }

  function deleteExpense(index) {
    if (index < 0 || index >= expenses.length) return;
    expenses.splice(index, 1);
    saveExpenses();
    renderExpenses();
  }

  function editExpense(index) {
    if (index < 0 || index >= expenses.length) return;
    const row = expenses[index];
    titleInput.value = row.title;
    amountInput.value = row.amount;
    categoryInput.value = row.category;
    dateInput.value = row.date;

    editIndex = index;
    submitBtn.textContent = 'Update Expense';
  }

  function clearExpenses() {
    if (!confirm('Are you sure you want to clear all expenses?')) return;
    expenses = [];
    editIndex = -1;
    submitBtn.textContent = 'Add Expense';
    saveExpenses();
    renderExpenses();
    expenseForm.reset();
    totalSpentEl.textContent = '0.00';
  }

  expenseForm.addEventListener('submit', addExpense); // robust hooking
  clearBtn.addEventListener('click', clearExpenses);
  expenseList.addEventListener('click', (event) => {
    const action = event.target.dataset.action;
    const index = Number(event.target.dataset.index);
    if (action === 'delete') deleteExpense(index);
    if (action === 'edit') editExpense(index);
  });

  loadExpenses();
  renderExpenses();
});