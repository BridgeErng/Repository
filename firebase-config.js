import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCchut0sX_5cog5hxrzH-G8sepDqeVvUoY",
  authDomain: "bridgeearn-net.firebaseapp.com",
  projectId: "bridgeearn-net",
  storageBucket: "bridgeearn-net.firebasestorage.app",
  messagingSenderId: "39519058608",
  appId: "1:39519058608:web:c463626bca8f4618f29975",
  measurementId: "G-9E80J9SMTD"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
