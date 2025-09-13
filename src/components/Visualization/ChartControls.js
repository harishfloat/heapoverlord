import React, { useState, useMemo } from 'react';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  ScatterChart,
  Scatter
} from 'recharts';
import { Download, Settings, Maximize2, RotateCcw } from 'lucide-react';
import ChartControls from './ChartControls';

const ChartContainer = ({ data, config, context }) => {
  const [chartType, setChartType] = useState(config?.type || 'bar');
  const [chartConfig, setChartConfig] = useState({
    xAxis: '',
    yAxis: '',
    groupBy: '',
    aggregation: 'sum',
    ...config
  });
  const [showControls, setShowControls] = useState(false);

  // Color palette
  const colors = [
    '#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#8dd1e1',
    '#d084d0', '#ffb347', '#87ceeb', '#dda0dd', '#98fb98'
  ];

  // Process data for visualization
  const chartData = useMemo(() => {
    if (!data || !context) return [];
    
    // If data is already processed for charts, use it
    if (Array.isArray(data) && data.length > 0) {
      return data.slice(0, 50); // Limit for performance
    }
    
    // Otherwise, process context data
    if (context.data && Array.isArray(context.data)) {
      return context.data.slice(0, 50);
    }
    
    return [];
  }, [data, context]);

  // Get available columns for axes
  const availableColumns = useMemo(() => {
    if (!context?.columns) return [];
    return context.columns;
  }, [context]);

  // Auto-detect best chart configuration
  const autoDetectConfig = () => {
    if (!chartData.length || !availableColumns.length) return;

    const numericColumns = availableColumns.filter(col => {
      const sampleValues = chartData.slice(0, 10).map(row => row[col]);
      return sampleValues.some(val => typeof val === 'number' && !isNaN(val));
    });

    const textColumns = availableColumns.filter(col => {
      const sampleValues = chartData.slice(0, 10).map(row => row[col]);
      return sampleValues.some(val => typeof val === 'string');
    });

    if (numericColumns.length >= 2) {
      setChartConfig({
        xAxis: numericColumns[0],
        yAxis: numericColumns[1],
        groupBy: textColumns[0] || '',
        aggregation: 'sum'
      });
      setChartType('scatter');
    } else if (numericColumns.length >= 1 && textColumns.length >= 1) {
      setChartConfig({
        xAxis: textColumns[0],
        yAxis: numericColumns[0],
        groupBy: '',
        aggregation: 'sum'
      });
      setChartType('bar');
    }
  };

  // Render different chart types
  const renderChart = () => {
    if (!chartData.length) {
      return (
        <div className="chart-placeholder">
          <BarChart size={48} />
          <h3>No Data to Display</h3>
          <p>Upload data and ask questions to generate visualizations</p>
        </div>
      );
    }

    const commonProps = {
      width: '100%',
      height: 400,
      data: chartData,
      margin: { top: 20, right: 30, left: 20, bottom: 5 }
    };

    switch (chartType) {
      case 'line':
        return (
          <ResponsiveContainer {...commonProps}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={chartConfig.xAxis} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey={chartConfig.yAxis} 
                stroke={colors[0]} 
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        );

      case 'pie':
        return (
          <ResponsiveContainer {...commonProps}>
            <PieChart>
              <Pie
                data={chartData}
                dataKey={chartConfig.yAxis}
                nameKey={chartConfig.xAxis}
                cx="50%"
                cy="50%"
                outerRadius={120}
                                fill={colors[0]}
                label
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        );

      case 'scatter':
        return (
          <ResponsiveContainer {...commonProps}>
            <ScatterChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={chartConfig.xAxis} />
              <YAxis dataKey={chartConfig.yAxis} />
              <Tooltip />
              <Legend />
              <Scatter name="Data Points" dataKey={chartConfig.yAxis} fill={colors[0]} />
            </ScatterChart>
          </ResponsiveContainer>
        );

      default: // bar chart
        return (
          <ResponsiveContainer {...commonProps}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={chartConfig.xAxis} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey={chartConfig.yAxis} fill={colors[0]} />
            </BarChart>
          </ResponsiveContainer>
        );
    }
  };

  return (
    <div className="chart-container">
      <div className="chart-header">
        <div className="chart-title">
          <h3>Data Visualization</h3>
          {chartConfig.xAxis && chartConfig.yAxis && (
            <span className="chart-subtitle">
              {chartConfig.yAxis} by {chartConfig.xAxis}
            </span>
          )}
        </div>
        
        <div className="chart-actions">
          <button 
            className="chart-action-btn"
            onClick={autoDetectConfig}
            title="Auto-detect best chart"
          >
            <RotateCcw size={16} />
          </button>
          <button 
            className="chart-action-btn"
            onClick={() => setShowControls(!showControls)}
            title="Chart settings"
          >
            <Settings size={16} />
          </button>
          <button className="chart-action-btn" title="Fullscreen">
            <Maximize2 size={16} />
          </button>
          <button className="chart-action-btn" title="Download chart">
            <Download size={16} />
          </button>
        </div>
      </div>

      {showControls && (
        <ChartControls
          chartType={chartType}
          setChartType={setChartType}
          chartConfig={chartConfig}
          setChartConfig={setChartConfig}
          availableColumns={availableColumns}
          onClose={() => setShowControls(false)}
        />
      )}

      <div className="chart-content">
        {renderChart()}
      </div>

      <div className="chart-footer">
        <div className="chart-info">
          Showing {chartData.length} data points
        </div>
        <div className="chart-types">
          {['bar', 'line', 'pie', 'scatter'].map(type => (
            <button
              key={type}
              className={`chart-type-btn ${chartType === type ? 'active' : ''}`}
              onClick={() => setChartType(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChartContainer;

