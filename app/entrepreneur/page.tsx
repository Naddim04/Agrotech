"use client";

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import EntrepreneurCard from "../components/EntrepreneurCard";
import { useSearchParams } from "next/navigation";

import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function EntrepreneurPage() {
  const [users, setUsers] = useState<any[]>([]);
  const searchParams = useSearchParams();
  const search = searchParams.get("search")?.toLowerCase() || "";

  // Fetch users
  useEffect(() => {
    const load = async () => {
      const snap = await getDocs(collection(db, "users"));
      const arr: any[] = [];

      snap.forEach((d) => arr.push({ id: d.id, ...d.data() }));

      setUsers(arr);
    };

    load();
  }, []);

  // Filtering with search
  const filteredUsers = users.filter((u) => {
    return (
      u.userName?.toLowerCase().includes(search) ||
      u.address?.toLowerCase().includes(search) ||
      u.bio?.toLowerCase().includes(search)
    );
  });

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="px-[144px] py-10">
        <h1 className="text-3xl font-semibold mb-8 text-gray-800">Entrepreneurs</h1>

        <div className="grid grid-cols-3 gap-8">
          {filteredUsers.length > 0 ? (
            filteredUsers.map((u) => <EntrepreneurCard key={u.id} user={u} />)
          ) : (
            <p className="text-gray-600 text-lg">No matching entrepreneurs found.</p>
          )}
        </div>
      </div>
    </div>
  );
}
