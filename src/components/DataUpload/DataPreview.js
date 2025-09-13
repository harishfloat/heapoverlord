import React, { useState } from 'react';
import { 
  ArrowRight, 
  Download, 
  Info, 
  BarChart3,
  Table,
  Filter
} from 'lucide-react';
import DataTable from '../DataExplorer/DataTable';
import ColumnInfo from '../DataExplorer/ColumnInfo';

const DataPreview = ({ data, file, onContinue }) => {
  const [activeTab, setActiveTab] = useState('preview');

  if (!data || !file) {
    return <div className="loading">Loading preview...</div>;
  }

  const tabs = [
    { id: 'preview', label: 'Data Preview', icon: Table },
    { id: 'columns', label: 'Column Info', icon: Info },
    { id: 'stats', label: 'Statistics', icon: BarChart3 },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'preview':
        return (
          <div className="preview-content">
            <DataTable 
              data={data.data} 
              columns={data.columns}
              totalRows={data.total_rows}
              showPagination={false}
            />
          </div>
        );
      
      case 'columns':
        return (
          <ColumnInfo 
            columns={data.columns}
            sampleData={data.data}
          />
        );
      
      case 'stats':
        return (
          <div className="stats-content">
            <div className="stats-grid">
              <div className="stat-card">
                <h4>Total Rows</h4>
                <div className="stat-value">{data.total_rows?.toLocaleString()}</div>
              </div>
              <div className="stat-card">
                <h4>Total Columns</h4>
                <div className="stat-value">{data.columns?.length}</div>
              </div>
              <div className="stat-card">
                <h4>Preview Rows</h4>
                <div className="stat-value">{data.preview_rows}</div>
              </div>
              <div className="stat-card">
                <h4>File Size</h4>
                <div className="stat-value">
                  {file.file_size ? `${(file.file_size / 1024 / 1024).toFixed(2)} MB` : 'Unknown'}
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="data-preview-container">
      <div className="preview-header">
        <div className="file-info">
          <h1>{file.filename}</h1>
          <div className="file-meta">
            <span>{data.total_rows?.toLocaleString()} rows</span>
            <span>•</span>
            <span>{data.columns?.length} columns</span>
            <span>•</span>
            <span>Uploaded {new Date(file.upload_time).toLocaleDateString()}</span>
          </div>
        </div>
        
        <div className="preview-actions">
          <button className="btn btn-secondary">
            <Download size={16} />
            Export
          </button>
          <button className="btn btn-primary" onClick={onContinue}>
            Start Analysis
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div className="preview-tabs">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              className={`tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="preview-body">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default DataPreview;
