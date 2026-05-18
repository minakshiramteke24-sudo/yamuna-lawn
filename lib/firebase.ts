// lib/firebase.ts
// TypeScript port of legacy firebase.js — initializes Firebase and exports helpers

import { initializeApp, getApps } from "firebase/app";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";

const firebaseConfig = {
  apiKey:            process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
  authDomain:        process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN!,
  projectId:         process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
  storageBucket:     process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET!,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID!,
  appId:             process.env.NEXT_PUBLIC_FIREBASE_APP_ID!,
  measurementId:     process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

// Prevent duplicate app initialization in Next.js hot reload
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const db  = getFirestore(app);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export interface ConsultationData {
  name:      string;
  email:     string;
  phone:     string;
  venue:     string;
  date:      string;
  guests:    number;
  message?:  string;
  estimate?: string;
}

export async function addConsultation(data: ConsultationData): Promise<void> {
  await addDoc(collection(db, "consultations"), {
    ...data,
    createdAt: serverTimestamp(),
  });
}

export { db, auth, googleProvider, signInWithPopup, signOut, onAuthStateChanged };

