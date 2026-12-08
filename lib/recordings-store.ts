'use client';
/** Keeps recordings in this browser (IndexedDB) until they are downloaded, so work survives a reload. */

const DB = 'awm-recordings';
const STORE = 'clips';

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function tx<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  return new Promise((resolve, reject) => {
    const req = fn(db.transaction(STORE, mode).objectStore(STORE));
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export const putClip = (id: string, blob: Blob) => tx('readwrite', (s) => s.put(blob, id));
export const deleteClip = (id: string) => tx('readwrite', (s) => s.delete(id));
export const getClip = (id: string) => tx<Blob | undefined>('readonly', (s) => s.get(id));
export const clipIds = () => tx<IDBValidKey[]>('readonly', (s) => s.getAllKeys()).then((k) => k.map(String));
