"use client";

import Image from "next/image";

export default function AgriServicesArticles() {
  const services = [
    { name: "Soil Test", img: "/service-soil.png" },
    { name: "Farm Labour", img: "/service-labour.png" },
    { name: "Advisory", img: "/service-advisory.png" },
  ];

  const articles = [
    { name: "Article tittle 01", img: "/art-01.png" },
    { name: "Article tittle 02", img: "/art-02.png" },
    { name: "Article tittle 03", img: "/art-03.png" },
  ];

  return (
    <div className="w-full mt-10 select-none">

      {/* ==================== AGRI SERVICES ==================== */}
      <div className="flex items-center justify-between px-2 mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Agri Services</h2>
        <a className="text-sm underline text-gray-700 hover:text-[#EC8620]" href="#">
          See More
        </a>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        {services.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow rounded-2xl p-2 pt-3 text-center"
          >
            <Image
              src={item.img}
              alt={item.name}
              width={300}
              height={180}
              className="rounded-xl w-full h-[110px] object-cover"
            />

            <p className="text-gray-800 font-medium text-sm mt-2">{item.name}</p>
          </div>
        ))}
      </div>

      {/* ==================== AGRI ARTICLES ==================== */}
      <div className="flex items-center justify-between px-2 mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Agri Articles</h2>
        <a className="text-sm underline text-gray-700 hover:text-[#EC8620]" href="#">
          See More
        </a>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-3 gap-4">
        {articles.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow rounded-2xl p-2 pt-3 text-center"
          >
            <Image
              src={item.img}
              alt={item.name}
              width={300}
              height={180}
              className="rounded-xl w-full h-[110px] object-cover"
            />

            <p className="text-gray-800 font-medium text-sm mt-2">{item.name}</p>
          </div>
        ))}
      </div>

    </div>
  );
}
