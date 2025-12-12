"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Calendar, Mail, MoreHorizontal } from "lucide-react";
import { auth, db } from "@/lib/firebase";
import {
  doc,
  getDoc,
  collection,
  getDocs,
  query,
  orderBy,
  limit,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

export default function ProfileSections() {
  const [userData, setUserData] = useState<any>(null);
  const [recentPosts, setRecentPosts] = useState<any[]>([]);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserId(user.uid);
        loadProfile(user.uid);
      }
    });

    return () => unsub();
  }, []);

  const loadProfile = async (uid: string) => {
    // Load user document
    const ref = doc(db, "users", uid);
    const snap = await getDoc(ref);

    if (snap.exists()) {
      setUserData(snap.data());
    }

    // Load recent activity
    const postRef = collection(db, "users", uid, "posts");
    const postQuery = query(postRef, orderBy("timestamp", "desc"), limit(2));
    const postSnap = await getDocs(postQuery);

    setRecentPosts(postSnap.docs.map((d) => d.data()));
  };

  if (!userId) return null; // prevent flicker before data loads

  return (
    <div className="w-full flex justify-center mt-6 pb-10">
      <div className="grid grid-cols-2 gap-6 max-w-[1180px] w-full">

        {/* -------------------- ABOUT CARD -------------------- */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm w-full">
          <h2 className="text-xl font-semibold mb-3">About</h2>

          {/* 🔥 BIO IS NOW GUARANTEED TO LOAD */}
          <p className="text-gray-700 leading-relaxed whitespace-pre-line">
            {userData?.bio || "No biography added yet."}
          </p>

          <div className="flex items-center gap-2 mt-4 text-gray-700">
            <Calendar size={18} className="text-orange-500" />
            <span>
              Member since{" "}
              {auth.currentUser?.metadata?.creationTime
                ? new Date(auth.currentUser.metadata.creationTime).getFullYear()
                : "—"}
            </span>
          </div>

          <h3 className="mt-4 font-semibold text-gray-800">Contact Info</h3>

          <div className="flex items-center gap-2 mt-2 text-gray-700">
            <Mail size={18} className="text-orange-500" />
            <span>{auth.currentUser?.email || "No email available"}</span>
          </div>
        </div>

        {/* -------------------- RECENT ACTIVITY CARD -------------------- */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm w-full">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Recent Activity</h2>
            <MoreHorizontal size={22} className="text-gray-600 cursor-pointer" />
          </div>

          {recentPosts.length === 0 ? (
            <p className="text-gray-500 mt-4">No recent activity yet.</p>
          ) : (
            recentPosts.map((post, index) => (
              <div key={index}>
                <div className="flex gap-3 mt-4">
                  <div className="relative">
                    <Image
                      src={auth.currentUser?.photoURL || "/default-avatar.png"}
                      width={45}
                      height={45}
                      alt="User"
                      className="rounded-full object-cover"
                    />
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
                  </div>

                  <div>
                    <p className="font-medium">{userData?.userName}</p>
                    <p className="text-gray-500 text-sm">Posted recently</p>
                    <p className="text-gray-700 mt-1">{post.text}</p>
                  </div>
                </div>

                {index !== recentPosts.length - 1 && (
                  <div className="mt-4 border-b border-gray-200"></div>
                )}
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
