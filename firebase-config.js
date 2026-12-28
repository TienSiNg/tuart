import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore, collection, addDoc, updateDoc, setDoc, doc, onSnapshot, query, orderBy, deleteDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "flyteam-sales.firebaseapp.com",
  projectId: "flyteam-sales",
  storageBucket: "flyteam-sales.appspot.com",
  messagingSenderId: "123456...",
  appId: "1:123456..."
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db, collection, addDoc, updateDoc, setDoc, doc, onSnapshot, query, orderBy, deleteDoc };