"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import EditProfileModal from "./EditProfileModal";
import CreatePostModal from "./CreatePostModal";
import CreateProductModal from "./CreateProductModal";

export default function ProfileHeader() {
  const [user, setUser] = useState<any>(null);

  const [userName, setUserName] = useState("User Name");
  const [photoURL, setPhotoURL] = useState<string | null>(null);

  const [address, setAddress] = useState("Your Address");
  const [coverPhotoURL, setCoverPhotoURL] = useState<string | null>(null);
  const [bio, setBio] = useState("");

  const [openEdit, setOpenEdit] = useState(false);
  const [openPostModal, setOpenPostModal] = useState(false);
  const [openProductModal, setOpenProductModal] = useState(false);

  // Load user data on login
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);

        setUserName(currentUser.displayName || "User Name");
        setPhotoURL(currentUser.photoURL || null);

        const ref = doc(db, "users", currentUser.uid);
        const snap = await getDoc(ref);

        if (snap.exists()) {
          const data = snap.data();

          setAddress(data.address ?? "Your Address");
          setCoverPhotoURL(data.coverPhotoURL ?? null);
          setBio(data.bio ?? "");
        }
      }
    });

    return () => unsub();
  }, []);

  return (
    <div className="flex justify-center w-full mt-10">
      <div className="w-full max-w-[1180px] bg-white rounded-xl shadow-md overflow-hidden">

        {/* COVER PHOTO */}
        <div className="relative h-64 w-full">
          <Image
            src={
              typeof coverPhotoURL === "string" && coverPhotoURL.length > 5
                ? coverPhotoURL
                : "/default-cover.jpg"
            }
            alt="Cover Photo"
            fill
            className="object-cover"
          />
        </div>

        {/* BODY */}
        <div className="px-8 pb-6 relative">

          {/* PROFILE IMAGE */}
          <div className="flex justify-center">
            <div className="relative -mt-20">
              <Image
                src={photoURL || "/default-avatar.png"}
                alt="Profile"
                width={170}
                height={170}
                className="rounded-full border-4 border-white shadow-xl object-cover"
              />
              <span className="absolute bottom-4 right-4 w-6 h-6 rounded-full bg-green-500 border-2 border-white"></span>
            </div>
          </div>

          {/* NAME + ADDRESS */}
          <div className="text-center mt-4">
            <h2 className="text-3xl font-semibold">{userName}</h2>
            <p className="text-gray-600 text-lg">{address}</p>
          </div>

          {/* TABS */}
          <div className="flex justify-center gap-6 mt-6 border-b pb-4">

            {/* ABOUT */}
            <button className="px-5 py-2 bg-orange-400 text-white rounded-md font-medium text-lg">
              About
            </button>

            {/* POSTS → OPEN POST MODAL */}
            <button
              onClick={() => setOpenPostModal(true)}
              className="px-5 py-2 bg-orange-400 text-white rounded-md font-medium text-lg"
            >
              Posts
            </button>

            {/* ADD PRODUCT → OPEN PRODUCT MODAL */}
            <button
              onClick={() => setOpenProductModal(true)}
              className="px-5 py-2 bg-orange-400 text-white rounded-md font-medium text-lg"
            >
              + Add Product
            </button>

            {/* FRIENDS */}
            <button className="px-5 py-2 bg-orange-400 text-white rounded-md font-medium text-lg">
              Friends
            </button>
          </div>

          {/* EDIT PROFILE BUTTON */}
          <div className="flex justify-end mt-4">
            <button
              onClick={() => setOpenEdit(true)}
              className="px-6 py-2 bg-orange-500 text-white rounded-md shadow hover:bg-orange-600 transition"
            >
              Edit Profile
            </button>
          </div>

          {/* EDIT PROFILE MODAL */}
          {openEdit && user && (
            <EditProfileModal
              userId={user.uid}
              currentProfile={{
                userName,
                address,
                bio,
                profilePhotoURL: photoURL,
                coverPhotoURL,
              }}
              close={() => setOpenEdit(false)}
              refresh={() => window.location.reload()}
            />
          )}

          {/* CREATE POST MODAL */}
          {openPostModal && user && (
            <CreatePostModal
              user={user}
              close={() => setOpenPostModal(false)}
              refresh={() => window.location.reload()}
            />
          )}

          {/* CREATE PRODUCT MODAL */}
          {openProductModal && user && (
            <CreateProductModal
              user={user}
              close={() => setOpenProductModal(false)}
              refresh={() => window.location.reload()}
            />
          )}

        </div>
      </div>
    </div>
  );
}
