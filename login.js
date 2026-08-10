const loginForm = document.getElementById("loginForm");

const loginMessage =
    document.getElementById("loginMessage");


loginForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value;


    /*
        Demo credentials

        Username: gaja
        Password: 1234
    */

    if (
        username === "gaja" &&
        password === "1234"
    ) {

        // Store login status

        localStorage.setItem(
            "gajaLoggedIn",
            "true"
        );

        localStorage.setItem(
            "gajaUser",
            username
        );


        loginMessage.textContent =
            "Login successful! 🐘";


        loginMessage.style.color =
            "green";


        // Open Gaja

        setTimeout(function () {

            window.location.href =
                "gaja.html";

        }, 500);


    } else {

        loginMessage.textContent =
            "Invalid username or password.";

        loginMessage.style.color =
            "red";

    }

});