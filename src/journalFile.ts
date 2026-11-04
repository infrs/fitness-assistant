// Saving the journal to a file and reading one back, with the phone's own share menu and file
// picker: the person chooses where the file goes (Drive, Files, an email to themselves) and which
// file to read, so the app needs no permission for either. The web has journalFile.web.ts.

import { getDocumentAsync } from 'expo-document-picker';
import { File, Paths } from 'expo-file-system';
import { isAvailableAsync, shareAsync } from 'expo-sharing';

/** Offers the file through the share menu. False when the phone has no way to share it. */
export async function saveFile(name: string, text: string, title: string): Promise<boolean> {
  if (!(await isAvailableAsync())) return false;
  const file = new File(Paths.cache, name);
  file.create({ overwrite: true });
  await file.write(text);
  await shareAsync(file.uri, { mimeType: 'application/json', UTI: 'public.json', dialogTitle: title });
  return true;
}

/** The text of a file the person picks, or null when they don't pick one. */
export async function pickFile(): Promise<string | null> {
  // Any type: Drive and some file managers don't label .json files as JSON.
  const picked = await getDocumentAsync({ type: '*/*', copyToCacheDirectory: true, multiple: false });
  if (picked.canceled || !picked.assets[0]) return null;
  return new File(picked.assets[0].uri).text();
}
