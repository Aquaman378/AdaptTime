import React from 'react';
import { useWeather } from '../hooks/useWeather';

export default function WeatherOutfitCard() {
  const weather = useWeather();

  const getOutfit = (temp, rain) => {
    if (rain > 50) return { icon: "🌧️", text: "Rain Shell & Waterproof Shoes" };
    if (temp > 72) return { icon: "👕", text: "Shorts & Breathable Tee" };
    if (temp < 55) return { icon: "🧥", text: "Hoodie & Heavy Denim" };
    return { icon: "👔", text: "Light Layer / Jacket" };
  };

  const outfit = getOutfit(weather.temp, weather.precipitationProb);

  return (
    <section className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">Weather</p>
          <p className="text-3xl font-extrabold text-slate-100 mt-1">{weather.temp}°F</p>
          <p className="text-xs text-slate-400 mt-0.5">{weather.condition}</p>
        </div>
        <span className="text-3xl">⛅</span>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-800/80">
        <p className="text-[10px] uppercase tracking-wider font-bold text-emerald-400">Daily Wear Suggestion</p>
        <div className="flex items-center gap-2.5 mt-1.5">
          <span className="text-xl">{outfit.icon}</span>
          <div>
            <p className="text-xs font-semibold text-slate-200">{outfit.text}</p>
            <p className="text-[11px] text-slate-400">Rain Prob: {weather.precipitationProb}%</p>
          </div>
        </div>
      </div>
    </section>
  );
}