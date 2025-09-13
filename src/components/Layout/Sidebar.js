import React, { useState } from 'react';
import { 
  Upload, 
  MessageSquare, 
  BarChart3, 
  FileText, 
  Database,
  ChevronDown,
  ChevronRight,
  Trash2,
  Calendar
} from 'lucide-react';

const Sidebar = ({ 
  currentView, 
  setCurrentView, 
  currentFile,
  uploadedFiles,
  onFileSelect,
  onFileDelete,
  collapsed 
}) => {
  const [filesExpanded, setFilesExpanded] = useState(true);

  const menuItems = [
    {
      id: 'upload',
      label: 'Upload Data',
      icon: Upload,
      disabled: false,
    },
    {
      id: 'preview',
      label: 'Data Preview',
      icon: FileText,
      disabled: !currentFile,
    },
    {
      id: 'explorer',
      label: 'Data Explorer',
      icon: Database,
      disabled: !currentFile,
    },
    {
      id: 'chat',
      label: 'Chat Analysis',
      icon: MessageSquare,
      disabled: !currentFile,
    },
    {
      id: 'visualize',
      label: 'Visualizations',
      icon: BarChart3,
      disabled: !currentFile,
    },
  ];

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  if (collapsed) {
    return (
      <aside className="sidebar collapsed">
        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`sidebar-item ${currentView === item.id ? 'active' : ''} ${
                  item.disabled ? 'disabled' : ''
                }`}
                onClick={() => !item.disabled && setCurrentView(item.id)}
                disabled={item.disabled}
                title={item.label}
              >
                <Icon size={20} />
              </button>
            );
          })}
        </nav>
      </aside>
    );
  }

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`sidebar-item ${currentView === item.id ? 'active' : ''} ${
                item.disabled ? 'disabled' : ''
              }`}
              onClick={() => !item.disabled && setCurrentView(item.id)}
              disabled={item.disabled}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-section">
        <button 
          className="section-header"
          onClick={() => setFilesExpanded(!filesExpanded)}
        >
          {filesExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          <span>Recent Files ({uploadedFiles.length})</span>
        </button>
        
        {filesExpanded && (
          <div className="files-list">
            {uploadedFiles.length === 0 ? (
              <div className="no-files">No files uploaded yet</div>
            ) : (
              uploadedFiles.map((file) => (
                <div 
                  key={file.file_id}
                  className={`file-item ${currentFile?.file_id === file.file_id ? 'active' : ''}`}
                >
                  <div 
                    className="file-info"
                    onClick={() => onFileSelect(file.file_id)}
                  >
                    <div className="file-name">{file.filename}</div>
                    <div className="file-meta">
                      <span>{file.row_count} rows</span>
                      <span>•</span>
                      <span>{file.columns?.length} cols</span>
                    </div>
                    <div className="file-date">
                      <Calendar size={12} />
                      {formatDate(file.upload_time)}
                    </div>
                  </div>
                  <button 
                    className="delete-file"
                    onClick={(e) => {
                      e.stopPropagation();
                      onFileDelete(file.file_id);
                    }}
                    title="Delete file"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {currentFile && (
        <div className="sidebar-info">
          <h3>Current Dataset</h3>
          <div className="info-grid">
            <div className="info-item">
              <span className="label">Rows:</span>
              <span className="value">{currentFile.row_count?.toLocaleString()}</span>
            </div>
            <div className="info-item">
              <span className="label">Columns:</span>
              <span className="value">{currentFile.columns?.length}</span>
            </div>
            <div className="info-item">
              <span className="label">Uploaded:</span>
              <span className="value">{formatDate(currentFile.upload_time)}</span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
