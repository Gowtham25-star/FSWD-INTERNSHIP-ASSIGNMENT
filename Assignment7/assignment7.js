document.getElementById("myForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name =document.getElementById("name").value.trim();
    let email =document.getElementById("email").value.trim();
    let password =document.getElementById("password").value.trim();
    let confirmPassword =document.getElementById("confirmPassword").value.trim();

    let message=document.getElementById("message");

    if(name === "" || email === "" || password === "" || confirmPassword === ""){
        message.style.color="red";
        message.innerText="All fields are required!";
        return;
    }

    if(!email.includes("@") || !email.includes(".")){
        message.style.color="red";
        message.innerText="Enter valid email!";
        return;
    }

    if(password.length <6){
        message.style.color="red";
        message.innerText="Password must be at least 6 characters!";
        return;
    }

    if(password !== confirmPassword){
        message.style.color="red";
        message.innerText="Password do not match!";
        return; 
    }

    message.style.color="green";
    message.innerText="Form submitted successfully!";
});