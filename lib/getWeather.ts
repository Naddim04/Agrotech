export async function getCurrentWeather(lat: number, lon: number) {
  const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_KEY;

  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;

  console.log("Fetching:", url);

  const res = await fetch(url, { cache: "no-store" });

  if (!res.ok) {
    const err = await res.text();
    console.error("Current weather error:", res.status, err);
    return null;
  }

  return res.json();
}

export async function getForecast(lat: number, lon: number) {
  const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_KEY;

  const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;

  console.log("Fetching:", url);

  const res = await fetch(url, { cache: "no-store" });

  if (!res.ok) {
    const err = await res.text();
    console.error("Forecast error:", res.status, err);
    return null;
  }

  return res.json();
}
