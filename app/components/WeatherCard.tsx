"use client";

import { useEffect, useState } from "react";
import {
  Sun,
  CloudSun,
  Cloud,
  CloudRain,
  CloudLightning,
} from "lucide-react";
import { getCurrentWeather, getForecast } from "@/lib/getWeather";

export default function WeatherCard() {
  const [today, setToday] = useState<any>(null);
  const [days, setDays] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const lat = 23.8759; // Ashulia
  const lon = 90.2625;

  const iconMap: any = {
    "01d": <Sun size={44} color="#FDB813" />,
    "02d": <CloudSun size={44} color="#FDB813" />,
    "03d": <Cloud size={44} color="#FDB813" />,
    "04d": <Cloud size={44} color="#FDB813" />,
    "09d": <CloudRain size={44} color="#FDB813" />,
    "10d": <CloudRain size={44} color="#FDB813" />,
    "11d": <CloudLightning size={44} color="#FDB813" />,
  };

  useEffect(() => {
    async function loadWeather() {
      const current = await getCurrentWeather(lat, lon);
      const forecast = await getForecast(lat, lon);

      if (current) {
        setToday({
          temp: Math.round(current.main.temp),
          max: Math.round(current.main.temp_max),
          min: Math.round(current.main.temp_min),
          condition: current.weather[0].main,
          icon: current.weather[0].icon,
        });
      }

      if (forecast) {
        const daily: any = {};

        forecast.list.forEach((item: any) => {
          const date = new Date(item.dt * 1000).toLocaleDateString("en-US", {
            weekday: "short",
          });
          if (!daily[date]) {
            daily[date] = [];
          }
          daily[date].push(item);
        });

        const next3 = Object.entries(daily)
          .slice(1, 4) // Skip today, take next 3
          .map(([day, items]: any) => {
            const temps = items.map((i: any) => i.main.temp);
            const icons = items[0].weather[0].icon;
            return {
              day,
              temp: Math.round(
                temps.reduce((a: number, b: number) => a + b, 0) / temps.length
              ),
              icon: icons,
            };
          });

        setDays(next3);
      }

      setLoading(false);
    }

    loadWeather();
  }, []);

  if (loading) return <p className="text-gray-600">Loading weather...</p>;
  if (!today) return <p className="text-red-500">Weather unavailable</p>;

  return (
    <section className="w-full">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-4 px-1">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">
          Weather Updates
        </h2>
        <a className="text-sm underline text-gray-700" href="#">
          See More
        </a>
      </div>

      {/* MAIN CARD */}
      <div
        className="rounded-[20px] p-6"
        style={{
          background: "linear-gradient(180deg,#fff9f2 0%, #fff3e9 70%)",
          boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
        }}
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <p className="text-2xl font-semibold text-gray-900">Ashulia, Savar</p>
            <p className="text-sm text-gray-600 mt-1">Today</p>

            <div className="mt-6 text-sm text-gray-700 space-y-2">
              <div className="flex gap-3">
                <span className="w-14">Max.</span>
                <span className="font-medium">{today.max}°C</span>
              </div>
              <div className="flex gap-3">
                <span className="w-14">Min.</span>
                <span className="font-medium">{today.min}°C</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center">
            {iconMap[today.icon] || <Sun size={90} color="#FDB813" />}
            <p className="text-sm text-gray-600 mt-2">{today.condition}</p>
            <p className="text-4xl font-bold text-gray-900 mt-1">{today.temp}°C</p>
          </div>
        </div>
      </div>

      {/* SMALL CARDS */}
      <div className="grid grid-cols-3 gap-4 mt-5">
        {days.map((d, i) => (
          <div key={i} className="flex flex-col items-center">
            <div
              className="w-full rounded-[18px] py-5 flex flex-col items-center"
              style={{
                background: "linear-gradient(180deg,#fff9f2 0%, #fff5ea 70%)",
                boxShadow: "0 4px 14px rgba(0,0,0,0.05)",
              }}
            >
              {iconMap[d.icon] || <Cloud size={44} />}
              <p className="text-xl font-semibold text-gray-900 mt-3">
                {d.temp}°C
              </p>
            </div>
            <p className="mt-2 text-sm text-gray-700">{d.day}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
