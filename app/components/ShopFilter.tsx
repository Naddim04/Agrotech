"use client";

export default function ShopFilter({
  selectedCategory,
  setSelectedCategory,
  priceRange,
  setPriceRange
}: any) {
  
  const categories = ["Plant", "Potato", "Tomato", "Mango", "Pumpkin"];

  return (
    <div className="w-[230px] bg-white rounded-2xl shadow-md p-6 border border-gray-200">

      {/* CATEGORY FILTER */}
      <h3 className="text-xl font-semibold mb-4">Categories</h3>

      {categories.map((cat) => (
        <p
          key={cat}
          onClick={() =>
            setSelectedCategory(selectedCategory === cat ? null : cat)
          }
          className={`mb-2 cursor-pointer text-gray-700 hover:text-orange-500 transition 
            ${
              selectedCategory === cat ? "text-orange-500 font-semibold" : ""
            }`}
        >
          {cat}
        </p>
      ))}

      {/* PRICE FILTER */}
      <h3 className="text-xl font-semibold mt-6 mb-3">Price Range</h3>

      <div className="flex items-center gap-2 text-gray-700 mb-2">
        <input
          type="number"
          className="w-20 border p-1 rounded"
          value={priceRange[0]}
          onChange={(e) =>
            setPriceRange([Number(e.target.value), priceRange[1]])
          }
        />
        <span>-</span>
        <input
          type="number"
          className="w-20 border p-1 rounded"
          value={priceRange[1]}
          onChange={(e) =>
            setPriceRange([priceRange[0], Number(e.target.value)])
          }
        />
      </div>

      <p className="text-sm text-gray-500">
        Showing: {priceRange[0]} BDT - {priceRange[1]} BDT
      </p>
    </div>
  );
}
