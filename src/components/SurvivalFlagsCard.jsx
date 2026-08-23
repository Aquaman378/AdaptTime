import React from 'react';

export default function SurvivalFlagsCard() {
  const flags = [
    { course: "CS 201", desc: "Handwritten code proof required", rule: "🚫 NO AI", type: "strict" },
    { course: "PHYS 150", desc: "AI permitted for formula derivation", rule: "⚠️ CITE PROMPTS", type: "warning" },
  ];

  return (
    <section className="h-48 bg-slate-900/70 border border-slate-800 rounded-xl p-4 flex flex-col">
      <h2 className="text-[11px] uppercase tracking-wider font-semibold text-slate-400 mb-2.5">Course Survival Flags</h2>
      <div className="space-y-2 overflow-y-auto pr-1">
        {flags.map((item, idx) => (
          <div key={idx} className="p-2 bg-slate-950/60 border border-slate-800 rounded-lg flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-200">{item.course}</p>
              <p className="text-[11px] text-slate-400">{item.desc}</p>
            </div>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
              item.type === 'strict' 
                ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' 
                : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
            }`}>
              {item.rule}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}