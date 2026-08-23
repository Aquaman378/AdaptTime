import React from 'react';

export default function PriorityAlerts() {
  return (
    <section className="flex-1 bg-slate-900/70 border border-slate-800 rounded-xl p-4 flex flex-col">
      <h2 className="text-[11px] uppercase tracking-wider font-semibold text-slate-400 mb-3">Priority Alerts</h2>
      <div className="space-y-2.5 overflow-y-auto pr-1">
        <div className="p-2.5 bg-rose-500/10 border border-rose-500/30 rounded-lg">
          <div className="flex justify-between items-center mb-1">
            <span className="text-[10px] font-bold text-rose-400 uppercase">Due Tonight</span>
            <span className="text-[10px] text-rose-300">11:59 PM</span>
          </div>
          <p className="text-xs font-bold text-slate-200">Calc III Problem Set 4</p>
          <p className="text-[11px] text-slate-400 mt-0.5">Canvas Submission Required</p>
        </div>

        <div className="p-2.5 bg-amber-500/10 border border-amber-500/30 rounded-lg">
          <div className="flex justify-between items-center mb-1">
            <span className="text-[10px] font-bold text-amber-400 uppercase">Tomorrow</span>
            <span className="text-[10px] text-amber-300">2:00 PM</span>
          </div>
          <p className="text-xs font-bold text-slate-200">Physics Lab Prep</p>
          <p className="text-[11px] text-slate-400 mt-0.5">Print experiment protocol sheet</p>
        </div>
      </div>
    </section>
  );
}