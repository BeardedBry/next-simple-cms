'use client';

import { useState, useEffect } from 'react';
import { isAdminMode, setAdminMode, exportComponentsToFiles } from '../lib/scms/lib';

export const AdminToggle = () => {
  const [adminEnabled, setAdminEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAdminMode = async () => {
      const adminMode = await isAdminMode();
      setAdminEnabled(adminMode);
      setIsLoading(false);
    };
    checkAdminMode();
  }, []);

  const toggleAdmin = async () => {
    setIsLoading(true);
    const newState = !adminEnabled;
    await setAdminMode(newState);
    setAdminEnabled(newState);
    setIsLoading(false);
    
    // Refresh the page to update all components
    window.location.reload();
  };

  const handleExport = async () => {
    try {
      const fileGroups = await exportComponentsToFiles();
      
      // Create a downloadable JSON file
      const dataStr = JSON.stringify(fileGroups, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = 'scms-content-export.json';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      alert('Content exported successfully!');
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Check console for details.');
    }
  };

  if (isLoading) {
    return (
      <div className="fixed bottom-4 right-4 bg-gray-100 px-3 py-2 rounded-md text-sm">
        Loading...
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 bg-white border border-gray-300 rounded-lg shadow-lg p-3 flex gap-2">
      <button
        onClick={toggleAdmin}
        className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
          adminEnabled 
            ? 'bg-red-500 text-white hover:bg-red-600' 
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        }`}
      >
        {adminEnabled ? 'Exit Admin' : 'Admin Mode'}
      </button>
      
      {adminEnabled && (
        <button
          onClick={handleExport}
          className="px-3 py-1 bg-green-500 text-white rounded text-sm font-medium hover:bg-green-600 transition-colors"
        >
          Export
        </button>
      )}
    </div>
  );
};
