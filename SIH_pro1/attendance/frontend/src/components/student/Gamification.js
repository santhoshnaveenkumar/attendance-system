import React from 'react';

const Gamification = ({ user }) => {
  return (
    <div className="bg-white shadow rounded-lg p-6 mb-8">
      <h2 className="text-xl font-semibold mb-4">Your Progress</h2>
      
      <div className="mb-6">
        <div className="flex justify-between mb-1">
          <span className="text-sm font-medium text-gray-700">Points</span>
          <span className="text-sm font-medium text-gray-700">{user.points}/500</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div 
            className="bg-indigo-600 h-2.5 rounded-full" 
            style={{ width: `${(user.points / 500) * 100}%` }}
          ></div>
        </div>
      </div>
      
      <div className="mb-6">
        <h3 className="text-lg font-medium mb-2">Achievements</h3>
        <div className="flex flex-wrap gap-2">
          {user.achievements && user.achievements.length > 0 ? (
            user.achievements.map((achievement, index) => (
              <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                {achievement}
              </span>
            ))
          ) : (
            <p className="text-gray-500">No achievements yet</p>
          )}
        </div>
      </div>
      
      <div>
        <h3 className="text-lg font-medium mb-2">Leaderboard</h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
            <div className="flex items-center">
              <span className="text-yellow-500 font-bold mr-2">1</span>
              <span>John Doe</span>
            </div>
            <span className="font-medium">450 pts</span>
          </div>
          <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
            <div className="flex items-center">
              <span className="text-gray-500 font-bold mr-2">2</span>
              <span>Jane Smith</span>
            </div>
            <span className="font-medium">420 pts</span>
          </div>
          <div className="flex items-center justify-between p-2 bg-indigo-50 rounded border border-indigo-100">
            <div className="flex items-center">
              <span className="text-indigo-500 font-bold mr-2">3</span>
              <span className="font-medium">{user.name}</span>
            </div>
            <span className="font-medium text-indigo-600">{user.points} pts</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gamification;