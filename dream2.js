
// let total=0;

let input1=document.getElementById("inp1");
let input2=document.getElementById("inp2");
let input3=document.getElementById("inp3");
let input4=document.getElementById("category");
let addbtn=document.getElementById("add");

let tbody = document.getElementById("expenseBody");
let totalDisplay = document.getElementById("totalAmount");

let monthlyTotal = document.querySelector(".balance");

// let totexpense=[];
let string="";


let totexpense = JSON.parse(localStorage.getItem("expenses")) || [];
let history = JSON.parse(localStorage.getItem("history")) || [];
 let total = 0;

function renderExpenses() {
    tbody.innerHTML = "";
    total = 0;

    totexpense.forEach((expense) => {

        total += Number(expense.amount);

        let tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${expense.title}</td>
            <td>${expense.amount}</td>
            <td>${expense.date}</td>
            <td>${expense.category}</td>
        `;

        let tdAction = document.createElement("td");

let deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete";
deleteBtn.classList.add("delete-btn");

  deleteBtn.addEventListener("click", function () {
            totexpense = totexpense.filter(e => e !== expense);
            localStorage.setItem("expenses", JSON.stringify(totexpense));
            renderExpenses();
        });



        tdAction.appendChild(deleteBtn);
       

        tr.appendChild(tdAction);


        tbody.appendChild(tr);
    });

    totalDisplay.textContent= total;
}

 addbtn.addEventListener("click",function () {


    let amount = Number(input2.value);
    if (isNaN(amount) || amount === 0) return;
    // total += amount;
    // totalDisplay.textContent = total;

  
    
    let expense = {
        title: input1.value,
        amount: amount,
        date: input3.value,
        category: input4.value
    };

    totexpense.push(expense);
    localStorage.setItem("expenses", JSON.stringify(totexpense));
     
    renderExpenses();

//     let tr=document.createElement("tr");
//     let td = document.createElement("td");
//      td.textContent=expense.title;
//      tr.appendChild(td);
//       tbody.appendChild(tr);

    
// let tdAmount = document.createElement("td");
// tdAmount.textContent = expense.amount;
// tr.appendChild(tdAmount);


// let tddate=document.createElement("td");
// tddate.textContent=expense.date;
// tr.appendChild(tddate);

// let tdcategory=document.createElement("td");
// tdcategory.textContent=expense.category;
// tr.appendChild(tdcategory);





// tdAction.appendChild(deleteBtn);

// tr.appendChild(tdAction);

// let doneBtn = document.createElement("button");
// doneBtn.textContent="Done For Today";
// doneBtn.classList.add("done-btn");
// tdAction.appendChild(doneBtn);

// doneBtn.addEventListener("click",function(){
//      tbody.innerHTML="";
// })


// deleteBtn.style.padding="5px";
// deleteBtn.style.borderRadius="5px";
// deleteBtn.style.backgroundColor="red";
// deleteBtn.style.color="dark-red";

// deleteBtn.addEventListener("click",function(){
//        total -= Number(expense.amount);   // subtract from total
//         totalDisplay.textContent = total;
//     tr.remove();

//         totexpense = totexpense.filter(e => e !== expense);

//     localStorage.setItem("expenses", JSON.stringify(totexpense));
// });




input1.value = "";
input2.value = "";
// input3.value = "";
input4.value = "";


// let total = 0;

// let totalDisplay = document.getElementById("totalAmount");

// function addExpense(amount) {
//     total += Number(amount);   // convert string → number
//     totalDisplay.textContent = total;
//}


});

renderExpenses();



         let doneBtn = document.getElementById("doneBtn");
        // doneBtn.textContent = "Done For Today";
        // doneBtn.classList.add("done-btn");

        doneBtn.addEventListener("click", function () {
              let monthExpense = {
        date: totexpense[0].date,
        total_expense: total
               
    };

    history.push(monthExpense);

    localStorage.setItem("history", JSON.stringify(history));

                totexpense = [];

    localStorage.setItem("expenses", JSON.stringify(totexpense));
    renderExpenses();
    renderHistory();
});


let Homesec = document.querySelector(".Home");
let historySection = document.getElementById("historySec");

let homeBtn = document.getElementById("homebtn");
let historyBtn = document.getElementById("historybtn");

homeBtn.addEventListener("click",function(){
      Homesec.style.display="block";
    historySection.style.display="none";
});

historyBtn.addEventListener("click",function(){
  Homesec.style.display="none";
    historySection.style.display="block";
        renderHistory();
});



function renderHistory() {

    let historyBody = document.getElementById("historyBody");

    historyBody.innerHTML = "";
        let grandTotal = 0;

    history.forEach((item) => {

           grandTotal += Number(item.total_expense);


               let tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${item.date}</td>
            <td>₹ ${item.total_expense}</td>
        `;

   
        let tdAction = document.createElement("td");

        tr.appendChild(tdAction);

        historyBody.appendChild(tr);


    });
  monthlyTotal.textContent = grandTotal;


}

let clrBtn=document.getElementById("clear");



clrBtn.addEventListener("click", function () {

    if (confirm("Are you sure you want to clear all history?")) {

        history = [];
        localStorage.setItem("history", JSON.stringify(history));
        renderHistory();

    }

});
 