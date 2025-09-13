export const APP_CONFIG = {
  name: 'Dataline',
  version: '1.0.0',
  description: 'AI-powered data analysis platform',
};

export const FILE_CONFIG = {
  maxSize: 50 * 1024 * 1024, // 50MB
  allowedTypes: {
    'text/csv': ['.csv'],
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
    'application/json': ['.json'],
  },
  previewLimit: 10,
};

export const CHART_CONFIG = {
  colors: [
    '#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#8dd1e1',
    '#d084d0', '#ffb347', '#87ceeb', '#dda0dd', '#98fb98'
  ],
  defaultDimensions: {
    width: '100%',
    height: 400,
  },
};

export const API_CONFIG = {
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000',
  timeout: 30000,
  retryAttempts: 3,
};

export const STORAGE_KEYS = {
  recentFiles: 'dataline_recent_files',
  userPreferences: 'dataline_user_preferences',
  authToken: 'dataline_auth_token',
  chatHistory: 'dataline_chat_history',
};

export const MESSAGE_TYPES = {
  USER: 'user',
  ASSISTANT: 'assistant',
  ERROR: 'error',
  SYSTEM: 'system',
};

export const QUERY_TYPES = {
  FILTER: 'filter',
  AGGREGATE: 'aggregate',
  VISUALIZE: 'visualize',
  ANALYZE: 'analyze',
  EXPORT: 'export',
};

export const CHART_TYPES = {
  BAR: 'bar',
  LINE: 'line',
  PIE: 'pie',
  SCATTER: 'scatter',
  AREA: 'area',
  HISTOGRAM: 'histogram',
};

export const DATA_TYPES = {
  NUMBER: 'number',
  TEXT: 'text',
  DATE: 'date',
  BOOLEAN: 'boolean',
  CATEGORICAL: 'categorical',
};
