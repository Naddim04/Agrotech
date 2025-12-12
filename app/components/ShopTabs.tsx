export default function ShopTabs({ activeTab, setActiveTab }: any) {
  const tabs = ["Buyers", "Sellers", "My Listing"];

  return (
    <div className="flex gap-4">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`px-10 py-3 rounded-full text-lg font-semibold transition 
            ${
              activeTab === tab
                ? "bg-orange-400 text-white shadow"
                : "bg-gray-200 text-gray-700"
            }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
