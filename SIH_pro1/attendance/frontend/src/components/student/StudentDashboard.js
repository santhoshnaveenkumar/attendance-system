import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import TimetableDisplay from '../common/TimetableDisplay';
import Recommendations from './Recommendations';
import Gamification from './Gamification';
import { useAttendanceUpdates } from '../../services/socket';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [timetable, setTimetable] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Get timetable
        const timetableRes = await api.get('/timetable/student');
        setTimetable(timetableRes.data);
        
        // Get attendance
        const attendanceRes = await api.get('/attendance', { studentId: user._id });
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
          <h1 className="text-3xl font-bold text-gray-900">Student Dashboard</h1>
          <p className="text-gray-600">Welcome, {user.name}</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white shadow rounded-lg p-6 mb-8">
              <h2 className="text-xl font-semibold mb-4">Your Timetable</h2>
              <TimetableDisplay timetable={timetable} attendance={attendance} />
            </div>
            
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Your Tasks</h2>
              <div className="space-y-4">
                {tasks.length > 0 ? (
                  tasks.map(task => (
                    <div key={task._id} className="border border-gray-200 rounded-lg p-4">
                      <h3 className="font-medium">{task.title}</h3>
                      <p className="text-gray-600 text-sm">{task.description}</p>
                      <div className="mt-2 flex justify-between items-center">
                        <span className="text-sm text-gray-500">
                          Due: {new Date(task.dueDate).toLocaleDateString()}
                        </span>
                        <span className="text-sm font-medium text-indigo-600">
                          {task.points} points
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500">No tasks assigned</p>
                )}
              </div>
            </div>
          </div>
          
          <div>
            <Gamification user={user} />
            <Recommendations />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;