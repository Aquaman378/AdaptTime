import React, { useState, useEffect } from 'react';

export default function HeaderBar() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="col-span-12 row-span-1 bg-slate-900/90 border border-slate-800 rounded-xl px-5 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-3">
        <span className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse"></span>
        <h1 className="text-base font-bold tracking-wide uppercase text-slate-200">Campus Dashboard</h1>
      </div>
      <div className="text-right flex items-center gap-6">
        <p className="text-xs font-medium text-slate-400">
          {time.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
        </p>
        <p className="text-lg font-mono font-bold text-slate-100">
          {time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </header>
  );
}