import React from 'react';

export default function NotebookReviewCard() {
  return (
    <section className="flex-1 bg-slate-900/70 border border-slate-800 rounded-xl p-4 flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">NotebookLM Daily Review</h2>
        <span className="text-[10px] bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded font-medium">AI Sync</span>
      </div>

      <div className="flex-1 bg-slate-950/80 border border-slate-800 rounded-lg p-3 overflow-y-auto">
        <p className="text-xs font-bold text-purple-300 mb-1.5">Key Lecture Takeaway (CS 201)</p>
        <ul className="text-xs text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
          <li>AVL Trees maintain a maximum balance factor difference of 1 through single or double rotations.</li>
          <li>Expect an implementation question on standard deletion cases in upcoming quiz.</li>
        </ul>

        <div className="mt-3 pt-3 border-t border-slate-800">
          <p className="text-[10px] font-bold text-amber-400 uppercase tracking-wide">Exam Focus Tag</p>
          <p className="text-xs text-slate-300 mt-1">Master tree rebalancing steps before Friday's lab session.</p>
        </div>
      </div>
    </section>
  );
}