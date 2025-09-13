import React from 'react';
import { Database, Menu, Settings, HelpCircle, User } from 'lucide-react';

const Header = ({ currentFile, sidebarCollapsed, setSidebarCollapsed }) => {
  return (
    <header 
      className="header" 
      style={{ display: "flex", alignItems: "center", padding: "0 16px" }}
    >
      {/* Left Section */}
      <div className="header-left" style={{ display: "flex", alignItems: "center" }}>
        <button 
          className="menu-toggle"
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          style={{ marginRight: "12px" }}
        >
          <Menu size={20} />
        </button>
        <div className="logo" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <Database size={24} />
          <h1 style={{ margin: 0 }}>Heapoverlord</h1>
        </div>
      </div>

      {/* Center Section */}
      <div className="header-center" style={{ margin: "0 auto", textAlign: "center" }}>
        {currentFile && (
          <div className="current-file-info">
            <span className="file-name">{currentFile.filename}</span>
            <span className="file-stats">
              {currentFile.row_count?.toLocaleString()} rows • {currentFile.columns?.length} columns
            </span>
          </div>
        )}
      </div>

      {/* Right Section (pushed to the right) */}
      <div 
        className="header-right" 
        style={{ marginLeft: "auto", display: "flex", gap: "8px" }}
      >
        <button className="header-button" title="Help">
          <HelpCircle size={18} />
        </button>
        <button className="header-button" title="Settings">
          <Settings size={18} />
        </button>
        <button className="header-button user-button" title="Profile">
          <User size={18} />
        </button>
      </div>
    </header>
  );
};

export default Header;
