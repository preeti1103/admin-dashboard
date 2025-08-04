import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDkiStE_75hKgkyF-jdFl6NT6LT4UE5Uuw",
    authDomain: "advanced-dashboard-96c8c.firebaseapp.com",
    projectId: "advanced-dashboard-96c8c",
    storageBucket: "advanced-dashboard-96c8c.firebasestorage.app",
    messagingSenderId: "263071777833",
    appId: "1:263071777833:web:82c8547ebbaef4a06ec838",
    measurementId: "G-XJ52J7T64Z"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
