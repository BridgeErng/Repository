import { auth } from "../firebase-config.js";
import { signInWithEmailAndPassword } from "https://gstatic.com";

const loginForm = document.getElementById("login-form");

// Admin Credentials
const ADMIN_USER = "admin";
const ADMIN_EMAIL = "admin@bridgeearn.com";
const ADMIN_PASS = "Bridge@2027";

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const emailInput = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-pass").value;

    // 1. Check Admin Login
    if ((emailInput.toLowerCase() === ADMIN_USER || emailInput.toLowerCase() === ADMIN_EMAIL) && password === ADMIN_PASS) {
      localStorage.setItem("isAdmin", "true");
      localStorage.setItem("adminUser", emailInput);
      localStorage.setItem("isLoggedIn", "true"); window.location.href = "../home/index.html";
      return;
    }

    // 2. Normal Member Login (Firebase)
    try {
      await signInWithEmailAndPassword(auth, emailInput, password);
      localStorage.removeItem("isAdmin");
      localStorage.setItem("isLoggedIn", "true"); window.location.href = "../home/index.html";
    } catch (error) {
      alert("Galat Username/Email ya Password! Dobara check karein.");
    }
  });
}
