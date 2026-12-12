
const registerForm = document.getElementById("registerForm");

// Registration
if (registerForm) {
    registerForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const message = document.getElementById("message");

        try {
            const response = await fetch("http://127.0.0.1:5000/register", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, email, password })
            });

            message.innerText = await response.text();

        } catch (error) {
            message.innerText = "Server connection failed!";
        }
    });
}


// Login
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const message = document.getElementById("message");

        try {
            const response = await fetch("http://127.0.0.1:5000/login", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            message.innerText = await response.text();

            if (response.ok) {
                window.location.href = "dashboard.html";
            }

        } catch (error) {
            message.innerText = "Server connection failed!";
        }
    });
}
