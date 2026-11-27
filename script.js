 // Login validation

function login() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    // Demo login credentials
    if (username === "sathyabama" && password === "12345") {

        document.getElementById("loginSection").style.display = "none";

        document.getElementById("registrationSection").style.display = "block";

    } else {

        document.getElementById("loginMessage").innerHTML =
        "Invalid Username or Password!";
    }
}


// Registration validation

document.getElementById("registrationForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let age = Number(document.getElementById("age").value);
    let phone = document.getElementById("phone").value;
    let dob = document.getElementById("dob").value;

    if (age <= 0 || age >= 30) {
        alert("Age should be below 30!");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Phone number must contain exactly 10 digits!");
        return;
    }

    if (new Date(dob) > new Date()) {
        alert("DOB cannot be in the future!");
        return;
    }

    document.getElementById("successMessage").innerHTML =
    "Registration Successful!";

    document.getElementById("registrationForm").reset();

});