"use client";

import Image from "next/image";

export default function PostDetailsModal({ post, close }: any) {
  if (!post) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white w-[600px] rounded-xl shadow-lg p-6 relative">

        {/* Close */}
        <button
          onClick={close}
          className="absolute top-3 right-3 bg-gray-200 hover:bg-gray-300 rounded-full px-3 py-1"
        >
          ✕
        </button>

        {/* Image */}
        {post.imageURL && (
          <div className="w-full h-72 rounded-lg overflow-hidden mb-4">
            <Image
              src={post.imageURL}
              alt="Post Image"
              width={800}
              height={500}
              className="object-cover w-full h-full"
            />
          </div>
        )}

        {/* Text */}
        <p className="text-gray-800 text-lg leading-relaxed">{post.text}</p>

        {/* Timestamp */}
        <p className="text-gray-500 text-sm mt-3">
          Posted on: {post.timestamp?.toDate?.().toLocaleString() || "Unknown"}
        </p>
      </div>
    </div>
  );
}
