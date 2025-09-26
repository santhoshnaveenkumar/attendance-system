import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const TaskView = () => {
  const [tasks, setTasks] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('pending');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [tasksRes, submissionsRes] = await Promise.all([
          api.get('/tasks'),
          api.get('/tasks/submissions')
        ]);
        
        setTasks(tasksRes.data);
        setSubmissions(submissionsRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  const pendingTasks = tasks.filter(task => 
    !submissions.some(sub => sub.task._id === task._id && sub.status === 'submitted')
  );
  
  const submittedTasks = submissions.filter(sub => sub.status === 'submitted');
  
  const gradedTasks = submissions.filter(sub => sub.status === 'graded');

  if (loading) return <div>Loading tasks...</div>;

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-6">Tasks</h2>
      
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'pending' 
                ? 'border-indigo-500 text-indigo-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
            onClick={() => setActiveTab('pending')}
          >
            Pending ({pendingTasks.length})
          </button>
          <button
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'submitted' 
                ? 'border-indigo-500 text-indigo-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
            onClick={() => setActiveTab('submitted')}
          >
            Submitted ({submittedTasks.length})
          </button>
          <button
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'graded' 
                ? 'border-indigo-500 text-indigo-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
            onClick={() => setActiveTab('graded')}
          >
            Graded ({gradedTasks.length})
          </button>
        </nav>
      </div>
      
      <div className="mt-6">
        {activeTab === 'pending' && (
          <div className="space-y-4">
            {pendingTasks.length > 0 ? (
              pendingTasks.map(task => (
                <div key={task._id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between">
                    <h3 className="font-medium text-lg">{task.title}</h3>
                    <span className="text-sm font-medium text-indigo-600">
                      {task.points} points
                    </span>
                  </div>
                  <p className="text-gray-600 mt-1">{task.description}</p>
                  <div className="mt-3 flex justify-between items-center">
                    <span className="text-sm text-gray-500">
                      Due: {new Date(task.dueDate).toLocaleDateString()}
                    </span>
                    <button
                      onClick={() => {
                        // In a real app, this would open a submission modal
                        alert(`Submit task: ${task.title}`);
                      }}
                      className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      Submit
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No pending tasks</p>
            )}
          </div>
        )}
        
        {activeTab === 'submitted' && (
          <div className="space-y-4">
            {submittedTasks.length > 0 ? (
              submittedTasks.map(submission => (
                <div key={submission._id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between">
                    <h3 className="font-medium text-lg">{submission.task.title}</h3>
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                      Pending Review
                    </span>
                  </div>
                  <p className="text-gray-600 mt-1">{submission.task.description}</p>
                  <div className="mt-3 text-sm text-gray-500">
                    <p>Submitted: {new Date(submission.submittedAt).toLocaleDateString()}</p>
                    <p>File: {submission.file}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No submitted tasks</p>
            )}
          </div>
        )}
        
        {activeTab === 'graded' && (
          <div className="space-y-4">
            {gradedTasks.length > 0 ? (
              gradedTasks.map(submission => (
                <div key={submission._id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between">
                    <h3 className="font-medium text-lg">{submission.task.title}</h3>
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      Graded: {submission.grade}/{submission.task.points}
                    </span>
                  </div>
                  <p className="text-gray-600 mt-1">{submission.task.description}</p>
                  <div className="mt-3 text-sm text-gray-500">
                    <p>Submitted: {new Date(submission.submittedAt).toLocaleDateString()}</p>
                    <p>Graded: {new Date(submission.gradedAt).toLocaleDateString()}</p>
                    <p>File: {submission.file}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No graded tasks</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskView;