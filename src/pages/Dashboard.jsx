import React from 'react';
import CircularProgress from '../components/CircularProgress';
import SkillRadarChart from '../components/SkillRadarChart';
import ContinuePractice from '../components/ContinuePractice';
import WeeklyGoals from '../components/WeeklyGoals';
import UpcomingAssessments from '../components/UpcomingAssessments';

function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>
      
      {/* 2-Column Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Overall Readiness - Circular Progress */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col items-center justify-center">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 self-start">Overall Readiness</h2>
          <CircularProgress value={72} max={100} size={200} strokeWidth={12} />
        </div>

        {/* Skill Breakdown - Radar Chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Skill Breakdown</h2>
          <SkillRadarChart />
        </div>

        {/* Continue Practice */}
        <ContinuePractice />

        {/* Weekly Goals */}
        <WeeklyGoals />

        {/* Upcoming Assessments - Full width on mobile, half on desktop */}
        <div className="lg:col-span-2">
          <UpcomingAssessments />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
