"use client";

import Image from "next/image";

export default function ProductDetailsModal({ product, close }: any) {
  if (!product) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-[999]">
      <div className="bg-white w-[550px] rounded-2xl shadow-xl p-6 relative">

        {/* Close Button */}
        <button
          onClick={close}
          className="absolute top-3 right-3 text-gray-600 hover:text-black text-xl"
        >
          ✕
        </button>

        {/* Image */}
        <div className="w-full h-60 rounded-xl overflow-hidden mb-5">
          <Image
            src={product.imageURL}
            width={700}
            height={500}
            alt="Product"
            className="object-cover w-full h-full"
          />
        </div>

        {/* Title */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
          {product.name}
        </h2>

        {/* Category */}
        <p className="text-gray-600 mb-2">
          <span className="font-semibold">Category:</span> {product.category}
        </p>

        {/* Price */}
        <p className="text-gray-900 font-semibold mb-3">
          Price: {product.price} BDT
        </p>

        {/* Description */}
        <p className="text-gray-700 leading-relaxed mb-4">
          {product.desc || "No description provided."}
        </p>

        {/* Address */}
        <p className="text-gray-600 text-sm">
          <span className="font-semibold">Seller Location:</span> Ashulia, Savar, Dhaka
        </p>
      </div>
    </div>
  );
}
