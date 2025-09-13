import React from 'react';
import { BarChart3, Hash, Calendar, Type, CheckSquare } from 'lucide-react';

const ColumnInfo = ({ columns, sampleData }) => {
  const analyzeColumn = (columnName) => {
    if (!sampleData || sampleData.length === 0) return null;

    const values = sampleData.map(row => row[columnName]).filter(v => v !== null && v !== undefined);
    const uniqueValues = [...new Set(values)];
    
    let type = 'text';
    let icon = Type;
    
    // Detect column type
    if (values.every(v => typeof v === 'number')) {
      type = 'number';
      icon = Hash;
    } else if (values.every(v => typeof v === 'boolean')) {
      type = 'boolean';
      icon = CheckSquare;
    } else if (values.some(v => !isNaN(Date.parse(v)))) {
      type = 'date';
      icon = Calendar;
    }

    // Calculate statistics
    let stats = {};
    
    if (type === 'number') {
      const numValues = values.filter(v => typeof v === 'number');
      stats = {
        min: Math.min(...numValues),
        max: Math.max(...numValues),
        avg: numValues.reduce((a, b) => a + b, 0) / numValues.length,
        median: numValues.sort((a, b) => a - b)[Math.floor(numValues.length / 2)]
      };
    }

    return {
      type,
      icon,
      uniqueCount: uniqueValues.length,
      nullCount: sampleData.length - values.length,
      sampleValues: uniqueValues.slice(0, 5),
      stats
    };
  };

  return (
    <div className="column-info-container">
      <div className="column-grid">
        {columns.map((column) => {
          const analysis = analyzeColumn(column);
          const Icon = analysis?.icon || Type;
          
          return (
            <div key={column} className="column-card">
              <div className="column-header">
                <div className="column-title">
                  <Icon size={16} />
                  <h4>{column}</h4>
                </div>
                <div className={`column-type type-${analysis?.type}`}>
                  {analysis?.type || 'unknown'}
                </div>
              </div>
              
              <div className="column-stats">
                <div className="stat-row">
                  <span className="stat-label">Unique values:</span>
                  <span className="stat-value">{analysis?.uniqueCount || 0}</span>
                </div>
                
                <div className="stat-row">
                  <span className="stat-label">Null values:</span>
                  <span className="stat-value">{analysis?.nullCount || 0}</span>
                </div>

                {analysis?.stats && Object.keys(analysis.stats).length > 0 && (
                  <div className="numeric-stats">
                    <div className="stat-row">
                      <span className="stat-label">Min:</span>
                      <span className="stat-value">{analysis.stats.min?.toFixed(2)}</span>
                    </div>
                    <div className="stat-row">
                      <span className="stat-label">Max:</span>
                      <span className="stat-value">{analysis.stats.max?.toFixed(2)}</span>
                    </div>
                    <div className="stat-row">
                      <span className="stat-label">Average:</span>
                      <span className="stat-value">{analysis.stats.avg?.toFixed(2)}</span>
                    </div>
                  </div>
                )}

                {analysis?.sampleValues && analysis.sampleValues.length > 0 && (
                  <div className="sample-values">
                    <div className="stat-label">Sample values:</div>
                    <div className="values-list">
                      {analysis.sampleValues.map((value, index) => (
                        <span key={index} className="sample-value">
                          {String(value)}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ColumnInfo;
