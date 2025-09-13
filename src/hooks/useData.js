import { useState, useCallback } from 'react';

export const useData = () => {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [currentFile, setCurrentFile] = useState(null);
  const [dataPreview, setDataPreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const uploadFile = useCallback(async (file) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Mock upload - replace with real API call later
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const result = {
        file_id: `file_${Date.now()}`,
        filename: file.name,
        columns: ['Column1', 'Column2', 'Column3', 'Column4'],
        row_count: 1000,
        upload_time: new Date().toISOString()
      };
      
      setUploadedFiles(prev => [result, ...prev]);
      setCurrentFile(result);
      return result;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getPreview = useCallback(async (fileId, limit = 10) => {
    setIsLoading(true);
    
    try {
      // Mock preview data
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const mockData = Array.from({ length: limit }, (_, i) => ({
        Column1: `Value ${i + 1}`,
        Column2: Math.floor(Math.random() * 100),
        Column3: new Date().toISOString().split('T')[0],
        Column4: Math.random() > 0.5
      }));

      const preview = {
        columns: ['Column1', 'Column2', 'Column3', 'Column4'],
        data: mockData,
        total_rows: 1000,
        preview_rows: limit
      };
      
      setDataPreview(preview);
      return preview;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const selectFile = useCallback(async (fileId) => {
    const file = uploadedFiles.find(f => f.file_id === fileId);
    if (file) {
      setCurrentFile(file);
    }
  }, [uploadedFiles]);

  const deleteFile = useCallback(async (fileId) => {
    setUploadedFiles(prev => prev.filter(f => f.file_id !== fileId));
    
    if (currentFile?.file_id === fileId) {
      setCurrentFile(null);
      setDataPreview(null);
    }
  }, [currentFile]);

  return {
    uploadedFiles,
    currentFile,
    dataPreview,
    isLoading,
    error,
    uploadFile,
    getPreview,
    selectFile,
    deleteFile,
  };
};
