import { incomeList, expenseList } from "./main.js";
import { renderUI } from "./uiRender.js";
import { transactionUpdatedEvent } from "./main.js";
import { setEditID } from "./main.js";


export let transactions = JSON.parse(localStorage.getItem('transaction')) || [];

function deleteTransaction(targetId) {
    transactions = transactions.filter(trx => trx.id !== targetId);

    localStorage.setItem('transaction', JSON.stringify(transactions));
    document.dispatchEvent(transactionUpdatedEvent);
}

function editTypeTransaction(targetId) {
    const transaction = transactions.find(trx => trx.id === targetId);
    if (!transaction) return;

    transaction.type = transaction.type === "income" ? "expense" : "income";
    localStorage.setItem('transaction', JSON.stringify(transactions));
    document.dispatchEvent(transactionUpdatedEvent);
}

function editTransaction(targetId) {
    const transaction = transactions.find(trx => trx.id === targetId);
    if (!transaction) return;

    const title = document.querySelector('#transactionFormTitleInput');
    const amount = document.querySelector('#transactionFormAmountInput');
    const date = document.querySelector('#transactionFormDateInput');
    const incomeExpense = document.querySelector('#transactionFormTypeSelect');
    const saveBtn = document.getElementById('saveBtn');
    
    title.value = transaction.title;
    amount.value = transaction.amount;
    date.value = transaction.date;
    incomeExpense.value = transaction.type;

    setEditID(targetId);

    if (saveBtn) saveBtn.textContent = 'Simpan Perubahan';
}

function updateTransaction(id, newTitle, newAmount, newDate, newType) {
    const targetIndex = transactions.findIndex(trx => trx.id === id);

    if (targetIndex !== -1) {
        transactions[targetIndex].title = newTitle;
        transactions[targetIndex].amount = newAmount;
        transactions[targetIndex].date = newDate;
        transactions[targetIndex].type = newType;
    }

    localStorage.setItem('transaction', JSON.stringify(transactions));
    document.dispatchEvent(transactionUpdatedEvent);
}

function addTransaction(newTrx) {
    transactions.push(newTrx);

    localStorage.setItem('transaction', JSON.stringify(transactions));
    document.dispatchEvent(transactionUpdatedEvent);
}


export {deleteTransaction, editTypeTransaction, editTransaction, updateTransaction, addTransaction};