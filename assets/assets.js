import { auth, db } from "../firebase-config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";


onAuthStateChanged(auth, async (user) => {
  const uEl = document.getElementById("asset-username");
  const idEl = document.getElementById("asset-uid");

  if (!user) {
    if (uEl) { uEl.dataset.real = "Guest User"; uEl.textContent = "Guest User"; }
    if (idEl) { idEl.dataset.uid = "Not Logged In"; idEl.textContent = "Not Logged In"; }
    return;
  }

  if (idEl) {
    idEl.dataset.uid = user.uid;
    idEl.textContent = user.uid;
  }

  const fallbackName = user.displayName || (user.email ? user.email.split("@")[0] : "Member");
  if (uEl) {
    uEl.dataset.real = fallbackName;
    uEl.textContent = fallbackName;
  }

  try {
    const snap = await getDoc(doc(db, "users", user.uid));
    if (snap.exists()) {
      const data = snap.data();
            const funds = data.balance ?? data.funds ?? data.walletBalance ?? data.totalBalance ?? 0;
      const fEl = document.getElementById("asset-total-funds");
      if (fEl) {
        const formatted = "$" + Number(funds).toFixed(2);
        fEl.dataset.real = formatted;
        fEl.textContent = formatted;
      }

      const realName = data.username || data.name || data.fullName;
      if (realName && uEl) {
        uEl.dataset.real = realName;
        uEl.textContent = realName;
      }
      const avatar = data.photoURL || data.avatar || user.photoURL;
      if (avatar && !localStorage.getItem("be_user_avatar")) {
        const img = document.getElementById("asset-user-photo");
        const ph = document.getElementById("asset-user-placeholder");
        if (img) { img.src = avatar; img.style.display = "block"; }
        if (ph) ph.style.display = "none";
      }
    }
  } catch (err) {
    console.error("Profile fetch error:", err);
  }

  try {
    const wSnap = await getDoc(doc(db, "settings", "wallets"));
    if (wSnap.exists()) {
      const w = wSnap.data();
      if (w.bep20 && document.getElementById("bep20-addr")) document.getElementById("bep20-addr").textContent = w.bep20;
      if (w.trc20 && document.getElementById("trc20-addr")) document.getElementById("trc20-addr").textContent = w.trc20;
    }
  } catch (e) {}
});
