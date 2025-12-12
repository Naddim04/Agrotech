"use client";

import Image from "next/image";
import { ShoppingBag } from "lucide-react";

export default function ProductCard({ product, onViewDetails }: any) {
  return (
    <div className="bg-white rounded-[22px] shadow-md border border-gray-200 p-4 hover:shadow-lg transition cursor-pointer">

      {/* IMAGE */}
      <div className="w-full h-44 rounded-xl overflow-hidden">
        <Image
          src={product.imageURL}
          width={500}
          height={350}
          alt={product.name}
          className="object-cover w-full h-full"
        />
      </div>

      {/* RATING */}
      <div className="flex items-center gap-1 mt-3">
        <span className="text-orange-500 text-lg">⭐</span>
        <span className="text-gray-800">4.9/5</span>
      </div>

      {/* NAME */}
      <h3 className="text-lg font-semibold mt-1">{product.name}</h3>

      {/* ADDRESS */}
      <p className="text-gray-600 text-sm">Ashulia, Savar, Dhaka</p>

      {/* DETAILS + CART */}
      <div className="flex justify-between items-center mt-3">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onViewDetails(product);
          }}
          className="text-orange-500 font-medium underline-offset-2 hover:underline"
        >
          View Details
        </button>

        <button className="p-2 bg-orange-100 rounded-lg text-orange-500 hover:bg-orange-200 transition">
          <ShoppingBag size={20} />
        </button>
      </div>
    </div>
  );
}
