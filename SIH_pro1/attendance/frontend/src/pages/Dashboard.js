import React from 'react';
import { useAuth } from '../context/AuthContext';
import StudentDashboard from '../components/student/StudentDashboard';
import FacultyDashboard from '../components/faculty/FacultyDashboard';

const Dashboard = () => {
  const { user } = useAuth();

  if (!user) {
    return <div>Please log in</div>;
  }

  return user.role === 'student' ? <StudentDashboard /> : <FacultyDashboard />;
};

export default Dashboard;