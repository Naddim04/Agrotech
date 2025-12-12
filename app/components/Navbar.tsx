"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, User } from "lucide-react";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";

export default function Navbar() {
  const pathname = usePathname();

  const [activeLang, setActiveLang] = useState("EN");

  // Firebase user info
  const [userName, setUserName] = useState("User Name");
  const [photoURL, setPhotoURL] = useState<string | null>(null);

  // Fetch Firebase User Info
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserName(user.displayName || "User Name");
        setPhotoURL(user.photoURL || null);
      }
    });
    return () => unsub();
  }, []);

  const tabs = [
    { name: "Home", path: "/home" },
    { name: "Entrepreneur", path: "/entrepreneur" },
    { name: "Shop", path: "/shop" },
    { name: "Profile", path: "/profile" },
  ];

  return (
    <div className="w-full bg-white">
      <div className="lg:mx-[144px]">

        {/* TOP NAVBAR */}
        <div className="w-full flex items-center justify-between px-6 py-3 border-b">

          {/* Avatar + Greeting */}
          <div className="flex items-center gap-3">

            {/* Profile Image (Lucide fallback) */}
            {photoURL ? (
              <Image
                src={photoURL}
                width={48}
                height={48}
                alt="User"
                className="rounded-full"
              />
            ) : (
              <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                <User size={26} className="text-gray-600" />
              </div>
            )}

            {/* Greeting Text */}
            <div className="leading-tight">
              <p className="text-[#EC8620] text-sm">Hello</p>
              <p className="text-gray-800 font-semibold">{userName}</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="w-[40%]">
            <div className="flex items-center bg-white shadow-md rounded-xl px-3 py-2">
              <Search className="text-[#EC8620]" size={18} />
              <input
                type="text"
                placeholder="Search"
                className="ml-2 w-full outline-none text-gray-700 placeholder-gray-400"
              />
            </div>
          </div>

          {/* Language Switch */}
          <div className="flex items-center bg-[#EC8620] rounded-full overflow-hidden">
            <button
              onClick={() => setActiveLang("BN")}
              className={`px-3 py-1 text-sm font-semibold ${
                activeLang === "BN" ? "bg-white text-black" : "text-white"
              }`}
            >
              BN
            </button>

            <button
              onClick={() => setActiveLang("EN")}
              className={`px-3 py-1 text-sm font-semibold ${
                activeLang === "EN" ? "bg-white text-black" : "text-white"
              }`}
            >
              EN
            </button>
          </div>
        </div>

        {/* BOTTOM NAVIGATION */}
        <div className="flex justify-center gap-10 py-2 text-gray-800 font-medium">
          {tabs.map((tab) => (
            <Link
              key={tab.name}
              href={tab.path}
              className="relative pb-1 hover:text-[#EC8620] transition"
            >
              {tab.name}

              {/* Active Underline */}
              {pathname === tab.path && (
                <span className="absolute left-0 right-0 mx-auto bottom-0 w-6 h-[3px] bg-[#EC8620] rounded-full"></span>
              )}
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}
