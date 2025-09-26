import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import TimetableDisplay from '../common/TimetableDisplay';
import AttendanceManager from './AttendanceManager';
import TaskManager from './TaskManager';
import { useAttendanceUpdates } from '../../services/socket';

const FacultyDashboard = () => {
  const { user } = useAuth();
  const [timetable, setTimetable] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('timetable');
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Get timetable
        const timetableRes = await api.get('/timetable/faculty');
        setTimetable(timetableRes.data);
        
        // Get attendance
        const attendanceRes = await api.get('/attendance', { facultyId: user._id });
        setAttendance(attendanceRes.data);
        
        // Get tasks
        const tasksRes = await api.get('/tasks');
        setTasks(tasksRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [user._id]);
  
  // Listen for attendance updates
  useAttendanceUpdates((data) => {
    // Update attendance state
    setAttendance(prev => [...prev, ...data.records]);
  });
  
  if (loading) return <div>Loading...</div>;
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Faculty Dashboard</h1>
          <p className="text-gray-600">Welcome, {user.name}</p>
        </div>
        
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'timetable' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
              onClick={() => setActiveTab('timetable')}
            >
              Timetable
            </button>
            <button
              className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'attendance' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
              onClick={() => setActiveTab('attendance')}
            >
              Attendance
            </button>
            <button
              className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'tasks' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
              onClick={() => setActiveTab('tasks')}
            >
              Tasks
            </button>
          </nav>
        </div>
        
        <div className="mt-6">
          {activeTab === 'timetable' && (
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Your Timetable</h2>
              <TimetableDisplay timetable={timetable} attendance={attendance} />
            </div>
          )}
          
          {activeTab === 'attendance' && <AttendanceManager timetable={timetable} attendance={attendance} />}
          
          {activeTab === 'tasks' && <TaskManager timetable={timetable} tasks={tasks} />}
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;