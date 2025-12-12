"use client";

import { useState } from "react";
import { auth, db } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";
import { updateProfile } from "firebase/auth";
import { uploadToCloudinary } from "@/lib/cloudinaryUpload";

export default function EditProfileModal({
  userId,
  currentProfile,
  close,
  refresh,
}: any) {
  const [name, setName] = useState(currentProfile?.userName || "");
  const [location, setLocation] = useState(currentProfile?.address || "");
  const [bio, setBio] = useState(currentProfile?.bio || ""); // 🔥 NEW FIELD

  const [profilePhoto, setProfilePhoto] = useState<File | null>(null);
  const [coverPhoto, setCoverPhoto] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const truncate = (filename: string) => {
    if (filename.length <= 18) return filename;
    return filename.slice(0, 15) + "...";
  };

  const handleSave = async () => {
    try {
      setLoading(true);

      let newProfileURL = currentProfile?.profilePhotoURL || "";
      let newCoverURL = currentProfile?.coverPhotoURL || "";

      if (profilePhoto) {
        newProfileURL = await uploadToCloudinary(
          profilePhoto,
          `profilePics/${userId}`
        );
      }

      if (coverPhoto) {
        newCoverURL = await uploadToCloudinary(
          coverPhoto,
          `coverPhotos/${userId}`
        );
      }

      if (auth.currentUser) {
        await updateProfile(auth.currentUser, {
          displayName: name,
          photoURL: newProfileURL,
        });
      }

      // 🔥 Save biography also
      await setDoc(
        doc(db, "users", userId),
        {
          userName: name || "",
          address: location || "",
          bio: bio || "", // <-- NEW BIO FIELD SAVED
          profilePhotoURL: newProfileURL || "",
          coverPhotoURL: newCoverURL || "",
        },
        { merge: true }
      );

      // Show success message
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        refresh();
        close();
      }, 1500);

    } catch (err) {
      console.error("Error saving profile:", err);
      alert("Failed to save profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white w-[450px] rounded-xl p-6 shadow-xl relative">

        {/* SUCCESS MESSAGE */}
        {success && (
          <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-green-500 text-white px-4 py-1 rounded-md text-sm shadow">
            Profile Updated Successfully!
          </div>
        )}

        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          Edit Profile
        </h2>

        {/* Name */}
        <div className="mb-4">
          <label className="text-sm font-semibold text-gray-700">Name</label>
          <input
            className="w-full mt-1 p-2 border rounded-md text-gray-700 placeholder-gray-400"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* Location */}
        <div className="mb-4">
          <label className="text-sm font-semibold text-gray-700">Location</label>
          <input
            className="w-full mt-1 p-2 border rounded-md text-gray-700 placeholder-gray-400"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        {/* 🔥 Biography */}
        <div className="mb-4">
          <label className="text-sm font-semibold text-gray-700">Biography</label>
          <textarea
            className="w-full mt-1 p-2 border rounded-md text-gray-700 placeholder-gray-400 h-24 resize-none"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
        </div>

        {/* Profile Photo */}
        <div className="mb-4">
          <label className="text-sm font-semibold text-gray-700">
            Profile Photo
          </label>

          <label
            htmlFor="profile-upload"
            className="mt-2 inline-block px-4 py-2 bg-gray-200 text-gray-700 rounded-md cursor-pointer hover:bg-gray-300 transition"
          >
            {profilePhoto
              ? `Profile: ${truncate(profilePhoto.name)}`
              : "Upload Profile Photo"}
          </label>

          <input
            id="profile-upload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => setProfilePhoto(e.target.files?.[0] || null)}
          />
        </div>

        {/* Cover Photo */}
        <div className="mb-4">
          <label className="text-sm font-semibold text-gray-700">
            Cover Photo
          </label>

          <label
            htmlFor="cover-upload"
            className="mt-2 inline-block px-4 py-2 bg-gray-200 text-gray-700 rounded-md cursor-pointer hover:bg-gray-300 transition"
          >
            {coverPhoto
              ? `Cover: ${truncate(coverPhoto.name)}`
              : "Upload Cover Photo"}
          </label>

          <input
            id="cover-upload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => setCoverPhoto(e.target.files?.[0] || null)}
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={close}
            className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300 text-gray-700"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            disabled={loading}
            className="px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 disabled:bg-orange-300"
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>

      </div>
    </div>
  );
}
