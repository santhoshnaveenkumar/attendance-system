import api from './api';

export const attendanceService = {
  getAttendance: async (filters = {}) => {
    const params = new URLSearchParams();
    Object.keys(filters).forEach(key => {
      if (filters[key] !== undefined) {
        params.append(key, filters[key]);
      }
    });
    
    return await api.get(`/attendance?${params.toString()}`);
  },

  markAttendance: async (data) => {
    return await api.post('/attendance/mark', data);
  },

  getAttendanceReport: async (dateRange) => {
    return await api.get(`/attendance/reports?range=${dateRange}`);
  },

  downloadAttendanceReport: async (dateRange) => {
    return await api.get(`/attendance/reports/download?range=${dateRange}`, {
      responseType: 'blob'
    });
  }
};