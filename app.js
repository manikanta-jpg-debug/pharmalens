let medicines = [

{name:"Paracetamol 500mg", price:10},
{name:"Crocin 500mg", price:12},
{name:"Dolo 650", price:15},
{name:"Azithromycin", price:45},
{name:"Vitamin C", price:20}

];

let bill = [];

function searchMedicine(){

let keyword = document.getElementById("searchInput").value.toLowerCase();

let table = document.getElementById("resultsTable");

table.innerHTML = `
<tr>
<th>Name</th>
<th>Price</th>
<th>Add</th>
</tr>
`;

medicines.forEach((med)=>{

if(med.name.toLowerCase().includes(keyword)){

let row = `<tr>
<td>${med.name}</td>
<td>${med.price}</td>
<td><button onclick="addToBill('${med.name}',${med.price})">Add</button></td>
</tr>`;

table.innerHTML += row;

}

});

}

function addToBill(name,price){

let existing = bill.find(item => item.name===name);

if(existing){

existing.qty++;

existing.total = existing.qty * existing.price;

}else{

bill.push({
name:name,
price:price,
qty:1,
total:price
});

}

updateBill();

}

function updateBill(){

let table = document.getElementById("billTable");

table.innerHTML = `
<tr>
<th>Medicine</th>
<th>Price</th>
<th>Qty</th>
<th>Total</th>
<th>Remove</th>
</tr>
`;

let total = 0;

bill.forEach((item,index)=>{

let row = `<tr>
<td>${item.name}</td>
<td>${item.price}</td>
<td>${item.qty}</td>
<td>${item.total}</td>
<td><button onclick="removeItem(${index})">X</button></td>
</tr>`;

table.innerHTML += row;

total += item.total;

});

document.getElementById("totalAmount").innerText = total;

}

function removeItem(index){

bill.splice(index,1);

updateBill();

}

function generateBill(){

localStorage.setItem("bill",JSON.stringify(bill));

window.location.href="print.html";

}