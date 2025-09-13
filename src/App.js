import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import MainLayout from './components/Layout/MainLayout';
import FileUpload from './components/DataUpload/FileUpload';
import DataPreview from './components/DataUpload/DataPreview';
import ChatInterface from './components/Chat/ChatInterface';
import DataExplorer from './components/DataExplorer/DataTable';
import { useData } from './hooks/useData';
import { useLocalStorage } from './hooks/useLocalStorage';
// Remove this line: import './App.css';
// The CSS is imported in index.js

function App() {
  const [currentView, setCurrentView] = useState('upload');
  const [selectedFileId, setSelectedFileId] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  
  const { 
    uploadedFiles, 
    currentFile,
    dataPreview, 
    isLoading, 
    uploadFile, 
    getPreview,
    selectFile,
    deleteFile
  } = useData();

  const [recentFiles, setRecentFiles] = useLocalStorage('recentFiles', []);

  useEffect(() => {
    if (currentFile) {
      setSelectedFileId(currentFile.file_id);
      // Update recent files
      const updatedRecent = [
        currentFile,
        ...recentFiles.filter(f => f.file_id !== currentFile.file_id)
      ].slice(0, 5);
      setRecentFiles(updatedRecent);
    }
  }, [currentFile, setRecentFiles, recentFiles]);

  const handleFileUpload = async (file) => {
    const result = await uploadFile(file);
    if (result) {
      await getPreview(result.file_id);
      setCurrentView('chat');
    }
  };

  const handleFileSelect = async (fileId) => {
    await selectFile(fileId);
    await getPreview(fileId);
    setCurrentView('chat');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'upload':
        return (
          <FileUpload 
            onFileUpload={handleFileUpload}
            isLoading={isLoading}
            recentFiles={recentFiles}
            onFileSelect={handleFileSelect}
          />
        );
      
      case 'preview':
        return (
          <DataPreview 
            data={dataPreview}
            file={currentFile}
            onContinue={() => setCurrentView('chat')}
          />
        );
      
      case 'explorer':
        return (
          <DataExplorer 
            data={dataPreview}
            file={currentFile}
          />
        );
      
      case 'chat':
        return (
          <div className="chat-layout">
            <ChatInterface 
              fileId={selectedFileId} 
              dataContext={dataPreview}
            />
          </div>
        );
      
      default:
        return (
          <FileUpload 
            onFileUpload={handleFileUpload}
            isLoading={isLoading}
            recentFiles={recentFiles}
            onFileSelect={handleFileSelect}
          />
        );
    }
  };

  return (
    <div className="App">
      <MainLayout 
        currentView={currentView}
        setCurrentView={setCurrentView}
        currentFile={currentFile}
        uploadedFiles={uploadedFiles}
        onFileSelect={handleFileSelect}
        onFileDelete={deleteFile}
        sidebarCollapsed={sidebarCollapsed}
        setSidebarCollapsed={setSidebarCollapsed}
      >
        {renderContent()}
      </MainLayout>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
        }}
      />
    </div>
  );
}

export default App;
