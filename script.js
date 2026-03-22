const form = document.getElementById("userForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const passwordError = document.getElementById("passwordError");
const confirmError = document.getElementById("confirmError");


function setError(input, errorElement, message) {
    errorElement.innerText = message;
    input.classList.add("error-border");
    input.classList.remove("success");
}


function setSuccess(input, errorElement) {
    errorElement.innerText = "";
    input.classList.remove("error-border");
    input.classList.add("success");
}


function validateName() {
    const name = nameInput.value.trim();

    if (name.length < 5) {
        setError(nameInput, nameError, "Name must be at least 5 characters");
        return false;
    }

    setSuccess(nameInput, nameError);
    return true;
}


function validateEmail() {
    const email = emailInput.value.trim();

    if (!email.includes("@")) {
        setError(emailInput, emailError, "Enter correct email");
        return false;
    }

    setSuccess(emailInput, emailError);
    return true;
}


function validatePhone() {
    const phone = phoneInput.value.trim();

    if (phone.length !== 10 || isNaN(phone) || phone === "1234567890") {
        setError(phoneInput, phoneError, "Enter valid 10-digit phone number");
        return false;
    }

    setSuccess(phoneInput, phoneError);
    return true;
}


function validatePassword() {
    const password = passwordInput.value.trim();
    const name = nameInput.value.trim().toLowerCase();

    if (password.length < 8) {
        setError(passwordInput, passwordError, "Password must be at least 8 characters");
        return false;
    }

    if (password.toLowerCase() === "password" || password.toLowerCase() === name) {
        setError(passwordInput, passwordError, "Password is not strong");
        return false;
    }

    setSuccess(passwordInput, passwordError);
    return true;
}


function validateConfirmPassword() {
    if (passwordInput.value !== confirmPasswordInput.value) {
        setError(confirmPasswordInput, confirmError, "Passwords do not match");
        return false;
    }

    setSuccess(confirmPasswordInput, confirmError);
    return true;
}


nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
phoneInput.addEventListener("input", validatePhone);
passwordInput.addEventListener("input", validatePassword);
confirmPasswordInput.addEventListener("input", validateConfirmPassword);


form.addEventListener("submit", function(e) {
    e.preventDefault();

    let isValid = true;

    
    if (!validateName()) isValid = false;
    if (!validateEmail()) isValid = false;
    if (!validatePhone()) isValid = false;
    if (!validatePassword()) isValid = false;
    if (!validateConfirmPassword()) isValid = false;

   
    if (isValid) {
        alert("Form submitted successfully!");
        form.reset();
    } else {
        alert("Please fix errors before submitting");
    }
});