let email = document.querySelector("#email");
let password = document.querySelector("#password");
let form = document.querySelector("#form");

form.addEventListener("submit", function(dets){
   dets.preventDefault();
   
     document.querySelector("#emailError").textContent = "";
     document.querySelector("#passwordError").textContent = "";
     

   const emailRegix = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
   const passwordRegix = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

   let emailans = emailRegix.test(email.value);
   let passwordans = passwordRegix.test(password.value);

   let isValid = true

   if(!emailans){
     document.querySelector("#emailError").textContent = "Email is incorrect";
     document.querySelector("#emailError").style.display = "initial";
     isValid = false;
   }

   if(!passwordans){
      document.querySelector("#passwordError").textContent = "Password is incorrect";
      document.querySelector("#passwordError").style.display = "initial";
      isValid = false;
   }

   if(!isValid){
    document.querySelector("#resultMessage").textContent = "An error occured"
    document.querySelector("#resultMessage").style.display = "block"
   } else {
     document.querySelector("#resultMessage").textContent = "Everytihing is correct"
     document.querySelector("#resultMessage").style.display = "block"
     document.querySelector("#resultMessage").style.color = "green"

   }

})

