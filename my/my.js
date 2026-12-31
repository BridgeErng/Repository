import { auth, db } from "../firebase-config.js";
import { onAuthStateChanged, signOut } from "https://gstatic.com{VER}/firebase-auth.js";
import { doc, getDoc } from "https://gstatic.com{VER}/firebase-auth.js";

const profileInfo = document.getElementById("profile-info");
const logoutBtn = document.getElementById("logout-btn");

// User ki profile details load karein
onAuthStateChanged(auth, async (user) => {
  if (user) {
    try {
      const userDoc = await getDoc(doc(db, "users", user.uid));
      const data = userDoc.exists() ? userDoc.data() : {};
      profileInfo.innerHTML = `
        <h2 style="font-size: 18px; margin-bottom: 6px; color: #ffffff;">${data.name || "Member"}</h2>
        <p style="color: #94a3b8; font-size: 14px; margin-bottom: 4px;">Email: ${user.email}</p>
        <p style="color: #38bdf8; font-size: 14px; font-weight: 700;">Status: Active</p>
      `;
    } catch (err) {
      profileInfo.innerHTML = `<p style="color: #e2e8f0; font-size: 14px;">Email: ${user.email}</p>`;
    }
  } else {
    profileInfo.innerHTML = `
      <p style="color: #94a3b8; font-size: 14px; margin-bottom: 12px;">Aap abhi login nahi hain.</p>
      <a href="../home/index.html" style="display: inline-block; background: #38bdf8; color: #0f172a; padding: 8px 16px; border-radius: 8px; text-decoration: none; font-weight: 700; font-size: 14px;">Home par jayein</a>
    `;
  }
});

// Settings ke andar Logout function
if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    const confirmLogout = confirm("Kya aap waqai logout karna chahte hain?");
    if (!confirmLogout) return;

    try {
      await signOut(auth);
      sessionStorage.clear();
      localStorage.clear();
      alert("Aap kamyabi se logout ho gaye hain!");
      window.location.href = "../home/index.html";
    } catch (error) {
      alert("Logout mein error aaya: " + error.message);
    }
  });
}
