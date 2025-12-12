"use client";

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import ShopTabs from "../components/ShopTabs";
import ShopFilter from "../components/ShopFilter";
import ProductCard from "../components/ProductCard";
import ProductDetailsModal from "../components/ProductDetailsModal";

import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function ShopPage() {
  const [activeTab, setActiveTab] = useState("Buyers");

  // ALL products
  const [products, setProducts] = useState<any[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);

  // FILTERS
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 99999]);

  // Details Modal
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [openDetails, setOpenDetails] = useState(false);

  // Load products
  useEffect(() => {
    const loadProducts = async () => {
      const loaded: any[] = [];

      const usersSnap = await getDocs(collection(db, "users"));
      for (const userDoc of usersSnap.docs) {
        const prodRef = collection(db, "users", userDoc.id, "products");
        const prodSnap = await getDocs(prodRef);

        prodSnap.forEach((prod) => {
          loaded.push({
            id: prod.id,
            userId: userDoc.id,
            ...prod.data(),
          });
        });
      }

      setProducts(loaded);
      setFilteredProducts(loaded);
    };

    loadProducts();
  }, []);

  // Filtering logic
  useEffect(() => {
    let result = products;

    if (selectedCategory) {
      result = result.filter(
        (p) => p.category?.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    setFilteredProducts(result);
  }, [selectedCategory, priceRange, products]);

  return (
    <div className="min-h-screen bg-white">

      {/* NAVBAR */}
      <Navbar />

      <div className="px-[144px] py-10">

        {/* TABS */}
        <ShopTabs activeTab={activeTab} setActiveTab={setActiveTab} />

        <div className="flex mt-8 gap-10">

          {/* FILTER PANEL */}
          <ShopFilter
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
          />

          {/* PRODUCTS */}
          <div className="grid grid-cols-3 gap-8 flex-1">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  onViewDetails={(p: any) => {
                    setSelectedProduct(p);
                    setOpenDetails(true);
                  }}
                />
              ))
            ) : (
              <p className="text-gray-600 mt-10 text-lg">
                No products found for selected filters.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* DETAILS POPUP */}
      {openDetails && (
        <ProductDetailsModal
          product={selectedProduct}
          close={() => setOpenDetails(false)}
        />
      )}
    </div>
  );
}
