"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Navbar from "@/app/components/Navbar";
import { db } from "@/lib/firebase";
import {
  doc,
  getDoc,
  collection,
  getDocs,
  query,
  orderBy,
  limit,
} from "firebase/firestore";
import { useParams } from "next/navigation";

import PostDetailsModal from "@/app/components/PostDetailsModal";
import ProductDetailsModal from "@/app/components/ProductDetailsModal";

export default function PublicProfile() {
  const { userId } = useParams();

  const [user, setUser] = useState<any>(null);
  const [recentPosts, setRecentPosts] = useState<any[]>([]);
  const [recentProducts, setRecentProducts] = useState<any[]>([]);

  const [openPost, setOpenPost] = useState<any>(null);
  const [openProduct, setOpenProduct] = useState<any>(null);

  useEffect(() => {
    if (!userId) return;

    const load = async () => {
      const ref = doc(db, "users", userId as string);
      const snap = await getDoc(ref);
      if (snap.exists()) setUser(snap.data());

      // Load up to 4 posts
      const postsRef = collection(db, "users", userId as string, "posts");
      const postsSnap = await getDocs(
        query(postsRef, orderBy("timestamp", "desc"), limit(4))
      );
      setRecentPosts(postsSnap.docs.map((d) => ({ id: d.id, ...d.data() })));

      // Load products
      const prodRef = collection(db, "users", userId as string, "products");
      const prodSnap = await getDocs(prodRef);
      const products = prodSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setRecentProducts(products.slice(0, 4));
    };

    load();
  }, [userId]);

  if (!user)
    return <p className="text-center text-gray-600 mt-20">Loading profile…</p>;

  return (
    <div className="min-h-screen bg-[#F8F6F0]">
      <Navbar />

      <div className="max-w-[1200px] mx-auto mt-8">

        {/* ========================================================= */}
        {/*                  HEADER (DESIGN MATCHED)                  */}
        {/* ========================================================= */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-10">

          {/* Cover Image */}
          <div className="relative w-full h-64">
            <Image
              src={user.coverPhotoURL || "/default-cover.jpg"}
              alt="Cover"
              fill
              className="object-cover"
            />
          </div>

          {/* Content Layer */}
          <div className="relative flex gap-6 px-8 py-6">

            {/* Profile Image */}
            <div className="-mt-20">
              <div className="w-[150px] h-[150px] rounded-full overflow-hidden border-4 border-white shadow-lg">
                <Image
                  src={user.profilePhotoURL || "/default-avatar.png"}
                  alt="Profile"
                  width={150}
                  height={150}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>

            {/* Right Section: Title + Name + Bio */}
            <div className="flex flex-col justify-start mt-2">

              {/* TOP TITLE (same as design) */}
              <h1 className="text-[26px] font-bold text-gray-800">
                Farming Entrepreneurs <br /> & Their Works
              </h1>

              {/* USER NAME */}
              <h2 className="text-2xl font-bold text-gray-900 mt-3">
                {user.userName}
              </h2>

              {/* BIO */}
              <p className="text-gray-700 text-[15px] leading-relaxed mt-2 w-[85%]">
                {user.bio ||
                  "An inspiring entrepreneur contributing to agricultural innovation and farming development."}
              </p>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/*                   RECENT POSTS SECTION                    */}
        {/* ========================================================= */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-10">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Recent Works & Innovations
          </h2>

          <div className="grid grid-cols-4 gap-6">
            {recentPosts.length > 0 ? (
              recentPosts.map((post) => (
                <div
                  key={post.id}
                  onClick={() => setOpenPost(post)}
                  className="cursor-pointer bg-white border rounded-xl shadow-sm hover:shadow-md transition p-3"
                >
                  {post.imageURL && (
                    <div className="w-full h-36 rounded-lg overflow-hidden mb-2">
                      <Image
                        src={post.imageURL}
                        alt="Post"
                        width={300}
                        height={200}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  )}
                  <p className="text-gray-700 text-sm leading-snug">
                    {post.text?.slice(0, 120) || "No description available."}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-gray-600">No recent posts.</p>
            )}
          </div>
        </div>

        {/* ========================================================= */}
        {/*                   PRODUCTS FOR SALE SECTION               */}
        {/* ========================================================= */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-20">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Products for Sale
          </h2>

          <div className="grid grid-cols-4 gap-6">
            {recentProducts.length > 0 ? (
              recentProducts.map((prod) => (
                <div
                  key={prod.id}
                  onClick={() => setOpenProduct(prod)}
                  className="cursor-pointer bg-white border rounded-xl shadow-sm hover:shadow-md transition p-3"
                >
                  <div className="w-full h-36 rounded-lg overflow-hidden mb-2">
                    <Image
                      src={prod.imageURL}
                      alt="Product"
                      width={300}
                      height={200}
                      className="object-cover w-full h-full"
                    />
                  </div>

                  <h3 className="font-semibold text-gray-800">{prod.name}</h3>
                  <p className="text-gray-700 font-medium">৳ {prod.price}</p>
                </div>
              ))
            ) : (
              <p className="text-gray-600">No products available.</p>
            )}
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/*                        MODALS                              */}
      {/* ========================================================= */}
      {openPost && (
        <PostDetailsModal post={openPost} close={() => setOpenPost(null)} />
      )}

      {openProduct && (
        <ProductDetailsModal
          product={openProduct}
          close={() => setOpenProduct(null)}
        />
      )}
    </div>
  );
}
