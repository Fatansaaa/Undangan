
// FITUR SHOW / HIDE PASSWORD

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "HIDE";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "SHOW";
    }

});


// VALIDASI FORM LOGIN

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (event) {

    const username = document.getElementById("username").value.trim();
    const password = passwordInput.value;

    if (username === "" || password === "") {
        event.preventDefault();
        alert("Username dan password wajib diisi!");
    }

});
