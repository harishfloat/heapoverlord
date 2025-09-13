import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import '../../styles/Layout.css';

const MainLayout = ({ 
  children, 
  currentView, 
  setCurrentView, 
  currentFile,
  uploadedFiles,
  onFileSelect,
  onFileDelete,
  sidebarCollapsed,
  setSidebarCollapsed
}) => {
  return (
    <div className="main-layout">
      <Header 
        currentFile={currentFile}
        sidebarCollapsed={sidebarCollapsed}
        setSidebarCollapsed={setSidebarCollapsed}
      />
      <div className="layout-body">
        <Sidebar 
          currentView={currentView}
          setCurrentView={setCurrentView}
          currentFile={currentFile}
          uploadedFiles={uploadedFiles}
          onFileSelect={onFileSelect}
          onFileDelete={onFileDelete}
          collapsed={sidebarCollapsed}
        />
        <main className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
