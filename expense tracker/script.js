const balance =
document.getElementById("balance");

const income =
document.getElementById("income");

const expense =
document.getElementById("expense");

const form =
document.getElementById("form");

const text =
document.getElementById("text");

const amount =
document.getElementById("amount");

const type =
document.getElementById("type");

const list =
document.getElementById("list");

let transactions = [];

// Add Transaction
form.addEventListener("submit", (e) => {

  e.preventDefault();

  const transaction = {

    id: Date.now(),

    text: text.value,

    amount: +amount.value,

    type: type.value
  };

  transactions.push(transaction);

  addTransactionDOM(transaction);

  updateValues();

  form.reset();
});

// Add Transaction to DOM
function addTransactionDOM(transaction){

  const li =
  document.createElement("li");

  li.classList.add("transaction");

  if(transaction.type === "income"){
    li.classList.add("plus");
  }

  else{
    li.classList.add("minus");
  }

  // Date
  const currentDate = new Date();

  const day =
  currentDate.getDate();

  const month =
  currentDate.toLocaleString(
    "default",
    { month: "short" }
  );

  li.innerHTML = `

    <div class="transaction-info">

      <h4>${transaction.text}</h4>

      <small>${day} ${month}</small>

    </div>

    <div>

      <span>₹${transaction.amount}</span>

      <button
        class="delete-btn"
        onclick="removeTransaction(${transaction.id})">
        X
      </button>

    </div>
  `;

  list.appendChild(li);
}

// Update Balance
function updateValues(){

  const incomeAmount =
  transactions
  .filter(item => item.type === "income")
  .reduce((acc,item) => acc + item.amount,0);

  const expenseAmount =
  transactions
  .filter(item => item.type === "expense")
  .reduce((acc,item) => acc + item.amount,0);

  const total =
  incomeAmount - expenseAmount;

  balance.innerText = `₹${total}`;

  income.innerText = `₹${incomeAmount}`;

  expense.innerText = `₹${expenseAmount}`;
}

// Remove Transaction
function removeTransaction(id){

  transactions =
  transactions.filter(
    item => item.id !== id
  );

  list.innerHTML = "";

  transactions.forEach(addTransactionDOM);

  updateValues();
}
