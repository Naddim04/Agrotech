"use client";

import { useState } from "react";
import { scanPlant } from "@/lib/scanPlant";

export default function ScanPlant() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  async function handleUpload(e: any) {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    const res = await scanPlant(file);
    setResult(res);
    setLoading(false);
  }

  return (
    <div className="mt-6 relative">
      {/* Background image */}
      <img
        src="/scan-bg.jpg"
        className="rounded-2xl w-full object-cover shadow"
      />

      {/* Scan Button */}
      <label
        htmlFor="scanInput"
        className="absolute left-1/2 bottom-6 -translate-x-1/2 
        px-6 py-2 bg-[#EC8620] cursor-pointer text-white font-semibold 
        rounded-full shadow-md hover:bg-[#d9761d] transition"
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

      {/* Scan Result */}
      {result && (
        <div className="bg-white mt-4 p-4 rounded-xl shadow text-gray-800">
          <h3 className="text-xl font-semibold mb-2">Analysis Result</h3>
          {result?.[0] ? (
            <>
              <p><strong>Prediction:</strong> {result[0].label}</p>
              <p><strong>Confidence:</strong> {(result[0].score * 100).toFixed(2)}%</p>
            </>
          ) : (
            <p>No disease detected.</p>
          )}
        </div>
      )}
    </div>
  );
}
