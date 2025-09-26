import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Chart from '../components/ui/Chart';

const Reports = () => {
  const { user } = useAuth();
  const [attendanceData, setAttendanceData] = useState([]);
  const [taskData, setTaskData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState('month');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [attendanceRes, taskRes] = await Promise.all([
          api.get('/attendance/reports'),
          api.get('/tasks/reports')
        ]);
        
        setAttendanceData(attendanceRes.data);
        setTaskData(taskRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [dateRange]);

  const downloadReport = async (type) => {
    try {
      const res = await api.get(`/reports/${type}`, {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${type}-report.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div>Loading reports...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600">View and download system reports</p>
        </div>
        
        <div className="mb-6 flex space-x-4">
          <Button
            variant={dateRange === 'week' ? 'primary' : 'outline'}
            onClick={() => setDateRange('week')}
          >
            Last Week
          </Button>
          <Button
            variant={dateRange === 'month' ? 'primary' : 'outline'}
            onClick={() => setDateRange('month')}
          >
            Last Month
          </Button>
          <Button
            variant={dateRange === 'semester' ? 'primary' : 'outline'}
            onClick={() => setDateRange('semester')}
          >
            This Semester
          </Button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Attendance Overview</h2>
              <Button
                variant="outline"
                size="sm"
                onClick={() => downloadReport('attendance')}
              >
                Download CSV
              </Button>
            </div>
            
            <Chart
              type="bar"
              data={attendanceData}
              options={{
                dataKeys: ['present', 'absent'],
              }}
            />
          </Card>
          
          <Card>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Task Completion</h2>
              <Button
                variant="outline"
                size="sm"
                onClick={() => downloadReport('tasks')}
              >
                Download CSV
              </Button>
            </div>
            
            <Chart
              type="pie"
              data={taskData}
            />
          </Card>
        </div>
        
        <Card className="mt-8">
          <h2 className="text-xl font-semibold mb-6">System Statistics</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-indigo-50 rounded-lg p-6">
              <h3 className="text-lg font-medium text-indigo-800">Total Users</h3>
              <p className="text-3xl font-bold text-indigo-600 mt-2">1,248</p>
              <p className="text-indigo-700 mt-1">+12% from last month</p>
            </div>
            
            <div className="bg-green-50 rounded-lg p-6">
              <h3 className="text-lg font-medium text-green-800">Attendance Rate</h3>
              <p className="text-3xl font-bold text-green-600 mt-2">87.5%</p>
              <p className="text-green-700 mt-1">+3.2% from last month</p>
            </div>
            
            <div className="bg-yellow-50 rounded-lg p-6">
              <h3 className="text-lg font-medium text-yellow-800">Tasks Completed</h3>
              <p className="text-3xl font-bold text-yellow-600 mt-2">1,426</p>
              <p className="text-yellow-700 mt-1">+8.7% from last month</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Reports;