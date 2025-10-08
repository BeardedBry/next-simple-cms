"use client";
// My simple component level CMS Library

import { db, Component } from "../indexeddb";

// Initialize database schema
export const initializeSCMS = async () => {
  await db.initialize();
};

export const getComponents = async () => {
  await initializeSCMS();
  return await db.getComponents();
};

export const getComponent = async (id: string) => {
  await initializeSCMS();
  return await db.getComponent(id);
};

export const saveComponent = async (id: string, content: string, type: string = 'text', filePath?: string) => {
  await initializeSCMS();
  
  const existing = await db.getComponent(id);
  const now = new Date().toISOString();
  
  const component: Component = {
    id,
    content,
    type,
    file_path: filePath || existing?.file_path || '',
    created_at: existing?.created_at || now,
    updated_at: now
  };
  
  await db.saveComponent(component);
};

export const deleteComponent = async (id: string) => {
  await initializeSCMS();
  await db.deleteComponent(id);
};

export const isAdminMode = async (): Promise<boolean> => {
  await initializeSCMS();
  return await db.isAdminMode();
};

export const setAdminMode = async (enabled: boolean) => {
  await initializeSCMS();
  await db.setAdminMode(enabled);
};

export const exportComponentsToFiles = async () => {
  await initializeSCMS();
  return await db.exportComponents();
};

