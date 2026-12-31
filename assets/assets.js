import { db } from "../firebase-config.js";
import { collection, getDocs, query, where } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js/firebase-auth.js10.12.0/firebase-firestore.js";

const totalInEl = document.getElementById("total-in");
const totalOutEl = document.getElementById("total-out");
const netBalanceEl = document.getElementById("net-balance");
const ledgerList = document.getElementById("ledger-list");

async function loadAssets() {
  try {
    let totalIn = 0;
    let totalOut = 0;
    let html = "";

    // Verified Donations
    const q = query(collection(db, "donations"), where("status", "==", "verified"));
    const donSnap = await getDocs(q);
    donSnap.forEach((doc) => {
      const d = doc.data();
      const amt = Number(d.amount) || 0;
      totalIn += amt;
      html += `
        <div style="border-bottom: 1px solid #334155; padding: 10px 0; display: flex; justify-content: space-between;">
          <div>
            <strong style="color: #f8fafc;">${d.donorName || "Anonymous"}</strong>
            <div style="font-size: 0.78rem; color: #94a3b8;">${d.method} • TID: ${d.tid}</div>
          </div>
          <span style="color: #10b981; font-weight: 700;">+ Rs. ${amt}</span>
        </div>`;
    });

    // Expenses
    const expSnap = await getDocs(collection(db, "expenses"));
    expSnap.forEach((doc) => {
      const e = doc.data();
      const amt = Number(e.amount) || 0;
      totalOut += amt;
      html += `
        <div style="border-bottom: 1px solid #334155; padding: 10px 0; display: flex; justify-content: space-between;">
          <div>
            <strong style="color: #f8fafc;">Kharch: ${e.title}</strong>
            <div style="font-size: 0.78rem; color: #94a3b8;">${e.note || "Verified Relief"}</div>
          </div>
          <span style="color: #f43f5e; font-weight: 700;">- Rs. ${amt}</span>
        </div>`;
    });

    totalInEl.textContent = `Rs. ${totalIn}`;
    totalOutEl.textContent = `Rs. ${totalOut}`;
    netBalanceEl.textContent = `Rs. ${totalIn - totalOut}`;
    ledgerList.innerHTML = html || "<p>Abhi koi verified transaction maujood nahi hai.</p>";
  } catch (err) {
    ledgerList.innerHTML = "<p>Firebase connect hone ke baad live hisab yahan dikhega.</p>";
  }
}

loadAssets();
