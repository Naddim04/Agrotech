"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

export default function EntrepreneurCard({ user }: any) {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(`/entrepreneur/${user.id}`)}
      className="bg-white border rounded-2xl shadow-md hover:shadow-lg transition p-6 text-center cursor-pointer"
    >
      {/* Profile Photo */}
      <Image
        src={user.profilePhotoURL || "/default-avatar.png"}
        width={120}
        height={120}
        alt={user.userName}
        className="rounded-full object-cover border-4 border-orange-400 shadow-md mx-auto"
      />

      {/* Name */}
      <h3 className="text-xl font-semibold text-gray-800 mt-4">
        {user.userName}
      </h3>

      {/* Address */}
      <p className="text-gray-600 text-sm">
        {user.address || "No address available"}
      </p>

      {/* Short Bio */}
      <p className="text-gray-700 mt-3 text-sm leading-relaxed">
        {user.bio?.slice(0, 70) || "No bio available."}
      </p>
    </div>
  );
}
