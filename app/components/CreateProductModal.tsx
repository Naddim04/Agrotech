"use client";

import { useState } from "react";
import Image from "next/image";
import { db } from "@/lib/firebase";
import { uploadToCloudinary } from "@/lib/cloudinaryUpload";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function CreateProductModal({ user, close, refresh }: any) {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("General");

  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleImageSelect = (file: File | null) => {
    setImage(file);
    if (!file) return;
    setPreview(URL.createObjectURL(file));
  };

  const handleAddProduct = async () => {
    try {
      if (!user) return alert("User not found");

      setLoading(true);

      let imageURL = "";

      if (image) {
        imageURL = await uploadToCloudinary(image, `products/${user.uid}`);
      }

      await addDoc(collection(db, "users", user.uid, "products"), {
        name,
        desc,
        price: Number(price),
        category,
        imageURL,
        createdAt: serverTimestamp(),
      });

      setSuccess(true);

      setTimeout(() => {
        setSuccess(false);
        refresh();
        close();
      }, 1500);

    } catch (err) {
      console.error("Error adding product:", err);
      alert("Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white w-[500px] p-6 rounded-xl shadow-xl relative">

        {success && (
          <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-green-500 text-white px-4 py-1 rounded-md text-sm">
            Product Added Successfully!
          </div>
        )}

        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Add New Product
        </h2>

        {/* PRODUCT NAME */}
        <div className="mb-3">
          <label className="font-medium text-gray-700 text-sm">Product Name</label>
          <input
            className="w-full border p-2 rounded-md mt-1 text-gray-700"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* DESCRIPTION */}
        <div className="mb-3">
          <label className="font-medium text-gray-700 text-sm">Description</label>
          <textarea
            className="w-full border p-2 rounded-md mt-1 text-gray-700 h-24"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
        </div>

        {/* PRICE */}
        <div className="mb-3">
          <label className="font-medium text-gray-700 text-sm">Price (BDT)</label>
          <input
            type="number"
            className="w-full border p-2 rounded-md mt-1 text-gray-700"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>

        {/* CATEGORY */}
        <div className="mb-3">
          <label className="font-medium text-gray-700 text-sm">Category</label>
          <select
            className="w-full border p-2 rounded-md mt-1 text-gray-700"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>General</option>
            <option>Vegetable</option>
            <option>Agriculture Tools</option>
            <option>Seeds</option>
            <option>Fertilizers</option>
            <option>Fruit</option>
            <option>Herbs</option>
            <option>Others</option>
          </select>
        </div>

        {/* IMAGE UPLOAD */}
        <div className="mb-3">
          <label className="font-medium text-gray-700 text-sm">Product Image</label>

          <label
            htmlFor="product-upload"
            className="mt-2 inline-block px-4 py-2 bg-gray-200 rounded-md cursor-pointer hover:bg-gray-300 text-gray-700"
          >
            {image ? "Change Product Image" : "Upload Product Image"}
          </label>

          <input
            id="product-upload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleImageSelect(e.target.files?.[0] || null)}
          />

          {preview && (
            <div className="mt-3">
              <Image
                src={preview}
                alt="Product Preview"
                width={400}
                height={260}
                className="rounded-lg object-cover"
              />
            </div>
          )}
        </div>

        {/* BUTTONS */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={close}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
          >
            Cancel
          </button>

          <button
            onClick={handleAddProduct}
            disabled={loading}
            className="px-6 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 disabled:bg-orange-300"
          >
            {loading ? "Adding..." : "Add Product"}
          </button>
        </div>

      </div>
    </div>
  );
}
