// ALL EXPENSES STORE HERE
let expenses = [];



// DOM ELEMENTS
const expenseTable = document.getElementById("expenseTable");

const totalExpense = document.getElementById("totalExpense");

const totalTransactions = document.getElementById("totalTransactions");

const highestExpense = document.getElementById("highestExpense");

const titleInput = document.getElementById("title");

const amountInput = document.getElementById("amount");

const categoryInput = document.getElementById("category");

const addBtn = document.getElementById("addBtn");

const filterCategory = document.getElementById("filterCategory");





// FETCH JSON DATA
fetch("expenses.json")

.then((response) => {

    return response.json();

})

.then((data) => {

    // STORE DATA INSIDE ARRAY
    expenses = data;

    // DISPLAY TABLE
    displayExpenses(expenses);

    // UPDATE SUMMARY
    updateSummary();

})

.catch((error) => {

    console.log("Error Loading JSON", error);

});






// DISPLAY EXPENSES FUNCTION
function displayExpenses(data){

    // CLEAR OLD DATA
    expenseTable.innerHTML = "";



    // LOOP THROUGH ARRAY
    data.forEach((expense) => {

        expenseTable.innerHTML += `

        <tr>

            <td>${expense.title}</td>

            <td>${expense.category}</td>

            <td>₹${expense.amount}</td>

            <td>

                <button 
                class="delete-btn"
                onclick="deleteExpense(${expense.id})">

                Delete

                </button>

            </td>

        </tr>

        `;

    });

}






// UPDATE SUMMARY
function updateSummary(){

    // TOTAL EXPENSE USING reduce()
    const total = expenses.reduce((sum, expense) => {

        return sum + expense.amount;

    }, 0);




    // HIGHEST EXPENSE USING reduce()
    const highest = expenses.reduce((max, expense) => {

        if(expense.amount > max){

            return expense.amount;

        }else{

            return max;

        }

    }, 0);




    // UPDATE UI
    totalExpense.textContent = `₹${total}`;

    totalTransactions.textContent = expenses.length;

    highestExpense.textContent = `₹${highest}`;

}







// ADD EXPENSE
addBtn.addEventListener("click", () => {

    const title = titleInput.value;

    const amount = Number(amountInput.value);

    const category = categoryInput.value;




    // VALIDATION
    if(title === "" || amount === ""){

        alert("Please Fill All Fields");

        return;

    }




    // CREATE OBJECT
    const newExpense = {

        id: Date.now(),

        title: title,

        category: category,

        amount: amount

    };




    // PUSH INTO ARRAY
    expenses.push(newExpense);




    // REFRESH UI
    displayExpenses(expenses);

    updateSummary();




    // CLEAR INPUTS
    titleInput.value = "";

    amountInput.value = "";

});








// FILTER CATEGORY
filterCategory.addEventListener("change", () => {

    const selectedCategory = filterCategory.value;




    // SHOW ALL
    if(selectedCategory === "All"){

        displayExpenses(expenses);

    }

    // FILTER CATEGORY
    else{

        const filteredExpenses = expenses.filter((expense) => {

            return expense.category === selectedCategory;

        });

        displayExpenses(filteredExpenses);

    }

});








// DELETE EXPENSE
function deleteExpense(id){

    expenses = expenses.filter((expense) => {

        return expense.id !== id;

    });




    // REFRESH UI
    displayExpenses(expenses);

    updateSummary();

}








// REST OPERATOR
function addManyExpenses(...newExpenses){

    expenses.push(...newExpenses);

    displayExpenses(expenses);

    updateSummary();

}








// bind() EXAMPLE
function generateReport(type){

    console.log(`${type} Expense Report Generated`);

}



// CREATE FIXED FUNCTION
const monthlyReport = generateReport.bind(null, "Monthly");



// CALL LATER
monthlyReport();