const registerBox = document.querySelector("#register-box")
const welcomeBox = document.querySelector("#welcome-box")
const welcomeAncor = document.querySelector("#wel-ancor")
const registerAncor = document.querySelector("#regis-ancor")

welcomeAncor.addEventListener("click", (e) => {
    welcomeBox.style.display = "none"
    registerBox.style.display = "flex"
})
registerAncor.addEventListener("click", (e) => {
    registerBox.style.display = "none"
    welcomeBox.style.display = "flex"
})


const loginBtn = document.querySelector("#login-btn");
const registerBtn = document.querySelector("#regis-btn");

const loginUsername = document.querySelector("#login-username");
const loginPassword = document.querySelector("#login-password");

const registerUsername = document.querySelector("#register-username");
const registerPassword = document.querySelector("#register-password");

const mainPage = document.querySelector("#main-page");
const backPage = document.querySelector("#back-page");

// Ye h4 hai jo right side navbar me username dikhayega
const userName = document.querySelector("#back-page-right-nav h4");


registerBtn.addEventListener("click", () => {

    const username = registerUsername.value.trim();
    const password = registerPassword.value.trim();

    if (username === "" || password === "") {
        alert("Please fill all fields");
        return;
    }

    localStorage.setItem("username", username);
    localStorage.setItem("password", password);

    alert("Registration Successful");

    registerUsername.value = "";
    registerPassword.value = "";

    registerBox.style.display = "none";
    welcomeBox.style.display = "flex";

});

loginBtn.addEventListener("click", () => {

    const username = loginUsername.value.trim();
    const password = loginPassword.value.trim();

    const savedUsername = localStorage.getItem("username");
    const savedPassword = localStorage.getItem("password");

    if (username === savedUsername && password === savedPassword) {

        mainPage.style.display = "none";
        backPage.style.display = "flex";

        userName.textContent = savedUsername;

    } else {

        alert("Wrong Username or Password");

    }

});

const savedUsername = localStorage.getItem("username");

if (savedUsername) {
    userName.textContent = savedUsername;
}


const leftPage = document.querySelector("#back-page-left");
const navLeftLogo = document.querySelector("#lodo-text")
const navRightHeading = document.querySelector("#back-page-right-cont-div1")
const rightPage = document.querySelector("#back-page-right");
const nav = document.querySelector("#back-page-right-nav");
const navBtnlog = document.querySelector("#back-page-right-nav button")
const content = document.querySelector("#back-page-right-cont");
const graphTop = document.querySelector("#graph-left-top");
const graphBottom = document.querySelector("#graph-left-bottom");
const modeBox = document.querySelector("#mode-box");

function applyTheme(mode) {

    if (mode === "dark") {

        document.body.style.backgroundColor = "#121212";

        leftPage.style.backgroundColor = "#1E1E1E";
        rightPage.style.backgroundColor = "#121212";
        nav.style.backgroundColor = "#1E1E1E";
        content.style.backgroundColor = "#181818";

        navRightHeading.style.color = "white"
        navLeftLogo.style.color = "black"
        navBtnlog.style.color = "white"
        graphTop.style.backgroundColor = "#1E1E1E";
        graphBottom.style.backgroundColor = "#1E1E1E";
        modeBox.style.backgroundColor = "#1E1E1E";

        leftPage.style.color = "white";
        rightPage.style.color = "white";
        nav.style.color = "white";
        content.style.color = "white";
        graphTop.style.color = "white";
        graphBottom.style.color = "white";
        modeBox.style.color = "white";

    } else {

        document.body.style.backgroundColor = "#F4F7F6";

        leftPage.style.backgroundColor = "white";
        rightPage.style.backgroundColor = "white";
        nav.style.backgroundColor = "white";
        content.style.backgroundColor = "#F8F9FB";

        graphTop.style.backgroundColor = "white";
        graphBottom.style.backgroundColor = "white";
        modeBox.style.backgroundColor = "white";

        navRightHeading.style.color = "black"
        leftPage.style.color = "black";
        rightPage.style.color = "black";
        nav.style.color = "black";
        content.style.color = "black";
        graphTop.style.color = "black";
        graphBottom.style.color = "black";
        modeBox.style.color = "black";

    }

}


const themeToggle = document.querySelector("#theme-toggle");

themeToggle.addEventListener("change", () => {

    if (themeToggle.checked) {

        localStorage.setItem("theme", "dark");
        applyTheme("dark");

    } else {

        localStorage.setItem("theme", "light");
        applyTheme("light");

    }

});

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    themeToggle.checked = true;
    applyTheme("dark");

} else {

    applyTheme("light");

}

const addTransaction = document.querySelector("#back-page-left-bottom")
const transactionDiv = document.querySelector("#transection-div")
const cross = document.querySelector("#cross")

addTransaction.addEventListener("click", () => {
    transactionDiv.style.display = "flex"
})
cross.addEventListener("click", () => {
    transactionDiv.style.display = "none"
})

const dashboard = document.querySelector(".dashboard")
const setting = document.querySelector(".setting")
const settingDiv = document.querySelector("#setting-part")

setting.addEventListener("click", () => {
    settingDiv.style.display = "flex";
    setting.style.backgroundColor = "rgba(80, 114, 136, 0.434)"
    dashboard.style.backgroundColor = "transparent"
})
dashboard.addEventListener("click", () => {
    settingDiv.style.display = "none";
    dashboard.style.backgroundColor = "rgba(80, 114, 136, 0.434)"
    setting.style.backgroundColor = "transparent"
})



const transactionType = document.querySelector("#transaction-type");
const transactionDescription = document.querySelector("#transaction-description");
const transactionAmount = document.querySelector("#transaction-amount");
const transactionDate = document.querySelector("#transaction-date");
const transactionCategory = document.querySelector("#transaction-category");
const saveTransactionBtn = document.querySelector("#save-transaction-btn");


const allData = document.querySelector("#all-data");


const currentBalance = document.querySelector("#current-balance");
const totalIncome = document.querySelector("#total-income");
const totalExpense = document.querySelector("#total-expense");
const totalTransactions = document.querySelector("#total-transactions");


let transactions = JSON.parse(localStorage.getItem("transactions")) || [];


function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function clearForm() {
    transactionType.selectedIndex = 0;
    transactionDescription.value = "";
    transactionAmount.value = "";
    transactionDate.value = "";
    transactionCategory.selectedIndex = 0;
}

function renderTransactions() {

    allData.innerHTML = `
        <div id="all-data-div">
            <div>Date</div>
            <div>Description</div>
            <div>Category</div>
            <div>Amount</div>
            <div>Action</div>
        </div>
    `;

    transactions.forEach((transaction, index) => {

        const row = document.createElement("div");

        row.classList.add("transaction-row");

        row.innerHTML = `

            <div>${transaction.date}</div>

            <div>${transaction.description}</div>

            <div>${transaction.category}</div>

            <div class="${transaction.type === "Income" ? "income" : "expense"}">

                ${transaction.type === "Income" ? "+" : "-"} ₹${transaction.amount}

            </div>

            <div class="action-btn">

                <i class="ri-edit-line edit-btn" data-index="${index}"></i>

                <i class="ri-delete-bin-line delete-btn" data-index="${index}"></i>

            </div>

        `;

        allData.appendChild(row);

        const deleteBtn = row.querySelector(".delete-btn");

        deleteBtn.addEventListener("click", () => {

            const confirmDelete = confirm("Delete this transaction?");

            if (!confirmDelete) return;

            transactions.splice(index, 1);

            saveTransactions();

            renderTransactions();

            updateDashboard();

        });

    });

}

function updateDashboard() {

    let income = 0;
    let expense = 0;

    transactions.forEach((transaction) => {

        if (transaction.type === "Income") {

            income += transaction.amount;

        } else {

            expense += transaction.amount;

        }

    });

    const balance = income - expense;

    currentBalance.textContent = `₹${balance.toFixed(2)}`;

    totalIncome.textContent = `₹${income.toFixed(2)}`;

    totalExpense.textContent = `₹${expense.toFixed(2)}`;

    totalTransactions.textContent = transactions.length;

}


saveTransactionBtn.addEventListener("click", () => {

    const type = transactionType.value;
    const description = transactionDescription.value.trim();
    const amount = Number(transactionAmount.value);
    const date = transactionDate.value;
    const category = transactionCategory.value;

    if (
        description === "" ||
        amount <= 0 ||
        date === "" ||
        category === ""
    ) {
        alert("Please fill all fields.");
        return;
    }

    const transaction = {
        id: Date.now(),
        type,
        description,
        amount,
        date,
        category
    };

    transactions.push(transaction);

    saveTransactions();

    renderTransactions();

    updateDashboard();

    clearForm();

    transactionDiv.style.display = "none";

    alert("Transaction Saved Successfully ✅");

    console.log(transactions);

});


renderTransactions();

updateDashboard();
