"use client";

import Image from "next/image";
import { useState } from "react";
import { scanPlant } from "@/lib/scanPlant";

export default function CategoriesSection() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const categories = [
    { name: "Plant", img: "/cat-plant.png" },
    { name: "Potato", img: "/cat-potato.png" },
    { name: "Tomato", img: "/cat-tomato.png" },
    { name: "Mango", img: "/cat-mango.png" },
    { name: "Pumpkin", img: "/cat-pumpkin.png" },
  ];

  function formatDiseaseName(label: string) {
    if (!label) return "Unknown";
    return label.replace(/___/g, " ").replace(/_/g, " ");
  }

  /** ⭐ MAIN FIX: Accept new scanPlant() output format but keep UI unchanged */
  async function handleUpload(e: any) {
    const file = e.target.files?.[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));
    setLoading(true);
    setResult(null);

    try {
      const prediction = await scanPlant(file);

      console.log("Prediction:", prediction);

      // ⭐ UPDATED: Convert new object → old array format
      const converted = [
        {
          label: prediction.label,
          score: prediction.confidence, // rename
        },
      ];

      setResult(converted);
    } catch (err) {
      console.error("SCAN ERROR:", err);
      setResult([{ label: "Scan failed", score: 0 }]);
    }

    setLoading(false);
  }

  return (
    <div className="w-full mt-10 select-none">

      {/* Header */}
      <div className="flex items-center justify-between px-2 mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Categories</h2>
        <a className="text-sm underline text-gray-700 hover:text-[#EC8620]" href="#">
          Add More
        </a>
      </div>

      {/* Scrollable Categories */}
      <div className="flex items-center gap-4 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((cat, index) => (
          <div
            key={index}
            className="bg-white shadow rounded-xl p-2 w-[85px] flex-shrink-0 text-center"
          >
            <Image
              src={cat.img}
              alt={cat.name}
              width={70}
              height={70}
              className="rounded-lg object-cover mx-auto"
            />
            <p className="text-sm text-gray-700 mt-1">{cat.name}</p>
          </div>
        ))}

        <div className="w-3 h-14 bg-gradient-to-r from-transparent to-white flex-shrink-0"></div>
      </div>

      {/* SCAN SECTION */}
      <div className="mt-6 relative">
        <Image
          src="/scan-bg.png"
          alt="Scan Plant"
          width={900}
          height={400}
          className="rounded-2xl w-full object-cover shadow"
        />

        <label
          htmlFor="scanInput"
          className="absolute left-1/2 bottom-6 -translate-x-1/2 px-6 py-2 
          bg-[#EC8620] text-white font-semibold rounded-full shadow-md 
          hover:bg-[#d9761d] cursor-pointer transition"
        >
          {loading ? "Scanning..." : "Scan Plant"}
        </label>

        <input
          id="scanInput"
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={handleUpload}
        />
      </div>

      {/* IMAGE PREVIEW */}
      {preview && (
        <div className="mt-4">
          <h3 className="text-md font-semibold text-gray-700 mb-2">Preview:</h3>
          <img
            src={preview}
            className="w-full rounded-xl shadow"
            alt="Plant Preview"
          />
        </div>
      )}

      {/* INFERENCE RESULT */}
      {!loading && result && (
        <div className="bg-white mt-4 p-4 rounded-xl shadow text-gray-800">
          <h3 className="text-xl font-semibold mb-2">Plant Analysis</h3>

          {result?.[0] ? (
            <>
              <p className="mb-1">
                <strong>Disease / Label:</strong>{" "}
                {formatDiseaseName(result[0].label)}
              </p>

              <p>
                <strong>Confidence:</strong>{" "}
                {(result[0].score * 100).toFixed(2)}%
              </p>
            </>
          ) : (
            <p>No disease detected or unclear image.</p>
          )}
        </div>
      )}
    </div>
  );
}
