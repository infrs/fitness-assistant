// The journal's backup file on the web: downloaded straight away, and read back with the browser's
// file picker. Same API as journalFile.ts.

import { getDocumentAsync } from 'expo-document-picker';

export async function saveFile(name: string, text: string): Promise<boolean> {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return true;
}

export async function pickFile(): Promise<string | null> {
  const picked = await getDocumentAsync({ type: ['application/json', '.json'], multiple: false });
  if (picked.canceled || !picked.assets[0]) return null;
  const asset = picked.assets[0];
  return asset.file ? asset.file.text() : (await fetch(asset.uri)).text();
}
