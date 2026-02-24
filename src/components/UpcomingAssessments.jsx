import React from 'react';
import { Calendar, Clock } from 'lucide-react';

function UpcomingAssessments() {
  const assessments = [
    {
      id: 1,
      title: 'DSA Mock Test',
      date: 'Tomorrow',
      time: '10:00 AM',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      id: 2,
      title: 'System Design Review',
      date: 'Wed',
      time: '2:00 PM',
      color: 'bg-purple-100 text-purple-600',
    },
    {
      id: 3,
      title: 'HR Interview Prep',
      date: 'Friday',
      time: '11:00 AM',
      color: 'bg-green-100 text-green-600',
    },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center mb-4">
        <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mr-3">
          <Calendar className="w-5 h-5 text-primary" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900">Upcoming Assessments</h3>
      </div>
      
      <div className="space-y-3">
        {assessments.map((assessment) => (
          <div
            key={assessment.id}
            className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${assessment.color}`}>
              <span className="text-sm font-bold">{assessment.date.charAt(0)}</span>
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-900">{assessment.title}</p>
              <div className="flex items-center text-sm text-gray-500 mt-1">
                <Calendar className="w-3 h-3 mr-1" />
                {assessment.date}
                <Clock className="w-3 h-3 ml-3 mr-1" />
                {assessment.time}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UpcomingAssessments;
