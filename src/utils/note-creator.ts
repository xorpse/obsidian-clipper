import { saveToObsidian } from './obsidian-note-creator';
import { saveToNoteplan } from './noteplan-note-creator';
import { generalSettings } from './storage-utils';
import { Template } from '../types/types';

export async function saveToApp(
	fileContent: string,
	noteName: string,
	path: string,
	vault: string,
	behavior: Template['behavior'],
): Promise<void> {
	if (generalSettings.destination === 'noteplan') {
		return saveToNoteplan(fileContent, noteName, path, behavior);
	}
	return saveToObsidian(fileContent, noteName, path, vault, behavior);
}
