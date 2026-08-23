import React from 'react';
import HeaderBar from './components/HeaderBar';
import WeatherOutfitCard from './components/WeatherOutfitCard';
import PriorityAlerts from './components/PriorityAlerts';
import ClassTimeline from './components/ClassTimeline';
import CanvasAssignments from './components/CanvasAssignments';
import NotebookReviewCard from './components/NotebookReviewCard';
import SurvivalFlagsCard from './components/SurvivalFlagsCard';

export default function App() {
  return (
    <div className="w-[1280px] h-[800px] bg-slate-950 text-slate-100 p-4 font-sans select-none overflow-hidden grid grid-cols-12 grid-rows-12 gap-3.5">
      {/* Header Bar */}
      <HeaderBar />

      {/* Left Column */}
      <div className="col-span-3 row-span-11 flex flex-col gap-3.5">
        <WeatherOutfitCard />
        <PriorityAlerts />
      </div>

      {/* Middle Column */}
      <div className="col-span-5 row-span-11 flex flex-col gap-3.5">
        <ClassTimeline />
        <CanvasAssignments />
      </div>

      {/* Right Column */}
      <div className="col-span-4 row-span-11 flex flex-col gap-3.5">
        <NotebookReviewCard />
        <SurvivalFlagsCard />
      </div>
    </div>
  );
}