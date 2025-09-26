import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AttendanceView = () => {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('month');

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const res = await api.get('/attendance');
        setAttendance(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchAttendance();
  }, []);

  // Process attendance data for chart
  const getChartData = () => {
    const now = new Date();
    const data = [];
    
    if (filter === 'week') {
      // Last 7 days
      for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(now.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        
        const dayAttendance = attendance.filter(att => 
          new Date(att.date).toISOString().split('T')[0] === dateStr
        );
        
        const present = dayAttendance.filter(att => att.status === 'present').length;
        const absent = dayAttendance.filter(att => att.status === 'absent').length;
        
        data.push({
          name: date.toLocaleDateString('en', { weekday: 'short' }),
          present,
          absent
        });
      }
    } else if (filter === 'month') {
      // Last 30 days by week
      const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
      weeks.forEach((week, index) => {
        const weekStart = new Date(now);
        weekStart.setDate(now.getDate() - (index + 1) * 7);
        weekStart.setHours(0, 0, 0, 0);
        
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekStart.getDate() + 7);
        
        const weekAttendance = attendance.filter(att => {
          const attDate = new Date(att.date);
          return attDate >= weekStart && attDate < weekEnd;
        });
        
        const present = weekAttendance.filter(att => att.status === 'present').length;
        const absent = weekAttendance.filter(att => att.status === 'absent').length;
        
        data.unshift({
          name: week,
          present,
          absent
        });
      });
    }
    
    return data;
  };

  // Calculate overall attendance percentage
  const calculateAttendancePercentage = () => {
    const total = attendance.length;
    if (total === 0) return 0;
    
    const present = attendance.filter(att => att.status === 'present').length;
    return Math.round((present / total) * 100);
  };

  if (loading) return <div>Loading attendance data...</div>;

  const chartData = getChartData();
  const attendancePercentage = calculateAttendancePercentage();

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Attendance Overview</h2>
        <div className="flex space-x-2">
          <button
            onClick={() => setFilter('week')}
            className={`px-3 py-1 text-sm rounded-md ${
              filter === 'week' 
                ? 'bg-indigo-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Week
          </button>
          <button
            onClick={() => setFilter('month')}
            className={`px-3 py-1 text-sm rounded-md ${
              filter === 'month' 
                ? 'bg-indigo-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Month
          </button>
        </div>
      </div>
      
      <div className="mb-8">
        <div className="flex justify-between mb-1">
          <span className="text-sm font-medium text-gray-700">Overall Attendance</span>
          <span className="text-sm font-medium text-gray-700">{attendancePercentage}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div 
            className="bg-green-600 h-2.5 rounded-full" 
            style={{ width: `${attendancePercentage}%` }}
          ></div>
        </div>
      </div>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="present" fill="#10B981" name="Present" />
            <Bar dataKey="absent" fill="#EF4444" name="Absent" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-8">
        <h3 className="text-lg font-medium mb-4">Recent Attendance</h3>
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Course
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Marked At
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {attendance.slice(0, 5).map(record => (
                <tr key={record._id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(record.date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {record.timetable.course.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      record.status === 'present' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {record.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(record.timestamp).toLocaleTimeString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AttendanceView;