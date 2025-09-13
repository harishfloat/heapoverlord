// import axios from 'axios';

// const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

// const api = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
//   timeout: 30000, // 30 seconds timeout
// });

// // Request interceptor
// api.interceptors.request.use(
//   (config) => {
//     console.log('API Request:', config.method?.toUpperCase(), config.url);
    
//     // Add auth token if available
//     const token = localStorage.getItem('authToken');
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
    
//     return config;
//   },
//   (error) => {
//     console.error('Request Error:', error);
//     return Promise.reject(error);
//   }
// );

// // Response interceptor
// api.interceptors.response.use(
//   (response) => {
//     return response;
//   },
//   (error) => {
//     console.error('API Error:', error.response?.data || error.message);
    
//     // Handle specific error cases
//     if (error.response?.status === 401) {
//       // Handle unauthorized access
//       localStorage.removeItem('authToken');
//       window.location.href = '/login';
//     } else if (error.response?.status === 413) {
//       // Handle file too large
//       throw new Error('File size too large. Please upload a smaller file.');
//     } else if (error.response?.status === 429) {
//       // Handle rate limiting
//       throw new Error('Too many requests. Please wait a moment and try again.');
//     }
    
//     return Promise.reject(error);
//   }
// );

// export const dataAPI = {
//   uploadFile: (file) => {
//     const formData = new FormData();
//     formData.append('file', file);
//     return api.post('/api/data/upload', formData, {
//       headers: {
//         'Content-Type': 'multipart/form-data',
//       },
//       onUploadProgress: (progressEvent) => {
//         const percentCompleted = Math.round(
//           (progressEvent.loaded * 100) / progressEvent.total
//         );
//         console.log(`Upload Progress: ${percentCompleted}%`);
//       },
//     });
//   },

//   getPreview: (fileId, limit = 10) => {
//     return api.get(`/api/data/preview/${fileId}?limit=${limit}`);
//   },

//   queryData: (fileId, query, queryType) => {
//     return api.post('/api/data/query', {
//       file_id: fileId,
//       query,
//       query_type: queryType,
//     });
//   },

//   listFiles: () => {
//     return api.get('/api/data/files');
//   },

//   deleteFile: (fileId) => {
//     return api.delete(`/api/data/files/${fileId}`);
//   },

//   exportData: (fileId, format = 'csv') => {
//     return api.get(`/api/data/export/${fileId}?format=${format}`, {
//       responseType: 'blob',
//     });
//   },
// };

// export const chatAPI = {
//   sendMessage: (message, fileId, context) => {
//     return api.post('/api/chat/message', {
//       message,
//       file_id: fileId,
//       context,
//     });
//   },

//   getChatHistory: (fileId) => {
//     return api.get(`/api/chat/history/${fileId}`);
//   },

//   clearChatHistory: (fileId) => {
//     return api.delete(`/api/chat/history/${fileId}`);
//   },
// };

// export const analyticsAPI = {
//   getDataStats: (fileId) => {
//     return api.get(`/api/analytics/stats/${fileId}`);
//   },

//   getCorrelations: (fileId) => {
//     return api.get(`/api/analytics/correlations/${fileId}`);
//   },

//   detectOutliers: (fileId, column) => {
//     return api.post(`/api/analytics/outliers/${fileId}`, { column });
//   },
// };

// export default api;


// Mock API for development
const api = {
  post: async (url, data) => {
    console.log('Mock API POST:', url, data);
    return { data: {} };
  },
  get: async (url) => {
    console.log('Mock API GET:', url);
    return { data: {} };
  },
  delete: async (url) => {
    console.log('Mock API DELETE:', url);
    return { data: {} };
  }
};

export const dataAPI = {
  uploadFile: (file) => api.post('/api/data/upload', file),
  getPreview: (fileId, limit) => api.get(`/api/data/preview/${fileId}?limit=${limit}`),
  queryData: (fileId, query, queryType) => api.post('/api/data/query', { fileId, query, queryType }),
  listFiles: () => api.get('/api/data/files'),
  deleteFile: (fileId) => api.delete(`/api/data/files/${fileId}`),
  exportData: (fileId, format) => api.get(`/api/data/export/${fileId}?format=${format}`),
};

export const chatAPI = {
  sendMessage: (message, fileId, context) => api.post('/api/chat/message', { message, fileId, context }),
  getChatHistory: (fileId) => api.get(`/api/chat/history/${fileId}`),
  clearChatHistory: (fileId) => api.delete(`/api/chat/history/${fileId}`),
};

export default api;
