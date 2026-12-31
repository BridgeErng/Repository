import { db } from "../firebase-config.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js/firebase-auth.js10.12.0/firebase-firestore.js";

const container = document.getElementById("campaigns-container");

async function loadCampaigns() {
  try {
    const querySnapshot = await getDocs(collection(db, "campaigns"));
    if (querySnapshot.empty) {
      container.innerHTML = `<div class="card"><h2>Active Donation Cases</h2><p>Abhi koi active campaign maujood nahi hai. Admin panel se nayi campaign add karein.</p></div>`;
      return;
    }

    container.innerHTML = "";
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      const percent = Math.min(100, Math.round((data.collected / data.target) * 100)) || 0;
      container.innerHTML += `
        <div class="card">
          <h2>${data.title}</h2>
          <p>${data.description}</p>
          <p style="margin-top:8px; color:#10b981; font-weight:700;">
            Jama Shuda: Rs. ${data.collected || 0} / Target: Rs. ${data.target} (${percent}%)
          </p>
          <a href="../verify/index.html?id=${doc.id}" class="btn">Donate & Receipt Verify Karein</a>
        </div>
      `;
    });
  } catch (error) {
    container.innerHTML = `<div class="card"><h2>Firebase Connection Pending</h2><p>Apni <b>firebase-config.js</b> file mein Firebase keys darj karein taake live data load ho sake.</p></div>`;
  }
}

loadCampaigns();
