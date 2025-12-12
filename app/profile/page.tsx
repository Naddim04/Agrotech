"use client";

import Navbar from "../components/Navbar";
import ProfileHeader from "../components/ProfileHeader";
import ProfileSections from "../components/ProfileSections";

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="max-w-[1440px] mx-auto px-[144px] mt-10 lg:mx-[144px]">
        <div className="flex flex-col gap-10">

          <ProfileHeader />

          {/* NEW DYNAMIC COMPONENT BELOW */}
          <ProfileSections />

        </div>
      </div>
    </div>
  );
}
