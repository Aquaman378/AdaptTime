import React from 'react';
import { useCanvas } from '../hooks/useCanvas';

export default function CanvasAssignments() {
  const { assignments, loading } = useCanvas();

  return (
    <section className="h-48 bg-slate-900/70 border border-slate-800 rounded-xl p-4 flex flex-col">
      <h2 className="text-[11px] uppercase tracking-wider font-semibold text-slate-400 mb-2.5">Canvas Deliverables</h2>
      <div className="space-y-2 overflow-y-auto pr-1">
        {loading ? (
          <p className="text-xs text-slate-500">Loading assignments...</p>
        ) : (
          assignments.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-2 rounded-lg bg-slate-950/60 border border-slate-800/60">
              <div className="flex items-center gap-2.5">
                <span className={`h-2 w-2 rounded-full ${item.urgent ? 'bg-rose-400' : 'bg-indigo-400'}`}></span>
                <div>
                  <p className="text-xs font-bold text-slate-200">{item.title}</p>
                  <p className="text-[11px] text-slate-400">{item.course} • Due {item.dueDate}</p>
                </div>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">{item.points} pts</span>
            </div>
          ))
        )}
      </div>
    </section>
  );
}