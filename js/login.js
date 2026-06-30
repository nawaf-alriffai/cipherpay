const form =

document.getElementById("loginForm");

form.addEventListener(

"submit",

function(e){

e.preventDefault();

const email=

document.getElementById("email").value;

const password=

document.getElementById("password").value;

const error=

document.getElementById("error");

if(

email==="admin@cipherpay.ai"

&&

password==="admin123"

){

localStorage.setItem(

"user",

"Administrator"

);

window.location="dashboard.html";

}

else{

error.innerHTML=

"Invalid Email or Password";

}

});