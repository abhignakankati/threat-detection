import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getFunctions } from "firebase/functions";
import { getStorage } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
    apiKey: "AIzaSyAchXl19VgkUD1sdFXzPbixivXJZGSIQpI",
    authDomain: "threat-detection-dbd77.firebaseapp.com",
    projectId: "threat-detection-dbd77",
    storageBucket: "threat-detection-dbd77.firebasestorage.app",
    messagingSenderId: "425466573956",
    appId: "1:425466573956:web:3a234c1c8bfad99a807ed1",
    measurementId: "G-ML8CSRVZFF"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const functions = getFunctions(app);
export const storage = getStorage(app);
export const analytics = getAnalytics(app);

export default app;
