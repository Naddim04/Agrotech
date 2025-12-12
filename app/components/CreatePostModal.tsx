"use client";

import { useState } from "react";
import { db } from "@/lib/firebase";
import { doc, collection, addDoc, serverTimestamp } from "firebase/firestore";
import Image from "next/image";
import { uploadToCloudinary } from "@/lib/cloudinaryUpload";

export default function CreatePostModal({ user, close, refresh }: any) {
  const [text, setText] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handlePost = async () => {
    try {
      setLoading(true);

      let imageURL = "";

      // Upload image to Cloudinary (if selected)
      if (image) {
        imageURL = await uploadToCloudinary(
          image,
          `posts/${user.uid}`
        );
      }

      // Save post to Firestore
      const postRef = collection(db, "users", user.uid, "posts");
      await addDoc(postRef, {
        text,
        imageURL,
        timestamp: serverTimestamp(),
      });

      // Show success message
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        refresh();
        close();
      }, 1500);

    } catch (err) {
      console.error("Error creating post:", err);
      alert("Failed to create post.");
    } finally {
      setLoading(false);
    }
  };

  const handleImageSelect = (file: File | null) => {
    setImage(file);
    if (!file) return;
    setPreview(URL.createObjectURL(file));
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white w-[480px] rounded-xl p-6 shadow-xl relative">

        {/* SUCCESS MESSAGE */}
        {success && (
          <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-green-500 text-white px-4 py-1 rounded-md text-sm shadow">
            Post Created Successfully!
          </div>
        )}

        <h2 className="text-xl font-semibold text-gray-800 mb-4">Create Post</h2>

        {/* Text Input */}
        <textarea
          className="w-full border rounded-lg p-3 text-gray-700 h-28 resize-none"
          placeholder="What's on your mind?"
          value={text}
          onChange={e => setText(e.target.value)}
        />

        {/* Image Preview */}
        {preview && (
          <div className="mt-3">
            <Image
              src={preview}
              alt="Preview"
              width={400}
              height={250}
              className="rounded-lg object-cover"
            />
          </div>
        )}

        {/* Upload Button */}
        <div className="mt-4">
          <label
            htmlFor="post-image-upload"
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md cursor-pointer hover:bg-gray-300 inline-block"
          >
            {image ? "Change Image" : "Add Image"}
          </label>

          <input
            id="post-image-upload"
            type="file"
            className="hidden"
            accept="image/*"
            onChange={(e) => handleImageSelect(e.target.files?.[0] || null)}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={close}
            className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300 text-gray-700"
          >
            Cancel
          </button>

          <button
            onClick={handlePost}
            disabled={loading || text.trim() === ""}
            className="px-6 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 disabled:bg-orange-300"
          >
            {loading ? "Posting..." : "Post"}
          </button>
        </div>

      </div>
    </div>
  );
}
