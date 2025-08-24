// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAWPUUZMevoOgEiElTxQrCCLQtc0lCUxcc",
  authDomain: "online-botiqeue.firebaseapp.com",
  projectId: "online-botiqeue",
  storageBucket: "online-botiqeue.firebasestorage.app",
  messagingSenderId: "333002403423",
  appId: "1:333002403423:web:9238fe115413773701f5ea",
  measurementId: "G-7NY0PCCZBH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Firebase Authentication
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider(); // For Google login

// Firestore Database
export const db = getFirestore(app);

export default app;
