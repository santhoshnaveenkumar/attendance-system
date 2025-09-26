import React, { useState } from 'react';
import api from '../../services/api';

const AttendanceManager = ({ timetable, attendance }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('');
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const handlePeriodChange = (e) => {
    const periodId = e.target.value;
    setSelectedPeriod(periodId);
    
    if (periodId) {
      const records = attendance.filter(att => 
        att.timetable._id === periodId && 
        new Date(att.date).toDateString() === new Date().toDateString()
      );
      setAttendanceRecords(records);
    } else {
      setAttendanceRecords([]);
    }
  };
  
  const simulateAttendance = async () => {
    if (!selectedPeriod) return;
    
    setLoading(true);
    try {
      // In a real app, this would capture image from camera
      // For simulation, we'll just call the API
      await api.post('/attendance/mark', {
        classroom: timetable.find(t => t._id === selectedPeriod).classroom,
        period: timetable.find(t => t._id === selectedPeriod).period,
        image: 'simulated_image_data'
      });
      
      // Refresh attendance records
      const records = attendance.filter(att => 
        att.timetable._id === selectedPeriod && 
        new Date(att.date).toDateString() === new Date().toDateString()
      );
      setAttendanceRecords(records);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  
  const presentCount = attendanceRecords.filter(r => r.status === 'present').length;
  const absentCount = attendanceRecords.filter(r => r.status === 'absent').length;
  
  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">Attendance Management</h2>
      
      <div className="mb-6">
        <label htmlFor="period" className="block text-sm font-medium text-gray-700 mb-1">
          Select Period
        </label>
        <select
          id="period"
          className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
          value={selectedPeriod}
          onChange={handlePeriodChange}
        >
          <option value="">Select a period</option>
          {timetable.map(period => (
            <option key={period._id} value={period._id}>
              {period.day} - Period {period.period} ({period.course.name})
            </option>
          ))}
        </select>
      </div>
      
      {selectedPeriod && (
        <>
          <div className="mb-6">
            <div className="flex justify-between mb-4">
              <h3 className="text-lg font-medium">Today's Attendance</h3>
              <button
                onClick={simulateAttendance}
                disabled={loading}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              >
                {loading ? 'Processing...' : 'Mark Attendance'}
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-green-50 rounded-lg p-4">
                <p className="text-sm text-green-800">Present</p>
                <p className="text-2xl font-bold text-green-900">{presentCount}</p>
              </div>
              <div className="bg-red-50 rounded-lg p-4">
                <p className="text-sm text-red-800">Absent</p>
                <p className="text-2xl font-bold text-red-900">{absentCount}</p>
              </div>
            </div>
            
            {attendanceRecords.length > 0 && (
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Student
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Time
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {attendanceRecords.map(record => (
                      <tr key={record._id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{record.student.name}</div>
                          <div className="text-sm text-gray-500">{record.student.studentId}</div>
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
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default AttendanceManager;