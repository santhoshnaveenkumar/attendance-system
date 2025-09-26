import { useState, useEffect } from 'react';
import api from '../services/api';

export const useAttendance = (studentId) => {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        setLoading(true);
        const res = await api.get('/attendance', { studentId });
        setAttendance(res.data);
        setError(null);
      } catch (err) {
        setError(err.response?.data?.msg || 'Failed to fetch attendance');
      } finally {
        setLoading(false);
      }
    };

    if (studentId) {
      fetchAttendance();
    }
  }, [studentId]);

  return { attendance, loading, error, refetch: () => fetchAttendance() };
};