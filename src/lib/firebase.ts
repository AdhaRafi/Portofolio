import { initializeApp, getApps, getApp } from "firebase/app";
import { getDatabase, Database } from "firebase/database";

export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyDgKukalNyaze2DuvseEvdtLssJ26cIXQI",
  authDomain: "portofoliorafi-e36ca.firebaseapp.com",
  databaseURL: "https://portofoliorafi-e36ca-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "portofoliorafi-e36ca",
  storageBucket: "portofoliorafi-e36ca.firebasestorage.app",
  messagingSenderId: "762905359847",
  appId: "1:762905359847:web:d7d65f4ec7a932348bf942",
  measurementId: "G-TKM46KHW3H"
};

let db: Database | null = null;

export function getFirebaseDb(): Database | null {
  if (typeof window === "undefined") return null;
  try {
    const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    if (!db) {
      db = getDatabase(app);
    }
    return db;
  } catch (error) {
    console.warn("Firebase initialization warning (falling back to localStorage):", error);
    return null;
  }
}
