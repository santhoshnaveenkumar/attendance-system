import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const Recommendations = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const res = await api.get('/recommendations');
        setRecommendations(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchRecommendations();
  }, []);
  
  if (loading) return <div>Loading recommendations...</div>;
  
  return (
    <div className="bg-white shadow rounded-lg p-6 mb-8">
      <h2 className="text-xl font-semibold mb-4">Learning Recommendations</h2>
      
      {recommendations.length > 0 ? (
        <div className="space-y-4">
          {recommendations.map((rec, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-md bg-indigo-500 text-white">
                    {rec.type === 'learning' ? 'L' : 'C'}
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium">{rec.title}</h3>
                  <p className="text-gray-600">{rec.description}</p>
                  <div className="mt-2 flex items-center text-sm text-gray-500">
                    <span>{rec.duration}</span>
                    <span className="mx-2">•</span>
                    <span className="font-medium text-indigo-600">{rec.points} points</span>
                  </div>
                  <button className="mt-3 inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded-full shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                    Start
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No recommendations at this time</p>
      )}
    </div>
  );
};

export default Recommendations;