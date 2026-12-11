import {
    auth,
    signInWithEmailAndPassword
} from "./firebase.js";

export function loadLogin() {
    const form = document.getElementById("login-form");
    const messageDiv = document.getElementById("login-message");

    if (!form) return;

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        messageDiv.textContent = "";
        messageDiv.className = "";

        try {
            await signInWithEmailAndPassword(auth, email, password);
            messageDiv.textContent = "Login successful!";
            messageDiv.className = "success";
        } catch (error) {
            let errorMessage = "Login failed: " + error.message;

            if (error.code === "auth/user-not-found") {
                errorMessage = "Email not found.";
            } else if (error.code === "auth/wrong-password") {
                errorMessage = "Password is incorrect.";
            } else if (error.code === "auth/invalid-email") {
                errorMessage = "Email is invalid.";
            } else if (error.code === "auth/user-disabled") {
                errorMessage = "User account is disabled.";
            }

            messageDiv.textContent = errorMessage;
            messageDiv.className = "error";
        }
    });
}
