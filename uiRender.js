import { incomeList, expenseList } from "./main.js";
import { RupiahFormatter } from "./main.js";
import { editTransaction, editTypeTransaction, deleteTransaction } from "./transactionStore.js";
import { transactionUpdatedEvent } from "./main.js";
import { transactions } from "./transactionStore.js";


window.editTransaction = editTransaction;
window.editTypeTransaction = editTypeTransaction;
window.deleteTransaction = deleteTransaction;

export function renderUI (dataToRender = transactions) {

    
    incomeList.innerHTML = '';
    expenseList.innerHTML = '';

    dataToRender.forEach((trx) => {

            const isIncome = trx.type === 'income';
            const icon = isIncome ? '💰' : '💸';
            const modifierClass = isIncome ? 'income' : 'expense';

            const transactionItem = document.createElement('div');
            transactionItem.classList.add('tracker-transaction-item')
            transactionItem.setAttribute('data-testid', 'transactionItem')
        
            transactionItem.innerHTML = `
        <div class="tracker-transaction-item__icon tracker-transaction-item__icon--${modifierClass}">
            ${icon}
        </div>
        <div class="tracker-transaction-item__detail">
            <h4 class="tracker-transaction-item__title" data-testid="transactionItemTitle">${trx.title}</h4>
            <h3 class="tracker-transaction-item__date" data-testid="transactionItemDate">${trx.date}</h3>
            <span class="tracker-transaction-item__date">ID: ${trx.id}</span>
            <p data-testid="transactionItemType">Tipe: ${trx.type}</p>
        </div>
        <div class="tracker-transaction-item__right">
            <span class="tracker-transaction-item__amount tracker-transaction-item__amount--${modifierClass}" data-testid="transactionItemAmount">
                ${isIncome ? '+' : '-'}${RupiahFormatter.format(trx.amount)} </span>

            <button onclick="editTransaction('${trx.id}')" class="tracker-transaction-item__btn btn-edit" data-testid="transactionItemEditItemButton">Edit</button>
            <button onclick="editTypeTransaction('${trx.id}')" class="tracker-transaction-item__btn btn-edit" data-testid="transactionItemEditTypeButton">Ubah Tipe</button>
            <button onclick="deleteTransaction('${trx.id}')" class="tracker-transaction-item__btn btn-delete" data-testid="transactionItemDeleteButton">Hapus</button>

        </div>
    `;

        if (isIncome) {
            incomeList.appendChild(transactionItem);
        } else {
            expenseList.appendChild(transactionItem);
        }   
    });    

    if (dataToRender.filter(t => t.type === 'income').length === 0) {
        incomeList.innerHTML = '<p style="text-align:center; color:#888;">Tidak ada data pemasukan</p>';
    }
    
    if (dataToRender.filter(t => t.type === 'expense').length === 0) {
        expenseList.innerHTML = '<p style="text-align:center; color:#888;">Tidak ada data pengeluaran</p>';
    }

};

