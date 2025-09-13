import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { 
  Upload, 
  File, 
  AlertCircle, 
  CheckCircle, 
  Clock,
  FileText,
  Database
} from 'lucide-react';
import LoadingSpinner from '../Common/LoadingSpinner';
import '../../styles/DataUpload.css';

const FileUpload = ({ onFileUpload, isLoading, recentFiles, onFileSelect }) => {
  const [dragActive, setDragActive] = useState(false);

  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    setDragActive(false);
    
    if (rejectedFiles.length > 0) {
      console.error('Rejected files:', rejectedFiles);
      return;
    }

    if (acceptedFiles.length > 0) {
      onFileUpload(acceptedFiles[0]);
    }
  }, [onFileUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/json': ['.json']
    },
    multiple: false,
    onDragEnter: () => setDragActive(true),
    onDragLeave: () => setDragActive(false),
  });

  const supportedFormats = [
    { name: 'CSV', desc: 'Comma-separated values', icon: FileText },
    { name: 'Excel', desc: 'Excel spreadsheet (.xlsx)', icon: Database },
    { name: 'JSON', desc: 'JavaScript Object Notation', icon: File },
  ];

  return (
    <div className="file-upload-container">
      <div className="upload-header">
        <h1>Upload Your Data</h1>
        <p>Get started by uploading a dataset to analyze with AI</p>
      </div>

      <div 
        {...getRootProps()} 
        className={`dropzone ${isDragActive || dragActive ? 'active' : ''} ${isLoading ? 'loading' : ''}`}
      >
        <input {...getInputProps()} />
        
        {isLoading ? (
          <div className="upload-loading">
            <LoadingSpinner size="large" />
            <h3>Processing your file...</h3>
            <p>This may take a moment for larger datasets</p>
          </div>
        ) : (
          <div className="upload-content">
            <div className="upload-icon">
              <Upload size={48} />
            </div>
            <h3>Drag and drop your data file here</h3>
            <p>or <span className="browse-link">click to browse</span></p>
            
            <div className="supported-formats">
              <h4>Supported formats:</h4>
              <div className="format-list">
                {supportedFormats.map((format) => {
                  const Icon = format.icon;
                  return (
                    <div key={format.name} className="format-item">
                      <Icon size={20} />
                      <div>
                        <div className="format-name">{format.name}</div>
                        <div className="format-desc">{format.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

           {recentFiles.length > 0 && (
        <div className="recent-files">
          <h3>Recent Files</h3>
          <div className="recent-files-grid">
            {recentFiles.map((file) => (
              <div 
                key={file.file_id}
                className="recent-file-card"
                onClick={() => onFileSelect(file.file_id)}
              >
                <div className="file-icon">
                  <FileText size={24} />
                </div>
                <div className="file-details">
                  <div className="file-name">{file.filename}</div>
                  <div className="file-stats">
                    {file.row_count?.toLocaleString()} rows • {file.columns?.length} columns
                  </div>
                  <div className="file-date">
                    <Clock size={12} />
                    {new Date(file.upload_time).toLocaleDateString()}
                  </div>
                </div>
                <div className="file-status">
                  <CheckCircle size={16} className="success-icon" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="upload-tips">
        <h4>Tips for better results:</h4>
        <ul>
          <li>Ensure your data has clear column headers</li>
          <li>Remove any merged cells in Excel files</li>
          <li>Keep file sizes under 50MB for optimal performance</li>
          <li>Use consistent date formats throughout your data</li>
        </ul>
      </div>
    </div>
  );
};

export default FileUpload;

