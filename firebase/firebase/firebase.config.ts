import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore/lite";

const firebaseConfig = {
  apiKey: "AIzaSyD_iAjBjWRGYC2pyl54uHCeOpiboujDvE8",
  authDomain: "crud-firebase-1c5f1.firebaseapp.com",
  projectId: "crud-firebase-1c5f1",
  storageBucket: "crud-firebase-1c5f1.firebasestorage.app",
  messagingSenderId: "484862440780",
  appId: "1:484862440780:web:9dcffab2ce8bfaf1aa0be9",
  measurementId: "G-Z98RY7JN23"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export {db};