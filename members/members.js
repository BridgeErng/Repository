import { db } from "../firebase-config.js";
import { collection, addDoc, getDocs, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js/firebase-auth.js10.12.0/firebase-firestore.js";

const form = document.getElementById("member-form");
const msg = document.getElementById("m-msg");
const listEl = document.getElementById("members-list");

async function loadMembers() {
  try {
    const snap = await getDocs(collection(db, "members"));
    if (snap.empty) {
      listEl.innerHTML = "<p>Abhi koi member register nahi hua. Pehle member banein!</p>";
      return;
    }
    let html = "";
    snap.forEach((doc) => {
      const m = doc.data();
      html += `
        <div style="border-bottom:1px solid #334155; padding:10px 0; display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong style="color:#f8fafc;">${m.name}</strong>
            <div style="font-size:0.8rem; color:#94a3b8;">${m.city}</div>
          </div>
          <span style="background:#0f766e; color:white; padding:3px 10px; border-radius:99px; font-size:0.75rem;">${m.role}</span>
        </div>`;
    });
    listEl.innerHTML = html;
  } catch (err) {
    listEl.innerHTML = "<p>Firebase connect hone ke baad members yahan dikhenge.</p>";
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  msg.textContent = "Register ho raha hai...";
  try {
    await addDoc(collection(db, "members"), {
      name: document.getElementById("m-name").value.trim(),
      city: document.getElementById("m-city").value.trim(),
      role: document.getElementById("m-role").value,
      joinedAt: serverTimestamp()
    });
    msg.textContent = "✔ Aap kamyabi se register ho gaye hain!";
    form.reset();
    loadMembers();
  } catch (err) {
    msg.style.color = "#f43f5e";
    msg.textContent = "Error: Firebase config check karein.";
  }
});

loadMembers();
