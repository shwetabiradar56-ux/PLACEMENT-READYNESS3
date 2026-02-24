import React from 'react';
import { BookOpen, ArrowRight } from 'lucide-react';

function ContinuePractice() {
  const completed = 3;
  const total = 10;
  const progress = (completed / total) * 100;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center mb-4">
        <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mr-3">
          <BookOpen className="w-5 h-5 text-primary" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900">Continue Practice</h3>
      </div>
      
      <div className="mb-4">
        <p className="text-xl font-bold text-gray-900 mb-1">Dynamic Programming</p>
        <p className="text-sm text-gray-500">Master the art of solving complex problems</p>
      </div>
      
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-600">Progress</span>
          <span className="font-medium text-gray-900">{completed}/{total} completed</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className="bg-primary h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
      
      <button className="w-full flex items-center justify-center bg-primary hover:bg-primary-600 text-white font-medium py-2.5 px-4 rounded-lg transition-colors duration-200">
        Continue
        <ArrowRight className="w-4 h-4 ml-2" />
      </button>
    </div>
  );
}

export default ContinuePractice;
