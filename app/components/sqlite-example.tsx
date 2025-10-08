'use client';

import { useEffect, useState } from 'react';
import { db } from '../lib/indexeddb';

export default function IndexedDBExample() {
  const [todos, setTodos] = useState<any[]>([]);
  const [newTodo, setNewTodo] = useState('');

  useEffect(() => {
    const initDB = async () => {
      await db.initialize();
      
      // Insert some sample data
      await db.saveComponent({
        id: 'todo-1',
        content: 'Learn IndexedDB in browser',
        type: 'text',
        file_path: '',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });
      
      await db.saveComponent({
        id: 'todo-2', 
        content: 'Build awesome app',
        type: 'text',
        file_path: '',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });

      // Load initial data
      const initialTodos = await db.getComponents();
      setTodos(initialTodos);
    };

    initDB();
  }, []);

  const addTodo = async () => {
    if (!newTodo.trim()) return;
    
    await db.saveComponent({
      id: `todo-${Date.now()}`,
      content: newTodo,
      type: 'text',
      file_path: '',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    });
    
    const updatedTodos = await db.getComponents();
    setTodos(updatedTodos);
    setNewTodo('');
  };

  const deleteTodo = async (id: string) => {
    await db.deleteComponent(id);
    const updatedTodos = await db.getComponents();
    setTodos(updatedTodos);
  };

  const exportDB = () => {
    const data = JSON.stringify(todos, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'indexeddb-export.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">IndexedDB in Browser</h1>
      
      <div className="mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Add a new todo..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md"
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          />
          <button
            onClick={addTodo}
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
          >
            Add
          </button>
        </div>
      </div>

      <div className="mb-4">
        <button
          onClick={exportDB}
          className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
        >
          Export Database
        </button>
      </div>

      <div className="space-y-2">
        {todos.map((todo) => (
          <div
            key={todo.id}
            className="flex items-center gap-3 p-3 border rounded-md bg-white"
          >
            <span className="flex-1">{todo.content}</span>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="px-2 py-1 text-red-500 hover:bg-red-50 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-gray-50 rounded-md">
        <h3 className="font-semibold mb-2">Database Info:</h3>
        <p>Total todos: {todos.length}</p>
        <p>Storage: IndexedDB (Browser Native)</p>
      </div>
    </div>
  );
}
