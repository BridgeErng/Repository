import { db } from "../firebase-config.js";
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, where, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js/firebase-auth.js10.12.0/firebase-firestore.js";

document.getElementById("campaign-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  await addDoc(collection(db, "campaigns"), {
    title: document.getElementById("c-title").value.trim(),
    description: document.getElementById("c-desc").value.trim(),
    target: Number(document.getElementById("c-target").value),
    collected: 0,
    createdAt: serverTimestamp()
  });
  alert("✔ Campaign live ho gayi!");
  e.target.reset();
});

document.getElementById("expense-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  await addDoc(collection(db, "expenses"), {
    title: document.getElementById("e-title").value.trim(),
    amount: Number(document.getElementById("e-amount").value),
    note: document.getElementById("e-note").value.trim(),
    createdAt: serverTimestamp()
  });
  alert("✔ Expense transparency ledger mein add ho gaya!");
  e.target.reset();
});

const pendingList = document.getElementById("pending-list");

async function loadPending() {
  const q = query(collection(db, "donations"), where("status", "==", "pending"));
  const snap = await getDocs(q);
  if (snap.empty) {
    pendingList.innerHTML = "<p>Koi pending donation nahi hai.</p>";
    return;
  }
  pendingList.innerHTML = "";
  snap.forEach((item) => {
    const d = item.data();
    const div = document.createElement("div");
    div.style.cssText = "border-bottom:1px solid #334155; padding:12px 0;";
    div.innerHTML = `
      <strong>${d.donorName}</strong> — <span style="color:#10b981;">Rs. ${d.amount}</span><br>
      <small style="color:#94a3b8;">${d.method} | TID: ${d.tid}</small>
      <div style="display:flex; gap:8px; margin-top:8px;">
        <button class="btn approve-btn" style="margin:0; padding:6px;">✔ Verify</button>
        <button class="btn reject-btn" style="margin:0; padding:6px; background:#f43f5e;">✖ Reject</button>
      </div>
    `;
    div.querySelector(".approve-btn").onclick = async () => {
      await updateDoc(doc(db, "donations", item.id), { status: "verified" });
      loadPending();
    };
    div.querySelector(".reject-btn").onclick = async () => {
      await deleteDoc(doc(db, "donations", item.id));
      loadPending();
    };
    pendingList.appendChild(div);
  });
}

loadPending();
