import { auth } from "../firebase-config.js";
import { signInWithEmailAndPassword } from "https://gstatic.com";

const loginForm = document.getElementById("login-form");

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-pass").value;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      window.location.href = "../home/index.html";
    } catch (error) {
      alert("Login failed: " + error.message);
    }
  });
}
