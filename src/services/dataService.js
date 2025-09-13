// Mock data service for development
export class DataService {
  static async uploadFile(file) {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      file_id: `file_${Date.now()}`,
      filename: file.name,
      columns: ['Column1', 'Column2', 'Column3', 'Column4'],
      row_count: 1000,
      upload_time: new Date().toISOString()
    };
  }

  static async getDataPreview(fileId, limit = 10) {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const mockData = Array.from({ length: limit }, (_, i) => ({
      Column1: `Value ${i + 1}`,
      Column2: Math.floor(Math.random() * 100),
      Column3: new Date().toISOString().split('T')[0],
      Column4: Math.random() > 0.5
    }));

    return {
      columns: ['Column1', 'Column2', 'Column3', 'Column4'],
      data: mockData,
      total_rows: 1000,
      preview_rows: limit
    };
  }

  static async queryData(fileId, query, queryType) {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { result: 'Query executed successfully' };
  }

  static async sendChatMessage(message, fileId, context) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      response: `I understand you're asking: "${message}". Here's what I found in your data: This is a sample response showing analysis results. Your dataset has ${context?.columns?.length || 4} columns and appears to contain interesting patterns.`,
      data: null,
      chart_config: Math.random() > 0.5 ? { type: 'bar', suggested: true } : null
    };
  }

  static async getChatHistory(fileId) {
    return { history: [] };
  }

  static async listFiles() {
    return { files: [] };
  }

  static async deleteFile(fileId) {
    return { success: true };
  }

  static async exportData(fileId, format = 'csv') {
    return true;
  }

  static async getDataStats(fileId) {
    return { stats: {} };
  }

  static async getCorrelations(fileId) {
    return { correlations: {} };
  }

  static async detectOutliers(fileId, column) {
    return { outliers: [] };
  }
}
