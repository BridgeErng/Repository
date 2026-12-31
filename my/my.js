import { auth } from "../firebase-config.js";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js/firebase-auth.js10.12.0/firebase-firestore.js";

const settingsPanel = document.getElementById("settings-panel");
document.getElementById("open-settings-btn").onclick = () => settingsPanel.style.display = "block";
document.getElementById("close-settings-btn").onclick = () => settingsPanel.style.display = "none";

function loadLocal() {
  const s = JSON.parse(localStorage.getItem("bridgeearn_settings") || "{}");
  if (s.name) {
    document.getElementById("display-user-name").textContent = s.name;
    document.getElementById("set-name").value = s.name;
  }
  if (s.phone) {
    document.getElementById("display-user-phone").textContent = s.phone;
    document.getElementById("set-phone").value = s.phone;
  }
}

document.getElementById("settings-form").onsubmit = (e) => {
  e.preventDefault();
  localStorage.setItem("bridgeearn_settings", JSON.stringify({
    name: document.getElementById("set-name").value.trim() || "Guest User",
    phone: document.getElementById("set-phone").value.trim()
  }));
  loadLocal();
  settingsPanel.style.display = "none";
};

onAuthStateChanged(auth, (user) => {
  const authBox = document.getElementById("auth-box");
  const logoutBtn = document.getElementById("logout-btn");
  const adminArea = document.getElementById("admin-area");
  if (user) {
    authBox.style.display = "none";
    logoutBtn.style.display = "block";
    document.getElementById("display-user-email").textContent = user.email;
    if (user.email === "bridgeearnglobal@gmail.com") {
      adminArea.innerHTML = `<a href="../admin/index.html" class="btn">Admin Panel Kholein</a>`;
    }
  } else {
    authBox.style.display = "block";
    logoutBtn.style.display = "none";
    document.getElementById("display-user-email").textContent = "Login nahi hai";
    adminArea.innerHTML = "";
  }
});

document.getElementById("auth-form").onsubmit = async (e) => {
  e.preventDefault();
  try {
    await signInWithEmailAndPassword(auth, document.getElementById("email").value.trim(), document.getElementById("password").value);
  } catch (err) {
    document.getElementById("auth-msg").textContent = err.message;
  }
};

document.getElementById("signup-btn").onclick = async () => {
  try {
    await createUserWithEmailAndPassword(auth, document.getElementById("email").value.trim(), document.getElementById("password").value);
  } catch (err) {
    document.getElementById("auth-msg").textContent = err.message;
  }
};

document.getElementById("logout-btn").onclick = () => signOut(auth);
loadLocal();
