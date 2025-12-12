"use client";

import Image from "next/image";
import { ArrowUp, ArrowDown } from "lucide-react";

export default function MarketView() {
  return (
    <div className="w-full mt-10 select-none">

      {/* Header */}
      <div className="flex items-center justify-between px-2 mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Market View</h2>
        <a href="#" className="text-sm underline text-gray-700 hover:text-[#EC8620]">
          See More
        </a>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-2 gap-4">

        {/* ================= MAIN LARGE CARD ================= */}
        <div className="bg-white shadow rounded-2xl p-4 flex justify-between items-center">
          <div>
            <p className="text-lg font-semibold text-gray-900">Onions</p>

            {/* Up / Down arrows */}
            <div className="flex items-center gap-1 mt-1 text-gray-600">
              <ArrowUp size={16} className="text-[#EC8620]" />
              <ArrowDown size={16} />
            </div>

            {/* Price */}
            <p className="text-[#EC8620] font-bold mt-3">20.00</p>
            <p className="text-sm text-gray-600 mt-1">Ashulia, Savar</p>
          </div>

          <Image
            src="/onion.png"
            alt="Onions"
            width={90}
            height={110}
            className="rounded-xl object-cover"
          />
        </div>

        {/* ================= SMALL CARD: POTATO ================= */}
        <div className="bg-white shadow rounded-2xl p-4 flex justify-between items-center">
          <div>
            <p className="text-lg font-semibold text-gray-900">Potato</p>

            <div className="flex items-center gap-1 mt-1">
              <ArrowUp size={16} className="text-[#EC8620]" />
              <ArrowDown size={16} className="text-gray-500" />
            </div>

            <p className="text-[#EC8620] font-bold mt-3">5.00</p>
          </div>

          <Image
            src="/potato.png"
            alt="Potato"
            width={70}
            height={70}
            className="rounded-xl object-cover"
          />
        </div>

        {/* ================= SMALL CARD: TOMATO ================= */}
        <div className="bg-white shadow rounded-2xl p-4 flex justify-between items-center">
          <div>
            <p className="text-lg font-semibold text-gray-900">Tomato</p>

            <div className="flex items-center gap-1 mt-1">
              <ArrowUp size={16} className="text-[#EC8620]" />
              <ArrowDown size={16} className="text-gray-500" />
            </div>

            <p className="text-[#EC8620] font-bold mt-3">10.00</p>
          </div>

          <Image
            src="/tomato.png"
            alt="Tomato"
            width={70}
            height={70}
            className="rounded-xl object-cover"
          />
        </div>

        {/* ================= SMALL CARD: GINGER ================= */}
        <div className="bg-white shadow rounded-2xl p-4 flex justify-between items-center">
          <div>
            <p className="text-lg font-semibold text-gray-900">Ginger</p>

            <div className="flex items-center gap-1 mt-1">
              <ArrowUp size={16} className="text-[#EC8620]" />
              <ArrowDown size={16} className="text-gray-500" />
            </div>

            <p className="text-[#EC8620] font-bold mt-3">5.00</p>
          </div>

          <Image
            src="/ginger.png"
            alt="Ginger"
            width={70}
            height={70}
            className="rounded-xl object-cover"
          />
        </div>

        {/* ================= SMALL CARD: WHEAT ================= */}
        <div className="bg-white shadow rounded-2xl p-4 flex justify-between items-center">
          <div>
            <p className="text-lg font-semibold text-gray-900">Wheat</p>

            <div className="flex items-center gap-1 mt-1">
              <ArrowUp size={16} className="text-[#EC8620]" />
              <ArrowDown size={16} className="text-gray-500" />
            </div>

            <p className="text-[#EC8620] font-bold mt-3">10.00</p>
          </div>

          <Image
            src="/wheat.png"
            alt="Wheat"
            width={70}
            height={70}
            className="rounded-xl object-cover"
          />
        </div>

        {/* ================= LARGE RIGHT CARD: RICE ================= */}
        <div className="bg-white shadow rounded-2xl p-4 flex justify-between items-center">
          <div>
            <p className="text-lg font-semibold text-gray-900">Rice</p>

            <div className="flex items-center gap-1 mt-1">
              <ArrowUp size={16} className="text-[#EC8620]" />
              <ArrowDown size={16} className="text-gray-500" />
            </div>

            <p className="text-[#EC8620] font-bold mt-3">7.00</p>
            <p className="text-sm text-gray-600 mt-1">Ashulia, Savar</p>
          </div>

          <Image
            src="/rice.png"
            alt="Rice"
            width={90}
            height={110}
            className="rounded-xl object-cover"
          />
        </div>

      </div>
    </div>
  );
}
