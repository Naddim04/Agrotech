// lib/firebase.ts

import { initializeApp, getApps, getApp } from "firebase/app";
import {
  getAuth,
  setPersistence,
  browserLocalPersistence,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// --- FIREBASE CONFIG ---
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// --- INITIALIZE APP SAFELY ---
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// --- AUTH ---
export const auth = getAuth(app);

// Persistent login across refresh
setPersistence(auth, browserLocalPersistence).catch((err) =>
  console.warn("Auth persistence error:", err)
);

// --- FIRESTORE ---
export const db = getFirestore(app);

// --- STORAGE (FOR PROFILE + COVER IMAGES) ---
export const storage = getStorage(app);
