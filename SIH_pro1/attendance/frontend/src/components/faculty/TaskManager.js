import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const TaskManager = ({ timetable, tasks }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    timetableId: '',
    dueDate: ''
  });
  const [loading, setLoading] = useState(false);
  
  const { title, description, timetableId, dueDate } = formData;
  
  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });
  
  const onSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/tasks', {
        title,
        description,
        timetableId,
        dueDate
      });
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        timetableId: '',
        dueDate: ''
      });
      
      // Refresh tasks
      const res = await api.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">Task Management</h2>
      
      <form onSubmit={onSubmit} className="mb-8">
        <div className="grid grid-cols-1 gap-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
              Task Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={title}
              onChange={onChange}
              required
              className="block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
            />
          </div>
          
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={description}
              onChange={onChange}
              rows={3}
              className="block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
            />
          </div>
          
          <div>
            <label htmlFor="timetableId" className="block text-sm font-medium text-gray-700 mb-1">
              Period
            </label>
            <select
              id="timetableId"
              name="timetableId"
              value={timetableId}
              onChange={onChange}
              required
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
            >
              <option value="">Select a period</option>
              {timetable.map(period => (
                <option key={period._id} value={period._id}>
                  {period.day} - Period {period.period} ({period.course.name})
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-1">
              Due Date
            </label>
            <input
              type="date"
              id="dueDate"
              name="dueDate"
              value={dueDate}
              onChange={onChange}
              required
              className="block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
            />
          </div>
        </div>
        
        <div className="mt-6">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
          >
            {loading ? 'Creating...' : 'Create Task'}
          </button>
        </div>
      </form>
      
      <div>
        <h3 className="text-lg font-medium mb-4">Your Tasks</h3>
        <div className="space-y-4">
          {tasks.length > 0 ? (
            tasks.map(task => (
              <div key={task._id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between">
                  <h4 className="font-medium">{task.title}</h4>
                  <span className="text-sm font-medium text-indigo-600">
                    {task.points} points
                  </span>
                </div>
                <p className="text-gray-600 text-sm mt-1">{task.description}</p>
                <div className="mt-2 flex justify-between text-sm text-gray-500">
                  <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                  <span>Submissions: {task.submissions.length}</span>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No tasks created yet</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskManager;