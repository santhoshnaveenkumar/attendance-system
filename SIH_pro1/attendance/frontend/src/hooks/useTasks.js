import { useState, useEffect } from 'react';
import api from '../services/api';

export const useTasks = (userId, role) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        const res = await api.get('/tasks');
        setTasks(res.data);
        setError(null);
      } catch (err) {
        setError(err.response?.data?.msg || 'Failed to fetch tasks');
      } finally {
        setLoading(false);
      }
    };

    if (userId && role) {
      fetchTasks();
    }
  }, [userId, role]);

  const submitTask = async (taskId, file) => {
    try {
      const res = await api.post(`/tasks/${taskId}/submit`, { file });
      setTasks(prev => prev.map(task => 
        task._id === taskId ? res.data : task
      ));
      return res.data;
    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to submit task');
      throw err;
    }
  };

  return { tasks, loading, error, submitTask, refetch: () => fetchTasks() };
};