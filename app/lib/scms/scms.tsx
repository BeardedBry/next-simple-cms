'use client';

import { useState, useEffect } from 'react';
import { getComponent, saveComponent, isAdminMode } from "./lib";

interface ScmsComponentProps {
  id: string;
  children?: React.ReactNode;
  type?: 'text' | 'html' | 'markdown' | 'image';
  filePath: string;
  className?: string;
}

type Data = {
  [id: string]: {
    text?: string;
    type: string;
    image?: string;
  };
}


export const SCMS = ({ id, children, type = 'text', filePath, className }: ScmsComponentProps) => {
  const [isAdmin, setIsAdmin] = useState(true);
  const [showEditor, setShowEditor] = useState(false);
  const [content, setContent] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const [data, setData] = useState<Data>({});
  const [previewData, setPreviewData] = useState<Data>({});

  useEffect(() => {
    // get first part of id before the "-"
    const firstPart = id.split('-')[0];
    fetch(`/data/${firstPart}.json`)
      .then(r => r.json())
      .then(data => {
        setData(data[id]);
        setPreviewData(data[id]);
      })
      .catch(console.error);
  }, [filePath]);


  const updatedPreviewData = previewData[id]?.text;



//   console.log(data);

//   useEffect(() => {
//     const checkAdminMode = async () => {
//       const adminMode = await isAdminMode();
//       setIsAdmin(adminMode);
//     };
//     checkAdminMode();
//   }, []);

  const handleEdit = async () => {
    const component = await getComponent(id);
    setContent(component?.content || '');
    setShowEditor(true);
  };

  const handleSave = async () => {
    setIsEditing(true);
    try {
      await saveComponent(id, content, type, filePath);
      setShowEditor(false);
      // Refresh the page to show updated content
      window.location.reload();
    } catch (error) {
      console.error('Failed to save component:', error);
    } finally {
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setShowEditor(false);
    setContent('');
  };

  return (
    <>
      <div 
        className={`relative group ${className || ''}`}
        onMouseEnter={() => isAdmin && (document.body.style.cursor = 'pointer')}
        onMouseLeave={() => document.body.style.cursor = 'default'}
      >

        {/* {children} */}
        {data?.text ? <p key={id} dangerouslySetInnerHTML={{ __html: data.text }}></p> : null}
        {data?.image ? <img key={id} dangerouslySetInnerHTML={{ __html: data.image }} alt={id} /> : null}

        {isAdmin && (
          <button
            onClick={handleEdit}
            className="absolute top-0 right-0 -mt-2 -mr-2 bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity hover:bg-blue-600"
            title="Edit content"
          >
            ✏️
          </button>
        )}
      </div>

      {/* Editor Popup */}
      {showEditor && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-hidden">
            <div className="p-4 border-b">
              <h3 className="text-lg font-semibold">Edit Content</h3>
              <p className="text-sm text-gray-600">ID: {id}</p>
            </div>
            
            <div className="p-4">
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full h-64 p-3 border border-gray-300 rounded-md resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your content here..."
              />
            </div>
            
            <div className="p-4 border-t flex justify-end gap-2">
              <button
                onClick={handleCancel}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
                disabled={isEditing}
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={isEditing}
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50"
              >
                {isEditing ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};