"use client";

import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "./firebase";

export async function getUserProfile() {
  const user = auth.currentUser;
  if (!user) return null;

  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);

  return snap.exists() ? snap.data() : null;
}
