function validateForm() {
  
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value;
   
    document.getElementById("userError").innerHTML = "";
    document.getElementById("passError").innerHTML = "";
    document.getElementById("confirmError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("mobileError").innerHTML = "";
 
    if (username === "") {
        document.getElementById("userError").innerHTML = "Username cannot be empty";
        return false;
    }

       if (password.length < 6) {
        document.getElementById("passError").innerHTML = "Password must be at least 6 characters";
        return false;
    }
  
    if (password !== confirmPassword) {
        document.getElementById("confirmError").innerHTML = "Passwords not match";
        return false;
    }
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerHTML = "Invalid email ";
        return false;
    }
    
    let mobilePattern = /^[0-9]{10}$/;
    if (!mobilePattern.test(mobile)) {
        document.getElementById("mobileError").innerHTML = "Mobile number must be 10 digits";
        return false;
    }
    alert("Registration is Successful!");
    return true;
}
