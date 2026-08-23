import React from 'react';

export default function ClassTimeline() {
  const classes = [
    { time: '09:30 AM - 10:45 AM', name: 'CS 201: Data Structures', room: 'McDonnell Hall • Room 102', active: true },
    { time: '01:15 PM - 02:30 PM', name: 'PHYS 150: University Physics', room: 'Ritter Hall • Room 214', active: false },
    { time: '03:00 PM - 04:15 PM', name: 'MATH 253: Calculus III', room: 'Shannon Hall • Room 108', active: false },
  ];

  return (
    <section className="flex-1 bg-slate-900/70 border border-slate-800 rounded-xl p-4 flex flex-col">
      <h2 className="text-[11px] uppercase tracking-wider font-semibold text-slate-400 mb-3">Today's Class Schedule</h2>
      <div className="space-y-2.5 flex-1 overflow-y-auto pr-1">
        {classes.map((cls, idx) => (
          <div
            key={idx}
            className={`p-3 border-y border-r border-slate-800 rounded-r-lg border-l-4 ${
              cls.active
                ? 'bg-indigo-950/60 border-l-indigo-500'
                : 'bg-slate-950/50 border-l-slate-700'
            }`}
          >
            <div className="flex justify-between items-center">
              <span className={`text-xs font-bold ${cls.active ? 'text-indigo-300' : 'text-slate-400'}`}>
                {cls.time}
              </span>
              {cls.active && (
                <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded font-semibold">
                  Active Now
                </span>
              )}
            </div>
            <p className="text-sm font-bold text-slate-100 mt-1">{cls.name}</p>
            <p className="text-xs text-slate-400">{cls.room}</p>
          </div>
        ))}
      </div>
    </section>
  );
}