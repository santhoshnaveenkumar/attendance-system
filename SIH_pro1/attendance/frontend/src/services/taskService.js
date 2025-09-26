import api from './api';

export const taskService = {
  getTasks: async () => {
    return await api.get('/tasks');
  },

  createTask: async (taskData) => {
    return await api.post('/tasks', taskData);
  },

  submitTask: async (taskId, file) => {
    return await api.post(`/tasks/${taskId}/submit`, { file });
  },

  getTaskSubmissions: async () => {
    return await api.get('/tasks/submissions');
  },

  getTaskReport: async () => {
    return await api.get('/tasks/reports');
  },

  downloadTaskReport: async () => {
    return await api.get('/tasks/reports/download', {
      responseType: 'blob'
    });
  }
};