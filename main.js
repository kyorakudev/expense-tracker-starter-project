/**
 * ========================================================
 * Expense Tracker App — main.js
 * ========================================================
 * Tulis seluruh kode JavaScript kamu di sini.
 */

/**
 * ========================================================
 * Kriteria 1: Memanipulasi DOM untuk Form dan Daftar Transaksi
 * ========================================================
 */
// TODO [Basic] Ambil elemen kontainer incomeList dan expenseList dari DOM
// TODO [Basic] Buat variabel array untuk menyimpan semua data transaksi, contoh: let transactions = []
// TODO [Basic] Buat fungsi untuk menghasilkan ID unik secara otomatis, contoh: gunakan +new Date()

/**
 * TODO [Basic]:
 * Buat fungsi untuk menampilkan (render) semua transaksi ke layar:
 *  - Kosongkan kontainer terlebih dahulu sebelum mengisi ulang
 *  - Gunakan perulangan, buat setiap elemen kartu dengan document.createElement()
 *  - Pastikan setiap elemen memiliki atribut data-testid yang sesuai (lihat panduan di rubrik)
 *  - Masukkan kartu ke kontainer yang tepat: income → incomeList, expense → expenseList
 */


let transactions = JSON.parse(localStorage.getItem('transaction')) || [];
let editID = null;

function generateuniqueID () {
    return +new Date();
}

const incomeList = document.getElementById('incomeList');
const expenseList = document.getElementById('expenseList');
const searchForm = document.getElementById('searchTransactionForm');


const searchInput= document.getElementById('searchTransactionFormTitleInput');

const totalBalance = document.getElementById('balance');
const incomeTotal = document.getElementById('income');
const expenseTotal = document.getElementById('expense');

const title = document.querySelector('#transactionFormTitleInput');
const amount = document.querySelector('#transactionFormAmountInput');
const date = document.querySelector('#transactionFormDateInput');
const incomeExpense = document.querySelector('#transactionFormTypeSelect');



const RupiahFormatter = new Intl.NumberFormat('id-ID', {
    style : 'currency',
    currency : 'IDR',
    minimumFractionDigits : 0
});


/**
 * TODO [Advanced]:
 * Setiap kali data transaksi berubah, perbarui Panel Dasbor:
 *  - Hitung total pemasukan, total pengeluaran, dan saldo (pemasukan - pengeluaran)
 *  - Tampilkan hasilnya ke elemen yang sesuai di HTML
 */


function totalAmount () {
const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);


const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

    
    if(incomeTotal) incomeTotal.innerText = RupiahFormatter.format(totalIncome);
    if(expenseTotal) expenseTotal.innerText = RupiahFormatter.format(totalExpense);
    if (totalBalance) totalBalance.innerText = RupiahFormatter.format(totalIncome - totalExpense);
}


function renderUI (dataToRender = transactions) {

    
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

// TODO [Basic] Tambahkan event listener 'submit' pada form, panggil e.preventDefault() di dalamnya
// TODO [Basic] Di dalam handler submit, ambil nilai input lalu tambahkan sebagai objek transaksi baru ke array
/**
 * TODO [Skilled]:
 * Tambahkan validasi input sebelum menyimpan data:
 *  - Tampilkan alert() dan hentikan proses jika judul kosong
 *  - Tampilkan alert() dan hentikan proses jika nominal kurang dari 1
 */

const transactionForm = document.getElementById('transactionForm');

transactionForm.setAttribute('novalidate', '');

transactionForm.addEventListener('submit', function(e) {
    e.preventDefault();

    if (title.value.trim() === '') {
        alert('judul kosong');
        return;
    } 
    
    if (Number(amount.value) < 1) {
        alert('nominal kurang');
        return;
    }

    if (date.value === null) {
        alert('Tanggal tidak boleh kosong');
        return;
    }
    if (editID !== null) {
        transactions = transactions.map(trx => 
            trx.id === editID ? 
            {...trx, title: title.value, amount: Number(amount.value), date: date.value, type: incomeExpense.value }
            : trx
        );
        editID = null;
        if (SaveBtn) SaveBtn.textContent = 'Simpan';
        } else {
            const newTransaction = {
                id: String(generateuniqueID()),
                title: title.value,
                amount: Number(amount.value),
                date: String(date.value),
                type: incomeExpense.value
            };
            transactions.push(newTransaction);
        }
    


    localStorage.setItem('transaction', JSON.stringify(transactions));

    document.dispatchEvent(transactionUpdatedEvent);
    transactionForm.reset();
});

const SaveBtn = document.getElementById("saveBtn")

document.addEventListener('DOMContentLoaded', function() {
    totalAmount();
    renderUI();
});

searchInput.addEventListener('input', function(e){
    if (searchInput.value.trim() === '') {
        renderUI();
    } else {
        searchItem();
    }
})


function searchItem() {
    const query = searchInput.value.toLowerCase().trim();

    const filteredTransactions = transactions.filter(trx => trx.title.toLowerCase().includes(query)
    );

    incomeList.innerHTML = '';
    expenseList.innerHTML = '';

    renderUI(filteredTransactions);
}


/**
 * ========================================================
 * Kriteria 2: Mengelola Penyimpanan Data (Web Storage API)
 * ========================================================
 */
/**
 * TODO [Basic]:
 * Data transaksi disimpan ke localStorage menggunakan JSON.stringify(), dan dimuat kembali saat halaman dibuka menggunakan JSON.parse().
 *  - Tombol "Hapus" berfungsi: transaksi yang dihapus langsung hilang dari layar dan dari localStorage.
 */


function deleteTransaction(targetId) {
    transactions = transactions.filter(trx => trx.id !== targetId);

    localStorage.setItem('transaction', JSON.stringify(transactions));
    document.dispatchEvent(transactionUpdatedEvent);
}

/**
 * TODO [Skilled]:
 * Tombol "Edit" berfungsi: saat ditekan, formulir (#transactionForm) secara otomatis terisi dengan data transaksi yang dipilih.
 *  - Pengguna dapat mengubah data lalu menyimpan perubahan.
 *  - Formulir kembali ke mode "Tambah" setelah pembaruan selesai.
 */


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
    
    title.value = transaction.title;
    amount.value = transaction.amount;
    date.value = transaction.date;
    incomeExpense.value = transaction.type;

    editID = targetId;

    if (saveBtn) SaveBtn.textContent = 'Simpan Perubahan';
}



/**
 * TODO [Advanced]:
 * Gunakan Custom Event sebagai penghubung antara perubahan data dan pembaruan tampilan:
 *  - Kirim sinyal dengan document.dispatchEvent(new Event('transaction:updated')) setiap kali data berubah
 *  - Pasang satu listener untuk event tersebut yang memanggil fungsi render dan update dasbor
 */


const transactionUpdatedEvent = new Event('transaction:updated');

document.addEventListener('transaction:updated', function(e) {
    totalAmount();
    renderUI();
});
    

/**
 * ========================================================
 * Kriteria 3: Fitur Interaktif (Pindah Kategori dan Pencarian)
 * ========================================================
 */
/**
 * TODO [Basic]:
 * Tambahkan tombol "Ubah Tipe" pada setiap kartu transaksi:
 *  - Saat diklik, ubah tipe transaksi: 'income' → 'expense' atau 'expense' → 'income'
 *  - Simpan perubahan ke localStorage dan perbarui tampilan
 */

/**
 * TODO [Skilled]:
 * Tambahkan event listener 'input' pada kolom pencarian:
 *  - Filter array transaksi berdasarkan kecocokan kata kunci dengan judul transaksi
 *  - Tampilkan hanya transaksi yang judulnya mengandung kata kunci tersebut
 */

/**
 * TODO [Advanced]:
 * Pastikan fitur pencarian berjalan dengan baik di semua kondisi:
 *  - Saat kolom pencarian dikosongkan, tampilkan kembali seluruh daftar transaksi
 */
