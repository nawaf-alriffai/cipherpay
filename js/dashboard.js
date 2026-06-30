/* ===================================
   TRANSACTIONS DATABASE
=================================== */

const transactions = [

{
    id:"TRX001",
    customer:"Ahmed Ali",
    amount:"BD 52.000",
    method:"BenefitPay",
    risk:"Low",
    status:"Approved"
},

{
    id:"TRX002",
    customer:"Sara Hassan",
    amount:"BD 980.500",
    method:"Visa",
    risk:"High",
    status:"Blocked"
},

{
    id:"TRX003",
    customer:"Mohammed Khalid",
    amount:"BD 120.000",
    method:"Apple Pay",
    risk:"Medium",
    status:"Pending"
},

{
    id:"TRX004",
    customer:"Fatima Noor",
    amount:"BD 34.250",
    method:"MasterCard",
    risk:"Low",
    status:"Approved"
},

{
    id:"TRX005",
    customer:"Ali Salman",
    amount:"BD 2450.000",
    method:"Google Pay",
    risk:"High",
    status:"Blocked"
},

{
    id:"TRX006",
    customer:"Mariam Isa",
    amount:"BD 82.700",
    method:"BenefitPay",
    risk:"Low",
    status:"Approved"
},

{
    id:"TRX007",
    customer:"Yousef Ahmed",
    amount:"BD 540.300",
    method:"Visa",
    risk:"Medium",
    status:"Pending"
},

{
    id:"TRX008",
    customer:"Nora Abdullah",
    amount:"BD 61.800",
    method:"Apple Pay",
    risk:"Low",
    status:"Approved"
}

];


/* ===================================
   DISPLAY TRANSACTIONS
=================================== */

const table = document.getElementById("transactionTable");

displayTransactions();

function displayTransactions(){

table.innerHTML="";

transactions.forEach(function(transaction){

let riskClass="";

if(transaction.risk==="Low"){

riskClass="low";

}

else if(transaction.risk==="Medium"){

riskClass="medium";

}

else{

riskClass="high";

}

let statusClass="";

if(transaction.status==="Approved"){

statusClass="approved";

}

else if(transaction.status==="Pending"){

statusClass="pending";

}

else{

statusClass="blocked";

}

table.innerHTML +=

`

<tr>

<td>${transaction.id}</td>

<td>${transaction.customer}</td>

<td>${transaction.amount}</td>

<td>${transaction.method}</td>

<td>

<span class="badge ${riskClass}">

${transaction.risk}

</span>

</td>

<td class="${statusClass}">

${transaction.status}

</td>

</tr>

`;

});

}