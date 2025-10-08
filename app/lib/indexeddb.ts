// IndexedDB-based storage utility for SCMS
// Much simpler and more reliable than SQLite for browser environments

export interface Component {
  id: string;
  content: string;
  type: string;
  file_path: string;
  created_at: string;
  updated_at: string;
}

export interface AdminSetting {
  key: string;
  value: string;
  updated_at: string;
}

export class IndexedDBManager {
  private dbName = 'scms-database';
  private version = 1;
  private db: IDBDatabase | null = null;

  async initialize(): Promise<void> {
    if (this.db) return;

    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;

        // Create components store
        if (!db.objectStoreNames.contains('components')) {
          const componentsStore = db.createObjectStore('components', { keyPath: 'id' });
          componentsStore.createIndex('file_path', 'file_path', { unique: false });
          componentsStore.createIndex('updated_at', 'updated_at', { unique: false });
        }

        // Create admin_settings store
        if (!db.objectStoreNames.contains('admin_settings')) {
          const settingsStore = db.createObjectStore('admin_settings', { keyPath: 'key' });
          settingsStore.createIndex('updated_at', 'updated_at', { unique: false });
        }
      };
    });
  }

  async getComponents(): Promise<Component[]> {
    await this.initialize();
    return this.getAll('components');
  }

  async getComponent(id: string): Promise<Component | null> {
    await this.initialize();
    return this.get('components', id);
  }

  async saveComponent(component: Component): Promise<void> {
    await this.initialize();
    await this.put('components', component);
  }

  async deleteComponent(id: string): Promise<void> {
    await this.initialize();
    await this.delete('components', id);
  }

  async isAdminMode(): Promise<boolean> {
    await this.initialize();
    const setting = await this.get('admin_settings', 'admin_mode');
    return setting?.value === 'true';
  }

  async setAdminMode(enabled: boolean): Promise<void> {
    await this.initialize();
    await this.put('admin_settings', {
      key: 'admin_mode',
      value: enabled.toString(),
      updated_at: new Date().toISOString()
    });
  }

  async exportComponents(): Promise<Record<string, Component[]>> {
    await this.initialize();
    const components = await this.getAll('components');
    
    // Group components by file path
    const fileGroups: Record<string, Component[]> = {};
    components.forEach(comp => {
      if (comp.file_path) {
        if (!fileGroups[comp.file_path]) {
          fileGroups[comp.file_path] = [];
        }
        fileGroups[comp.file_path].push(comp);
      }
    });

    return fileGroups;
  }

  // Generic IndexedDB operations
  private async get(storeName: string, key: string): Promise<any> {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('Database not initialized'));
        return;
      }

      const transaction = this.db.transaction([storeName], 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.get(key);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
    });
  }

  private async getAll(storeName: string): Promise<any[]> {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('Database not initialized'));
        return;
      }

      const transaction = this.db.transaction([storeName], 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.getAll();

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
    });
  }

  private async put(storeName: string, data: any): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('Database not initialized'));
        return;
      }

      const transaction = this.db.transaction([storeName], 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.put(data);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve();
    });
  }

  private async delete(storeName: string, key: string): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('Database not initialized'));
        return;
      }

      const transaction = this.db.transaction([storeName], 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.delete(key);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve();
    });
  }

  close(): void {
    if (this.db) {
      this.db.close();
      this.db = null;
    }
  }
}

// Singleton instance for easy access
export const db = new IndexedDBManager();
