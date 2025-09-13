import { CHART_TYPES, DATA_TYPES } from './constants';

export const suggestChartType = (xColumn, yColumn, data) => {
  if (!data || data.length === 0) return CHART_TYPES.BAR;
  
  const xType = detectColumnType(data, xColumn);
  const yType = detectColumnType(data, yColumn);
  
  // Time series data
  if (xType === DATA_TYPES.DATE && yType === DATA_TYPES.NUMBER) {
    return CHART_TYPES.LINE;
  }
  
  // Categorical vs Numeric
  if (xType === DATA_TYPES.CATEGORICAL && yType === DATA_TYPES.NUMBER) {
    const uniqueCategories = [...new Set(data.map(row => row[xColumn]))];
    if (uniqueCategories.length <= 10) {
      return CHART_TYPES.BAR;
    }
  }
  
  // Numeric vs Numeric
  if (xType === DATA_TYPES.NUMBER && yType === DATA_TYPES.NUMBER) {
    return CHART_TYPES.SCATTER;
  }
  
  // Pie chart for categorical data with few categories
  if (xType === DATA_TYPES.CATEGORICAL) {
    const uniqueCategories = [...new Set(data.map(row => row[xColumn]))];
    if (uniqueCategories.length <= 8) {
      return CHART_TYPES.PIE;
    }
  }
  
  return CHART_TYPES.BAR;
};

export const detectColumnType = (data, column) => {
  if (!data || data.length === 0) return DATA_TYPES.TEXT;
  
  const values = data.map(row => row[column]).filter(v => v !== null && v !== undefined);
  
  // Check for numbers
  const numericValues = values.filter(v => !isNaN(Number(v)));
  if (numericValues.length === values.length && values.length > 0) {
    return DATA_TYPES.NUMBER;
  }
  
  // Check for dates
  const dateValues = values.filter(v => !isNaN(Date.parse(v)));
  if (dateValues.length === values.length && values.length > 0) {
    return DATA_TYPES.DATE;
  }
  
  // Check for categorical
  const uniqueValues = [...new Set(values)];
  if (uniqueValues.length <= Math.min(20, values.length * 0.5)) {
    return DATA_TYPES.CATEGORICAL;
  }
  
  return DATA_TYPES.TEXT;
};

export const prepareChartData = (data, xColumn, yColumn, chartType, aggregation = 'sum') => {
  if (!data || data.length === 0) return [];
  
  switch (chartType) {
    case CHART_TYPES.PIE:
      return preparePieData(data, xColumn, yColumn, aggregation);
    
    case CHART_TYPES.LINE:
    case CHART_TYPES.BAR:
      return prepareBarLineData(data, xColumn, yColumn, aggregation);
    
    case CHART_TYPES.SCATTER:
      return prepareScatterData(data, xColumn, yColumn);
    
    default:
      return data.slice(0, 50); // Limit for performance
  }
};

const preparePieData = (data, nameKey, valueKey, aggregation) => {
  const grouped = data.reduce((acc, row) => {
    const key = row[nameKey];
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(Number(row[valueKey]) || 0);
    return acc;
  }, {});
  
  return Object.entries(grouped).map(([name, values]) => ({
    name,
    value: aggregateValues(values, aggregation)
  }));
};

const prepareBarLineData = (data, xKey, yKey, aggregation) => {
  const grouped = data.reduce((acc, row) => {
    const key = row[xKey];
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(Number(row[yKey]) || 0);
    return acc;
  }, {});
  
  return Object.entries(grouped).map(([x, values]) => ({
    [xKey]: x,
    [yKey]: aggregateValues(values, aggregation)
  }));
};

const prepareScatterData = (data, xKey, yKey) => {
  return data.map(row => ({
    x: Number(row[xKey]) || 0,
    y: Number(row[yKey]) || 0,
    [xKey]: row[xKey],
    [yKey]: row[yKey]
  })).slice(0, 1000); // Limit for performance
};

const aggregateValues = (values, aggregation) => {
  switch (aggregation) {
    case 'sum':
      return values.reduce((a, b) => a + b, 0);
    case 'avg':
      return values.reduce((a, b) => a + b, 0) / values.length;
    case 'count':
      return values.length;
    case 'min':
      return Math.min(...values);
    case 'max':
      return Math.max(...values);
    default:
      return values.reduce((a, b) => a + b, 0);
  }
};

export const getChartColors = (dataLength) => {
  const baseColors = [
    '#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#8dd1e1',
    '#d084d0', '#ffb347', '#87ceeb', '#dda0dd', '#98fb98'
  ];
  
  const colors = [];
  for (let i = 0; i < dataLength; i++) {
    colors.push(baseColors[i % baseColors.length]);
  }
  
  return colors;
};

export const formatChartValue = (value, type = DATA_TYPES.NUMBER) => {
  if (value === null || value === undefined) return '';
  
  switch (type) {
    case DATA_TYPES.NUMBER:
      return typeof value === 'number' ? value.toLocaleString() : value;
    case DATA_TYPES.DATE:
      return new Date(value).toLocaleDateString();
    default:
      return String(value);
  }
};
