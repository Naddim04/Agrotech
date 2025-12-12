"use client";

import Navbar from "../components/Navbar";
import WeatherCard from "../components/WeatherCard";
import MarketView from "../components/MarketView";
import ScanPlant from "../components/ScanPlant";
import CategoriesSection from "../components/CategoriesSection";
import AgriServicesArticles from "../components/AgriServicesArticles";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F5F5F5]">

      {/* NAVBAR */}
      <Navbar />

      {/* PAGE CONTAINER WITH SAME DESKTOP MARGIN */}
      <div className="lg:mx-[144px] mt-6">

        {/* ======== TOP ROW (Weather LEFT, Categories RIGHT) ======== */}
        <div className="grid grid-cols-2 gap-8">
          <div>
            <WeatherCard />
          </div>

          <div>
            <CategoriesSection />
          </div>
        </div>

        {/* ======== MIDDLE ROW (Market LEFT, Services+Articles RIGHT) ======== */}
        <div className="grid grid-cols-2 gap-8 mt-8">

          {/* LEFT: Market View */}
          <div>
            <MarketView />
          </div>

          {/* RIGHT: Agri Services + Articles */}
          <div>
            <AgriServicesArticles />
          </div>
        </div>

      </div>
    </div>
  );
}
