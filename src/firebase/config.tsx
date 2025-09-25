// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD7tVyl5bjHSJkdZz42CF3-vLCGV4yYUek",
  authDomain: "cila-hair-5deb7.firebaseapp.com",
  projectId: "cila-hair-5deb7",
  storageBucket: "cila-hair-5deb7.firebasestorage.app",
  messagingSenderId: "842939583357",
  appId: "1:842939583357:web:6276127da90c123ce4da14",
  measurementId: "G-92ZBJJ4NRD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app)

export { db }